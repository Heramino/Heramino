import type { Payload } from "payload";
import { sendTrackedEmail as realSendTrackedEmail } from "@/lib/email/sendTrackedEmail";
import { SHIPSTATION_STAFF_ALERT_EMAIL, SHIPSTATION_ADMIN_PATH, SHIPSTATION_SITE_URL, buildShipstationOrderKey } from "./config";
import { createOrder as realCreateOrder, ShipStationError, type ShipStationAddress, type ShipStationCreateOrderInput } from "./client";
import { DEFAULT_COUNTRY } from "@/lib/shipping/constants";

const STORE_ID = () => Number(process.env.SHIPSTATION_STORE_ID || 0);

/**
 * Real ShipStation/email calls are injected with these defaults in production. Tests
 * (scripts/test-shipstation-sync.ts) pass stubs instead — there is no test framework in this
 * project to mock module imports with, so the functions below take their dependencies as
 * parameters rather than importing them directly.
 */
export type ShipstationSyncDeps = {
  createOrder: (input: ShipStationCreateOrderInput) => Promise<{ orderId: number; orderKey: string }>;
  sendTrackedEmail: typeof realSendTrackedEmail;
};
const defaultDeps: ShipstationSyncDeps = { createOrder: realCreateOrder, sendTrackedEmail: realSendTrackedEmail };

function idOf(v: any): number | string | null {
  return v && typeof v === "object" ? v.id : v ?? null;
}

function customerName(order: any): string {
  const name = [order.customerFirstName, order.customerLastName].filter(Boolean).join(" ").trim();
  return name || order.guestEmail || "Customer";
}

function hasUsableAddress(address: any): boolean {
  return !!(address?.line1 && address?.city && address?.state && address?.postalCode && address?.country);
}

function isInternational(address: any): boolean {
  return !!address?.country && address.country !== DEFAULT_COUNTRY;
}

function toShipStationAddress(order: any, address: any): ShipStationAddress {
  return {
    name: customerName(order),
    street1: address.line1,
    street2: address.line2 || undefined,
    city: address.city,
    state: address.state,
    postalCode: address.postalCode,
    country: address.country,
    phone: order.customerPhone || undefined,
  };
}

async function markManual(payload: Payload, order: any, reason: string, deps: ShipstationSyncDeps): Promise<void> {
  const alreadyManual = order.shipstationSyncStatus === "manual";
  await payload.update({
    collection: "orders",
    id: order.id,
    data: { shipstationSyncStatus: "manual", shipstationSyncError: reason } as any,
    overrideAccess: true,
  });
  if (alreadyManual) return; // don't re-email on every retry of an order already flagged

  const adminUrl = `${SHIPSTATION_SITE_URL}${SHIPSTATION_ADMIN_PATH}/collections/orders/${order.id}`;
  await deps.sendTrackedEmail({
    to: SHIPSTATION_STAFF_ALERT_EMAIL,
    subject: `Order #${order.orderNumber} needs manual shipment (ShipStation)`,
    html: `<p>Order #${order.orderNumber} could not be sent to ShipStation automatically: ${reason}</p><p><a href="${adminUrl}">Open the order</a></p>`,
  });
}

async function markFailed(payload: Payload, order: any, error: string): Promise<void> {
  await payload.update({
    collection: "orders",
    id: order.id,
    data: {
      shipstationSyncStatus: "failed",
      shipstationSyncError: error,
      shipstationSyncAttempts: (Number(order.shipstationSyncAttempts) || 0) + 1,
    } as any,
    overrideAccess: true,
  });
}

/**
 * Pushes one paid order to ShipStation. Idempotent: an order already `synced` with a
 * `shipstationOrderId` is skipped unless `shipstationRetry` is set. Never sends an order with an
 * international or incomplete address — those are flagged `manual` and staff are emailed instead.
 *
 * Must never throw into a caller that can't afford it (the Orders afterChange hook, the Stripe
 * webhook, checkout) — every failure path updates the order and returns normally.
 */
export async function pushOrderToShipstation(payload: Payload, order: any, deps: ShipstationSyncDeps = defaultDeps): Promise<void> {
  const force = !!order.shipstationRetry;
  if (order.shipstationSyncStatus === "synced" && order.shipstationOrderId && !force) return;
  if (order.shipstationSyncStatus === "manual" && !force) return;

  const storeId = STORE_ID();
  if (!storeId) {
    await markFailed(payload, order, "SHIPSTATION_STORE_ID is not configured.");
    return;
  }

  const shipTo = order.shippingAddress;
  const billTo = hasUsableAddress(order.billingAddress) ? order.billingAddress : shipTo;

  if (!hasUsableAddress(shipTo)) {
    await markManual(payload, order, "Shipping address is incomplete.", deps);
    return;
  }
  if (isInternational(shipTo)) {
    await markManual(payload, order, `International shipping address (${shipTo.country}) is not auto-sent to ShipStation.`, deps);
    return;
  }

  // After a cancellation, ShipStation can't revive the old orderKey — resend under a new one that
  // references the cancelled ShipStation order id, per the integration's own rule.
  const resendAfterId = order.shipstationSyncStatus === "cancelled" ? order.shipstationOrderId : null;
  const orderKey = buildShipstationOrderKey(order.id, resendAfterId);

  const items = (order.items ?? []).map((item: any) => ({
    sku: item.variant || undefined,
    name: item.productSnapshot?.name || item.variantTitle || "Item",
    quantity: Number(item.quantity) || 1,
    unitPrice: Number(item.price) || 0,
  }));

  try {
    const result = await deps.createOrder({
      orderNumber: String(order.orderNumber),
      orderKey,
      orderDate: new Date(order.createdAt || Date.now()).toISOString(),
      orderStatus: "awaiting_shipment",
      billTo: toShipStationAddress(order, billTo),
      shipTo: toShipStationAddress(order, shipTo),
      amountPaid: Number(order.total) || 0,
      items,
      storeId,
    });

    await payload.update({
      collection: "orders",
      id: order.id,
      data: {
        shipstationOrderId: String(result.orderId),
        shipstationSyncStatus: "synced",
        shipstationSyncedAt: new Date().toISOString(),
        shipstationSyncError: null,
        shipstationSyncAttempts: (Number(order.shipstationSyncAttempts) || 0) + 1,
        shipstationRetry: false,
      } as any,
      overrideAccess: true,
    });
  } catch (err) {
    const message = err instanceof ShipStationError ? err.message : err instanceof Error ? err.message : String(err);
    console.error(`ShipStation push failed for order ${order.id}:`, message);
    await markFailed(payload, order, message);
  }
}

/**
 * Cancels an order's ShipStation order on refund/cancellation. ShipStation orders are never
 * DELETEd (a cancelled order can't be revived) — this re-POSTs the same orderKey with
 * `orderStatus: "cancelled"`, which is how ShipStation represents that transition.
 */
export async function cancelShipstationOrder(payload: Payload, order: any, deps: ShipstationSyncDeps = defaultDeps): Promise<void> {
  if (!order.shipstationOrderId) {
    if (order.shipstationSyncStatus === "pending" || order.shipstationSyncStatus === "failed") {
      await payload
        .update({ collection: "orders", id: order.id, data: { shipstationSyncStatus: "cancelled" } as any, overrideAccess: true })
        .catch((err) => console.error(`Failed to mark order ${order.id} cancelled (no ShipStation order to cancel):`, err));
    }
    return;
  }

  if (order.carrier && order.trackingNumber) {
    // Already shipped — ShipStation can't un-ship it. Staff need to handle the physical package.
    await deps
      .sendTrackedEmail({
        to: SHIPSTATION_STAFF_ALERT_EMAIL,
        subject: `Order #${order.orderNumber} was refunded/cancelled after it already shipped`,
        html: `<p>Order #${order.orderNumber} shipped via ${order.carrier} (tracking ${order.trackingNumber}) and was then cancelled or refunded. ShipStation cannot unship a package — please handle the return/recall manually.</p>`,
      })
      .catch((err) => console.error("Failed to send already-shipped cancellation alert:", err));
  }

  try {
    // This is the key the order was originally synced under — cancelling never happens more than
    // once for the same ShipStation order (a second cancel would need a new push first, which
    // builds its own post-cancel key via buildShipstationOrderKey's resend branch).
    const orderKey = buildShipstationOrderKey(order.id);
    await deps.createOrder({
      orderNumber: String(order.orderNumber),
      orderKey,
      orderDate: new Date(order.createdAt || Date.now()).toISOString(),
      orderStatus: "cancelled",
      billTo: toShipStationAddress(order, order.billingAddress || order.shippingAddress),
      shipTo: toShipStationAddress(order, order.shippingAddress),
      amountPaid: Number(order.total) || 0,
      items: [],
      storeId: STORE_ID(),
    });
    await payload.update({
      collection: "orders",
      id: order.id,
      data: { shipstationSyncStatus: "cancelled" } as any,
      overrideAccess: true,
    });
  } catch (err) {
    console.error(`Failed to cancel ShipStation order for order ${order.id}:`, err);
  }
}

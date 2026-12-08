import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import { pushOrderToShipstation } from "@/lib/shipstation/sync";
import { listShipmentsForOrder } from "@/lib/shipstation/client";

export const dynamic = "force-dynamic";

const MAX_SYNC_ATTEMPTS = 6;

/**
 * Every 30 minutes: retries orders whose push to ShipStation is still `pending` or `failed`
 * (capped at MAX_SYNC_ATTEMPTS so a permanently-broken order doesn't retry forever), and
 * reconciles `synced` orders that have no tracking number yet in case the SHIP_NOTIFY webhook
 * never arrived. Protected the same way as the existing commissions cron.
 */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await getPayload({ config });

  let retried = 0;
  const pendingOrFailed = await payload.find({
    collection: "orders",
    where: {
      and: [
        { shipstationSyncStatus: { in: ["pending", "failed"] } },
        { paymentStatus: { equals: "captured" } },
        { status: { not_in: ["cancelled", "refunded"] } },
      ],
    },
    limit: 100,
    depth: 0,
    overrideAccess: true,
  });

  for (const order of pendingOrFailed.docs as any[]) {
    if ((Number(order.shipstationSyncAttempts) || 0) >= MAX_SYNC_ATTEMPTS) continue;
    await pushOrderToShipstation(payload, order).catch((err) => console.error(`Cron ShipStation push failed for order ${order.id}:`, err));
    retried++;
  }

  let reconciled = 0;
  const syncedWithoutTracking = await payload.find({
    collection: "orders",
    where: {
      and: [{ shipstationSyncStatus: { equals: "synced" } }, { trackingNumber: { exists: false } }],
    },
    limit: 100,
    depth: 0,
    overrideAccess: true,
  });

  for (const order of syncedWithoutTracking.docs as any[]) {
    if (!order.shipstationOrderId) continue;
    try {
      const shipments = await listShipmentsForOrder(Number(order.shipstationOrderId));
      const shipped = shipments.find((s) => !s.voided && s.trackingNumber);
      if (!shipped) continue;
      await payload.update({
        collection: "orders",
        id: order.id,
        data: {
          carrier: shipped.carrierCode,
          trackingNumber: shipped.trackingNumber,
          shippedAt: shipped.shipDate ? new Date(shipped.shipDate).toISOString() : new Date().toISOString(),
        } as any,
        overrideAccess: true,
      });
      reconciled++;
    } catch (err) {
      console.error(`Cron ShipStation reconcile failed for order ${order.id}:`, err);
    }
  }

  return NextResponse.json({ retried, reconciled });
}

import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import { isValidShipstationWebhookToken } from "@/lib/shipstation/webhookToken";
import { fetchResource, type ShipStationShipment } from "@/lib/shipstation/client";
import { isOwnOrderKey, orderIdFromOrderKey } from "@/lib/shipstation/config";

export const dynamic = "force-dynamic";

/**
 * ShipStation SHIP_NOTIFY webhook. The body only ever carries a `resource_url` — the actual
 * shipment data is fetched from there, and only if its host is ssapi.shipstation.com, so this
 * can never be tricked into fetching an attacker-controlled URL.
 *
 * Orders are matched by `orderKey` prefix (this site's own `hrl-` orders only) and cross-checked
 * against the `shipstationOrderId` already recorded on the order — never by order number, since
 * this ShipStation account is shared with other sites.
 */
export async function POST(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!isValidShipstationWebhookToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { resource_url?: string; resource_type?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (body.resource_type !== "SHIP_NOTIFY" || !body.resource_url) {
    return NextResponse.json({ received: true });
  }

  try {
    const resource = await fetchResource<{ shipments: ShipStationShipment[] } | ShipStationShipment[]>(body.resource_url);
    const shipments = Array.isArray(resource) ? resource : resource.shipments ?? [];

    const payload = await getPayload({ config });

    for (const shipment of shipments) {
      if (shipment.voided) continue;
      if (!isOwnOrderKey(shipment.orderKey)) continue; // belongs to another site on this account

      const orderId = orderIdFromOrderKey(shipment.orderKey);
      if (orderId === null) continue;

      const order: any = await payload.findByID({ collection: "orders", id: orderId, depth: 0, overrideAccess: true }).catch(() => null);
      if (!order) continue;
      // Defense in depth: the orderKey already encodes this site's order id, but also require the
      // ShipStation order id to match what this order was actually synced under.
      if (String(order.shipstationOrderId) !== String(shipment.orderId)) continue;

      await payload.update({
        collection: "orders",
        id: order.id,
        data: {
          carrier: shipment.carrierCode,
          trackingNumber: shipment.trackingNumber,
          shippedAt: shipment.shipDate ? new Date(shipment.shipDate).toISOString() : new Date().toISOString(),
        } as any,
        overrideAccess: true,
      });
    }
  } catch (err) {
    console.error("ShipStation webhook processing failed:", err);
    // Acknowledge anyway — ShipStation retries on non-2xx, and a transient failure here shouldn't
    // cause repeated retries; the cron job reconciles anything missed.
  }

  return NextResponse.json({ received: true });
}

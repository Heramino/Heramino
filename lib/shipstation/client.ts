/**
 * Thin ShipStation V1 REST client. Basic auth, JSON in/out.
 *
 * The 40 requests/minute limit is shared across every sister site on this ShipStation account,
 * not just this one, so no amount of local throttling can guarantee this process alone stays
 * under it. What this client does is: (1) never burst — self-throttle to a conservative budget
 * so this site's own traffic can't be the thing that exhausts the shared limit, and (2) honor a
 * 429's `X-Rate-Limit-Reset` (seconds) or `Retry-After` header and retry once, so a limit some
 * other site used up doesn't surface as a hard failure here.
 */

const BASE_URL = "https://ssapi.shipstation.com";
// Conservative self-throttle: this process alone will not emit more than this many
// requests/minute, leaving headroom under the shared 40/minute budget for the other sites.
const SELF_THROTTLE_PER_MINUTE = 20;
const MIN_INTERVAL_MS = Math.ceil(60_000 / SELF_THROTTLE_PER_MINUTE);

let lastRequestAt = 0;
let queue: Promise<void> = Promise.resolve();

function authHeader(): string {
  const key = process.env.SHIPSTATION_API_KEY || "";
  const secret = process.env.SHIPSTATION_API_SECRET || "";
  if (!key || !secret) {
    throw new Error("SHIPSTATION_API_KEY / SHIPSTATION_API_SECRET are not configured.");
  }
  return "Basic " + Buffer.from(`${key}:${secret}`).toString("base64");
}

async function throttle(): Promise<void> {
  const run = queue.then(async () => {
    const wait = Math.max(0, lastRequestAt + MIN_INTERVAL_MS - Date.now());
    if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
    lastRequestAt = Date.now();
  });
  queue = run.catch(() => undefined);
  return run;
}

export class ShipStationError extends Error {
  constructor(message: string, public status: number, public body?: unknown) {
    super(message);
    this.name = "ShipStationError";
  }
}

async function request<T>(method: string, path: string, body?: unknown, attempt = 1): Promise<T> {
  await throttle();

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      Authorization: authHeader(),
      "Content-Type": "application/json",
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (res.status === 429 && attempt < 3) {
    const resetSeconds = Number(res.headers.get("X-Rate-Limit-Reset") ?? res.headers.get("Retry-After") ?? "5");
    await new Promise((resolve) => setTimeout(resolve, Math.max(1000, resetSeconds * 1000)));
    return request<T>(method, path, body, attempt + 1);
  }

  const text = await res.text();
  const json = text ? JSON.parse(text) : null;

  if (!res.ok) {
    throw new ShipStationError(
      `ShipStation ${method} ${path} failed: ${res.status} ${json?.Message ?? json?.message ?? text}`,
      res.status,
      json
    );
  }

  return json as T;
}

export type ShipStationAddress = {
  name: string;
  company?: string | null;
  street1: string;
  street2?: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string | null;
};

export type ShipStationOrderItem = {
  sku?: string | null;
  name: string;
  quantity: number;
  unitPrice: number;
};

export type ShipStationCreateOrderInput = {
  orderNumber: string;
  orderKey: string;
  orderDate: string;
  orderStatus: "awaiting_shipment" | "cancelled";
  billTo: ShipStationAddress;
  shipTo: ShipStationAddress;
  amountPaid: number;
  items: ShipStationOrderItem[];
  storeId: number;
};

/**
 * Creates OR updates an order, keyed by `orderKey` + `storeId` — ShipStation upserts on that
 * pair, so this is also how an order is later cancelled: re-POST the same orderKey with
 * `orderStatus: "cancelled"`. There is deliberately no delete call in this client (see
 * `cancelShipstationOrder` in sync.ts) — ShipStation does not let a cancelled order be revived,
 * so a cancelled order is never DELETEd, only transitioned.
 */
export async function createOrder(input: ShipStationCreateOrderInput): Promise<{ orderId: number; orderKey: string }> {
  const result = await request<{ orderId: number; orderKey: string }>("POST", "/orders/createorder", {
    orderNumber: input.orderNumber,
    orderKey: input.orderKey,
    orderDate: input.orderDate,
    orderStatus: input.orderStatus,
    billTo: input.billTo,
    shipTo: input.shipTo,
    amountPaid: input.amountPaid,
    items: input.items.map((i) => ({ sku: i.sku ?? undefined, name: i.name, quantity: i.quantity, unitPrice: i.unitPrice })),
    advancedOptions: { storeId: input.storeId },
  });
  return result;
}

export type ShipStationShipment = {
  shipmentId: number;
  orderId: number;
  orderKey: string;
  orderNumber: string;
  trackingNumber: string | null;
  carrierCode: string | null;
  shipDate: string | null;
  voided: boolean;
};

/** Looks up shipments for one ShipStation order id — used to pick up a shipment the webhook missed. */
export async function listShipmentsForOrder(shipstationOrderId: number): Promise<ShipStationShipment[]> {
  const result = await request<{ shipments: ShipStationShipment[] }>(
    "GET",
    `/shipments?orderId=${encodeURIComponent(String(shipstationOrderId))}`
  );
  return result.shipments ?? [];
}

/** Fetches an arbitrary ShipStation resource URL (e.g. a webhook's `resource_url`). */
export async function fetchResource<T>(resourceUrl: string): Promise<T> {
  const url = new URL(resourceUrl);
  if (url.hostname !== "ssapi.shipstation.com") {
    throw new Error(`Refusing to fetch resource_url with untrusted host: ${url.hostname}`);
  }
  return request<T>("GET", url.pathname + url.search);
}

// GET /webhooks returns PascalCase fields with the event under `HookType`, while POST
// /webhooks/subscribe takes snake_case fields with the event under `event` — ShipStation's API
// is just inconsistent between the two, confirmed against the real account's existing webhooks.
export type ShipStationWebhook = {
  WebHookID: number;
  Name: string | null;
  HookType: string;
  Url: string;
  StoreID: number | null;
  Active: boolean;
};

export async function listWebhooks(): Promise<ShipStationWebhook[]> {
  const result = await request<ShipStationWebhook[] | { webhooks: ShipStationWebhook[] }>("GET", "/webhooks");
  return Array.isArray(result) ? result : result.webhooks ?? [];
}

export async function subscribeWebhook(input: {
  targetUrl: string;
  event: string;
  storeId?: number;
  friendlyName?: string;
}): Promise<{ id: number }> {
  return request<{ id: number }>("POST", "/webhooks/subscribe", {
    target_url: input.targetUrl,
    event: input.event,
    store_id: input.storeId,
    friendly_name: input.friendlyName,
  });
}

export async function unsubscribeWebhook(webhookId: number): Promise<void> {
  await request<void>("DELETE", `/webhooks/${webhookId}`);
}

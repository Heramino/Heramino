import crypto from "crypto";

/**
 * ShipStation V1 webhooks carry no signature of their own — the target URL is the only thing
 * ShipStation sends back verbatim, so the URL itself carries a token proving the request actually
 * came from the webhook subscription this site registered. The token is derived from
 * SHIPSTATION_API_SECRET (HMAC, fixed label) rather than stored separately, so there is nothing
 * extra to configure or leak and it rotates automatically if the API secret ever does.
 */
export function computeShipstationWebhookToken(): string {
  const secret = process.env.SHIPSTATION_API_SECRET || "";
  if (!secret) throw new Error("SHIPSTATION_API_SECRET is not configured.");
  return crypto.createHmac("sha256", secret).update("shipstation-webhook").digest("hex");
}

export function isValidShipstationWebhookToken(token: string | null | undefined): boolean {
  if (!token) return false;
  const expected = computeShipstationWebhookToken();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

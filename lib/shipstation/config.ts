import { SITE_URL } from "@/lib/siteUrl";
import { ADMIN_EMAIL, BRAND_NAME } from "@/lib/email/layout";

/**
 * Shared settings for the ShipStation integration, taken from the project's own config rather
 * than hardcoded here, so this file stays correct if any of them change.
 */
export const SHIPSTATION_BRAND_NAME = BRAND_NAME;
/** Where staff get emailed about orders ShipStation can't take automatically. */
export const SHIPSTATION_STAFF_ALERT_EMAIL = ADMIN_EMAIL;
export const SHIPSTATION_SITE_URL = SITE_URL;
/** Payload admin UI base path (see `routes.admin` in payload.config.ts). */
export const SHIPSTATION_ADMIN_PATH = "/pb-console";

/**
 * Order key prefix for this site. Every sister site on the shared 99 Purity Wholesale ShipStation
 * account has its own prefix (99pp, hbc, lgv, vcl) — orders are matched by this prefix, never by
 * order number, so that two sites' orders can never collide or be mismatched.
 */
export const SHIPSTATION_ORDER_KEY_PREFIX = "hrl";

export function buildShipstationOrderKey(orderId: string | number, resendAfterShipstationId?: string | number | null) {
  return resendAfterShipstationId
    ? `${SHIPSTATION_ORDER_KEY_PREFIX}-${orderId}-r${resendAfterShipstationId}`
    : `${SHIPSTATION_ORDER_KEY_PREFIX}-${orderId}`;
}

/** True only for an order key that belongs to this site — never match ShipStation data by order number. */
export function isOwnOrderKey(orderKey: string | null | undefined): boolean {
  return !!orderKey && orderKey.startsWith(`${SHIPSTATION_ORDER_KEY_PREFIX}-`);
}

/** Extracts this site's order id back out of one of this site's own order keys. */
export function orderIdFromOrderKey(orderKey: string | null | undefined): number | null {
  if (!isOwnOrderKey(orderKey)) return null;
  const match = /^hrl-(\d+)(?:-r\d+)?$/.exec(orderKey!);
  return match ? Number(match[1]) : null;
}

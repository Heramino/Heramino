/**
 * ShipStation gives back a carrier code and a tracking number, not a tracking URL — the site's
 * "shipped" email only accepts an https:// link, so one is built here from well-known carrier
 * code patterns. Returns null for an unrecognised carrier rather than guessing a broken link.
 */
export function buildTrackingUrl(carrierCode: string | null | undefined, trackingNumber: string | null | undefined): string | null {
  if (!carrierCode || !trackingNumber) return null;
  const code = carrierCode.toLowerCase();
  const num = encodeURIComponent(trackingNumber);

  if (code === "ups" || code === "ups_walleted") {
    return `https://www.ups.com/track?loc=en_US&tracknum=${num}`;
  }
  if (code === "fedex") {
    return `https://www.fedex.com/fedextrack/?trknbr=${num}`;
  }
  if (
    code === "usps" ||
    code === "stamps_com" ||
    code === "endicia" ||
    code === "firstmile" ||
    code === "asendia_usa"
  ) {
    return `https://tools.usps.com/go/TrackConfirmAction?tLabels=${num}`;
  }
  if (code === "dhl_express" || code === "dhl_ecommerce" || code === "dhl_global_mail") {
    return `https://www.dhl.com/en/express/tracking.html?AWB=${num}`;
  }

  return null;
}

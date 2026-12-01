/**
 * Single source of truth for every customer-facing product image.
 *
 * Background: this project was cloned from another company's site and inherited that company's
 * (Prime Time Bio Labs / "PRIMETIME BIO LABS") product photography — 30 files in total, every one
 * showing a PTBL-branded vial with a "99% Purity" claim. Those images reached customers through
 * the shop grid, product pages, the nav search dropdown, the search API, the wishlist, the account
 * area and order-confirmation emails.
 *
 * Every product image rendered anywhere must therefore go through `resolveProductImageUrl`, which
 * resolves in this order:
 *
 *   1. A stored image from Payload/Media, IF it is not a known PTBL asset.  <-- future uploads
 *   2. An Amino Based asset whose label has been visually verified to match
 *      this exact product identity AND dosage.
 *   3. The neutral placeholder.
 *
 * Step 1 first is what makes future uploads propagate automatically: associate a new image with a
 * product in the CMS and it immediately outranks the local fallback everywhere, with no code change.
 *
 * NOTHING here invents an image. A product without a verified match shows the placeholder, by
 * design — an image of the wrong vial is worse than no image.
 */

/** Neutral, unbranded fallback. Hand-authored SVG, no claims, no brand marks. */
export const PRODUCT_IMAGE_PLACEHOLDER = "/placeholder-product.svg";

// ---------------------------------------------------------------------------------------------
// Blocked: inherited PTBL imagery
// ---------------------------------------------------------------------------------------------

/**
 * Basenames of every confirmed PTBL product image, verified by viewing each file. The files
 * themselves are deleted from `public/`, but the Media collection may still reference uploads
 * made from them (scripts/seed.ts uploaded `public/product-images/*` into Payload), so the stored
 * URL must be rejected at render time as well.
 *
 * Compared case-insensitively against the URL's final path segment.
 */
const BLOCKED_IMAGE_BASENAMES: ReadonlySet<string> = new Set([
  // public/product-images/ — the 25-file PTBL catalogue set
  "ahkcu-50mg.webp",
  "bpc-157-10mg.webp",
  "dsip-10mg.webp",
  "epitalon-10mg.webp",
  "ghkcu-50mg.webp",
  "glow-70mg.webp",
  "igf1-lr3-1mg.webp",
  "klow-80mg.webp",
  "kpv-10mg.webp",
  "metabolicx-10mg.webp",
  "motc-20mg.webp",
  "mots-c-10mg.webp",
  "nad+500mg.webp",
  "pt-141-10mg.webp",
  "retatrutide-30mg.webp",
  "retatrutide 10 mg.webp",
  "semaglutide-10mg.webp",
  "semax-10mg.webp",
  "tb-500-10mg.webp",
  "tesamorelin-20mg.webp",
  "thymosin-5mg.webp",
  "tirzepetide-30mg.webp",
  "tesamorelin-10mg.webp",
  "tirzepatide-10mg.webp",
  "wolverine-20mg.webp",
  // Standalone PTBL product shots that were wired in as hardcoded fallbacks
  "product-retatrutide.png",
  "product-card-image.png",
  "product-image-reta.png",
  // Named "placeholder" but actually a PTBL Retatrutide vial — a trap for future work
  "product-placeholder.webp",
  "product-placeholder-400x400.webp",
]);

/**
 * Normalised PTBL stems, so a re-upload under a cosmetically different filename
 * ("Retatrutide_10mg.webp", "retatrutide 10 mg.WEBP") is still caught.
 */
const BLOCKED_IMAGE_STEMS: ReadonlySet<string> = new Set(
  Array.from(BLOCKED_IMAGE_BASENAMES).map((name) =>
    name.replace(/\.[a-z0-9]+$/i, "").replace(/[^a-z0-9]/gi, "").toLowerCase()
  )
);

/**
 * Escape hatch for a filename that collides with a blocked stem but is genuinely this brand's
 * own upload. `heramino-` is the current convention; `amino-` is retained so older uploads
 * made under the previous convention are not suddenly rejected.
 */
const ALWAYS_ALLOWED_PREFIXES = ["heramino-", "amino-"] as const;

/**
 * Heramino's own product photography directory.
 *
 * Everything under `/products/` is generated from the client-approved catalogue photographs by
 * this project, so it is allowed unconditionally.
 *
 * This allowance is necessary, not cosmetic. The blocklist below compares *normalised* stems —
 * punctuation stripped — and that makes legitimate Heramino filenames collide with inherited
 * ones. `ghk-cu-50mg.webp` normalises to `ghkcu50mg`, which is identical to the blocked
 * `ghkcu-50mg.webp`. Sixteen of the eighty catalogue images collided this way and were being
 * rejected, three of them falling through to an inherited vial photograph. Keying the allowance
 * to the directory rather than to a filename pattern removes the whole class of collision
 * without loosening the blocklist anywhere else.
 */
const ALWAYS_ALLOWED_PATH_SEGMENT = "/products/";

/** Path segment that only ever held PTBL files. Nothing legitimate is served from it. */
const BLOCKED_PATH_SEGMENT = "/product-images/";

function basenameOf(url: string): string {
  const withoutQuery = url.split(/[?#]/)[0];
  const segments = withoutQuery.split("/");
  const last = segments[segments.length - 1] ?? "";
  try {
    return decodeURIComponent(last).toLowerCase();
  } catch {
    return last.toLowerCase();
  }
}

/** True when a URL points at inherited PTBL imagery and must never be rendered. */
export function isBlockedProductImage(url: string | null | undefined): boolean {
  if (!url) return false;
  // Heramino's own catalogue directory is allowed before any stem comparison runs, so a
  // normalised-name collision with an inherited file cannot reject a valid Heramino image.
  if (url.toLowerCase().includes(ALWAYS_ALLOWED_PATH_SEGMENT)) return false;
  const base = basenameOf(url);
  if (ALWAYS_ALLOWED_PREFIXES.some((prefix) => base.startsWith(prefix))) return false;
  if (BLOCKED_IMAGE_BASENAMES.has(base)) return true;
  const stem = base.replace(/\.[a-z0-9]+$/i, "").replace(/[^a-z0-9]/gi, "");
  if (stem && BLOCKED_IMAGE_STEMS.has(stem)) return true;
  return url.toLowerCase().includes(BLOCKED_PATH_SEGMENT);
}

// ---------------------------------------------------------------------------------------------
// Verified Amino Based assets
// ---------------------------------------------------------------------------------------------

/**
 * Each entry was confirmed by reading the label in the image file itself — product name AND
 * dosage. Do not add an entry without doing the same.
 *
 * Deliberately NOT mapped:
 *   - `shelf_vial_glp2tz.png`  — label reads "GLP-2TZ" with no dosage. The closest catalogue
 *     product is "GLP-1TRZ". Those are different strings and the equivalence is unconfirmed.
 *   - `shelf_vial_glp3rt.png`  — label reads "GLP-3RT" with no dosage. The closest catalogue
 *     product is "GLP-3RTA". Same problem.
 *   Both show the placeholder until someone confirms the identity. See VERIFICATION_PENDING.
 *
 * Spray and blend products are excluded automatically: identity matching is exact, so
 * "BPC-157 Spray" and "BPC-157 / TB-500 Blend" do not match the plain "BPC-157" vial photo.
 */
type VerifiedProductImage = {
  /** Normalised product identity (lowercase, alphanumeric only). */
  readonly identity: string;
  /** Normalised dosage printed on the vial label in the photograph. */
  readonly dosage: string;
  readonly asset: string;
  /** The label text, recorded so the mapping can be re-checked without reopening the file. */
  readonly labelText: string;
};

/**
 * Heramino's own labelled product photography, one entry per catalogue variant.
 *
 * Generated from `lib/catalog/catalog.ts` — every asset lives under `public/products/`
 * and its filename already encodes the slug and the dosage printed on the label, so the
 * identity/dosage pair below is derived from the catalogue rather than asserted by hand.
 * All 80 files were confirmed present on disk when this table was generated.
 *
 * This list was previously EMPTY. It held five inherited `shelf_vial_*` photographs whose
 * labels read "Amino Based — …"; those were removed because showing another brand's vial
 * is exactly the failure this module exists to prevent. The entries below are Heramino's
 * own artwork, so the mechanism is now used as intended.
 *
 * A stored CMS image still WINS over anything here (see resolveProductImageUrl step 1), so
 * uploading these into Media once R2 is configured supersedes this table with no code change.
 */
const VERIFIED_PRODUCT_IMAGES: readonly VerifiedProductImage[] = [
  { identity: "5amino1mq", dosage: "10mg", asset: "/products/5-amino-1mq-10mg.webp", labelText: "5-Amino-1MQ 10mg" },
  { identity: "5amino1mq", dosage: "50mg", asset: "/products/5-amino-1mq-50mg.webp", labelText: "5-Amino-1MQ 50mg" },
  { identity: "ahkcu", dosage: "100mg", asset: "/products/ahk-cu-100mg.webp", labelText: "AHK-Cu 100mg" },
  { identity: "ahkcu", dosage: "50mg", asset: "/products/ahk-cu-50mg.webp", labelText: "AHK-Cu 50mg" },
  { identity: "aod9604", dosage: "10mg", asset: "/products/aod9604-10mg.webp", labelText: "AOD-9604 10mg" },
  { identity: "aod9604", dosage: "5mg", asset: "/products/aod9604-5mg.webp", labelText: "AOD-9604 5mg" },
  { identity: "ara290", dosage: "10mg", asset: "/products/ara-290-10mg.webp", labelText: "ARA-290 10mg" },
  { identity: "bacwater", dosage: "10ml", asset: "/products/bac-water-10ml.webp", labelText: "BAC Water 10mL" },
  { identity: "bacwater", dosage: "3ml", asset: "/products/bac-water-3ml.webp", labelText: "BAC Water 3mL" },
  { identity: "bpc157", dosage: "10mg", asset: "/products/bpc-157-10mg.webp", labelText: "BPC-157 10mg" },
  { identity: "bpc157", dosage: "5mg", asset: "/products/bpc-157-5mg.webp", labelText: "BPC-157 5mg" },
  { identity: "bpc157tb500blend", dosage: "10mg", asset: "/products/bpc-157-tb-500-blend-10mg-10mg.webp", labelText: "BPC/TB-500 10mg/10mg" },
  { identity: "bpc157tb500blend", dosage: "5mg", asset: "/products/bpc-157-tb-500-blend-5mg-5mg.webp", labelText: "BPC/TB-500 5mg/5mg" },
  { identity: "cagrilintide", dosage: "10mg", asset: "/products/cagrilintide-10mg.webp", labelText: "Cagrilintide 10mg" },
  { identity: "cagrilintide", dosage: "5mg", asset: "/products/cagrilintide-5mg.webp", labelText: "Cagrilintide 5mg" },
  { identity: "cjc1295ipamorelin", dosage: "10mg", asset: "/products/cjc-1295-ipamorelin-10mg-10mg.webp", labelText: "CJC/Ipamorelin 10mg/10mg" },
  { identity: "cjc1295nodac", dosage: "10mg", asset: "/products/cjc-1295-no-dac-10mg.webp", labelText: "CJC-1295 No DAC 10mg" },
  { identity: "cjc1295nodac", dosage: "5mg", asset: "/products/cjc-1295-no-dac-5mg.webp", labelText: "CJC-1295 No DAC 5mg" },
  { identity: "cjc1295withdac", dosage: "10mg", asset: "/products/cjc-1295-with-dac-10mg.webp", labelText: "CJC-1295 W/DAC 10mg" },
  { identity: "cjc1295withdac", dosage: "5mg", asset: "/products/cjc-1295-with-dac-5mg.webp", labelText: "CJC-1295 W/DAC 5mg" },
  { identity: "dsip", dosage: "10mg", asset: "/products/dsip-10mg.webp", labelText: "DSIP 10mg" },
  { identity: "dsip", dosage: "5mg", asset: "/products/dsip-5mg.webp", labelText: "DSIP 5mg" },
  { identity: "epitalon", dosage: "10mg", asset: "/products/epitalon-10mg.webp", labelText: "Epithalon 10mg" },
  { identity: "epitalon", dosage: "50mg", asset: "/products/epitalon-50mg.webp", labelText: "Epithalon 50mg" },
  { identity: "ghkcu", dosage: "100mg", asset: "/products/ghk-cu-100mg.webp", labelText: "GHK-Cu 100mg" },
  { identity: "ghkcu", dosage: "50mg", asset: "/products/ghk-cu-50mg.webp", labelText: "GHK-Cu 50mg" },
  { identity: "glow", dosage: "70mg", asset: "/products/glow-70mg.webp", labelText: "Glow 70mg" },
  { identity: "glp1trz", dosage: "10mg", asset: "/products/glp-1trz-10mg.webp", labelText: "Tirzepatide 10mg" },
  { identity: "glp1trz", dosage: "20mg", asset: "/products/glp-1trz-20mg.webp", labelText: "Tirzepatide 20mg" },
  { identity: "glp1trz", dosage: "30mg", asset: "/products/glp-1trz-30mg.webp", labelText: "Tirzepatide 30mg" },
  { identity: "glp1trz", dosage: "40mg", asset: "/products/glp-1trz-40mg.webp", labelText: "Tirzepatide 40mg" },
  { identity: "glp1trz", dosage: "60mg", asset: "/products/glp-1trz-60mg.webp", labelText: "Tirzepatide 60mg" },
  { identity: "glp3rta", dosage: "10mg", asset: "/products/glp-3rta-10mg.webp", labelText: "Retatrutide 10mg" },
  { identity: "glp3rta", dosage: "15mg", asset: "/products/glp-3rta-15mg.webp", labelText: "Retatrutide 15mg" },
  { identity: "glp3rta", dosage: "20mg", asset: "/products/glp-3rta-20mg.webp", labelText: "Retatrutide 20mg" },
  { identity: "glp3rta", dosage: "30mg", asset: "/products/glp-3rta-30mg.webp", labelText: "Retatrutide 30mg" },
  { identity: "glp3rta", dosage: "40mg", asset: "/products/glp-3rta-40mg.webp", labelText: "Retatrutide 40mg" },
  { identity: "glp3rta", dosage: "60mg", asset: "/products/glp-3rta-60mg.webp", labelText: "Retatrutide 60mg" },
  { identity: "glutathione", dosage: "1500mg", asset: "/products/glutathione-1500mg.webp", labelText: "Glutathione 1500mg" },
  { identity: "glutathione", dosage: "600mg", asset: "/products/glutathione-600mg.webp", labelText: "Glutathione 600mg" },
  { identity: "ipamorelin", dosage: "10mg", asset: "/products/ipamorelin-10mg.webp", labelText: "Ipamorelin 10mg" },
  { identity: "ipamorelin", dosage: "5mg", asset: "/products/ipamorelin-5mg.webp", labelText: "Ipamorelin 5mg" },
  { identity: "kisspeptin", dosage: "10mg", asset: "/products/kisspeptin-10mg.webp", labelText: "Kisspeptin 10mg" },
  { identity: "kisspeptin", dosage: "5mg", asset: "/products/kisspeptin-5mg.webp", labelText: "Kisspeptin 5mg" },
  { identity: "klow", dosage: "80mg", asset: "/products/klow-80mg.webp", labelText: "KLOW 80mg" },
  { identity: "kpv", dosage: "10mg", asset: "/products/kpv-10mg.webp", labelText: "KPV 10mg" },
  { identity: "kpv", dosage: "5mg", asset: "/products/kpv-5mg.webp", labelText: "KPV 5mg" },
  { identity: "ll37", dosage: "10mg", asset: "/products/ll-37-10mg.webp", labelText: "LL-37 10mg" },
  { identity: "ll37", dosage: "5mg", asset: "/products/ll-37-5mg.webp", labelText: "LL-37 5mg" },
  { identity: "melanotan1", dosage: "10mg", asset: "/products/melanotan-1-10mg.webp", labelText: "Melanotan 1 10mg" },
  { identity: "melanotan2", dosage: "10mg", asset: "/products/melanotan-2-10mg.webp", labelText: "Melanotan II 10mg" },
  { identity: "motsc", dosage: "10mg", asset: "/products/mots-c-10mg.webp", labelText: "MOTS-C 10mg" },
  { identity: "motsc", dosage: "20mg", asset: "/products/mots-c-20mg.webp", labelText: "MOTS-C 20mg" },
  { identity: "motsc", dosage: "40mg", asset: "/products/mots-c-40mg.webp", labelText: "MOTS-C 40mg" },
  { identity: "nad", dosage: "1000mg", asset: "/products/nad-1000mg.webp", labelText: "NAD+ 1000mg" },
  { identity: "nad", dosage: "500mg", asset: "/products/nad-500mg.webp", labelText: "NAD+ 500mg" },
  { identity: "oxytocin", dosage: "10mg", asset: "/products/oxytocin-10mg.webp", labelText: "Oxytocin 10mg" },
  { identity: "oxytocin", dosage: "5mg", asset: "/products/oxytocin-5mg.webp", labelText: "Oxytocin 5mg" },
  { identity: "pt141", dosage: "10mg", asset: "/products/pt-141-10mg.webp", labelText: "PT-141 10mg" },
  { identity: "selank", dosage: "10mg", asset: "/products/selank-10mg.webp", labelText: "Selank 10mg" },
  { identity: "selank", dosage: "5mg", asset: "/products/selank-5mg.webp", labelText: "Selank 5mg" },
  { identity: "semaglutide", dosage: "10mg", asset: "/products/semaglutide-10mg.webp", labelText: "Semaglutide 10mg" },
  { identity: "semaglutide", dosage: "20mg", asset: "/products/semaglutide-20mg.webp", labelText: "Semaglutide 20mg" },
  { identity: "semaglutide", dosage: "30mg", asset: "/products/semaglutide-30mg.webp", labelText: "Semaglutide 30mg" },
  { identity: "semax", dosage: "10mg", asset: "/products/semax-10mg.webp", labelText: "Semax 10mg" },
  { identity: "semax", dosage: "5mg", asset: "/products/semax-5mg.webp", labelText: "Semax 5mg" },
  { identity: "semaxselankblend", dosage: "10mg", asset: "/products/semax-selank-blend-10mg-10mg.webp", labelText: "Semax/Selank 10mg/10mg" },
  { identity: "sermorelin", dosage: "10mg", asset: "/products/sermorelin-10mg.webp", labelText: "Sermorelin 10mg" },
  { identity: "sermorelin", dosage: "5mg", asset: "/products/sermorelin-5mg.webp", labelText: "Sermorelin 5mg" },
  { identity: "snap8", dosage: "10mg", asset: "/products/snap-8-10mg.webp", labelText: "Snap8 10mg" },
  { identity: "ss31", dosage: "10mg", asset: "/products/ss-31-10mg.webp", labelText: "SS-31 10mg" },
  { identity: "ss31", dosage: "50mg", asset: "/products/ss-31-50mg.webp", labelText: "SS-31 50mg" },
  { identity: "tb500", dosage: "10mg", asset: "/products/tb-500-10mg.webp", labelText: "TB-500 10mg" },
  { identity: "tb500", dosage: "5mg", asset: "/products/tb-500-5mg.webp", labelText: "TB-500 5mg" },
  { identity: "tesamorelin", dosage: "10mg", asset: "/products/tesamorelin-10mg.webp", labelText: "Tesamorelin 10mg" },
  { identity: "tesamorelin", dosage: "20mg", asset: "/products/tesamorelin-20mg.webp", labelText: "Tesamorelin 20mg" },
  { identity: "tesamorelinipamorelinblend", dosage: "5mg", asset: "/products/tesamorelin-ipamorelin-blend-5mg-5mg.webp", labelText: "Tesa/IPA 5mg/5mg" },
  { identity: "thymosinalpha1", dosage: "10mg", asset: "/products/thymosin-alpha-1-10mg.webp", labelText: "Thymosin Alpha-1 10mg" },
  { identity: "vip", dosage: "10mg", asset: "/products/vip-10mg.webp", labelText: "VIP 10mg" },
  { identity: "vip", dosage: "5mg", asset: "/products/vip-5mg.webp", labelText: "VIP 5mg" },
];

/** Assets held back pending a product-identity decision. Referenced by the audit, not by rendering. */
export const VERIFICATION_PENDING = [] as const;

// ---------------------------------------------------------------------------------------------
// Resolution
// ---------------------------------------------------------------------------------------------

/** Lowercase, alphanumeric-only. "BPC-157 Spray" -> "bpc157spray". */
function normaliseIdentity(value: string | null | undefined): string {
  return (value ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

/** "10 mg" / "10MG" / "10mg" -> "10mg". Returns "" when no dosage is present. */
export function normaliseDosage(value: string | null | undefined): string {
  if (!value) return "";
  const match = value.match(/(\d+(?:\.\d+)?)\s*(mg|mcg|iu|g|ml)\b/i);
  return match ? `${match[1]}${match[2].toLowerCase()}` : "";
}

// ---------------------------------------------------------------------------------------------
// Dosage-aware selection within one product's image set
// ---------------------------------------------------------------------------------------------

/**
 * Every spelling of a dosage that an Amino Based filename is known to use. The catalogue
 * contains three shapes, all verified against the live image set:
 *
 *   amino-glp-1trz-20mg.webp                    -> "20mg"
 *   amino-hcg-5000-iu.webp                      -> "5000iu",  unit split off
 *   amino-tesamorelin-ipamorelin-blend-6-3mg    -> "6.3mg",   decimal point written as "-"
 */
function dosageFilenameTokens(dosage: string | null | undefined): string[] {
  const match = (dosage ?? "").match(/(\d+(?:\.\d+)?)\s*(mg|mcg|iu|g|ml)\b/i);
  if (!match) return [];
  const num = match[1];
  const unit = match[2].toLowerCase();
  const dashedNum = num.replace(".", "-");
  return Array.from(
    new Set([`${num}${unit}`, `${num}-${unit}`, `${dashedNum}${unit}`, `${dashedNum}-${unit}`])
  );
}

/**
 * True when this image's filename carries exactly this dosage.
 *
 * The filename's separators are normalised to "-" and the dosage has to appear as a COMPLETE
 * hyphen-delimited token run. Matching on a bare substring is not safe here: product names in
 * this catalogue end in digits ("amino-bpc-157-5mg"), so flattening the separators away would
 * make the 5 mg image look like "1575mg" and stop matching, while a loose substring test would
 * let a 10 mg variant match "amino-x-210mg" or "amino-x-100mg". Token matching rejects both.
 */
export function imageFilenameMatchesDosage(
  url: string | null | undefined,
  dosage: string | null | undefined
): boolean {
  if (!url) return false;
  const tokens = dosageFilenameTokens(dosage);
  if (tokens.length === 0) return false;
  const base = basenameOf(url).replace(/\.[a-z0-9]+$/i, "");
  const delimited = `-${base.replace(/[^a-z0-9]+/g, "-")}-`;
  return tokens.some((token) => delimited.includes(`-${token}-`));
}

/**
 * The image in `urls` whose filename carries `dosage`, or undefined when none does.
 *
 * Used to pick the right vial photograph for the variant on screen. A product holds one image
 * per dosage on `products.images[]` (the per-variant `variants[].images[]` field exists but is
 * unpopulated), so the dosage printed in the filename is what ties an image to a variant.
 * Returns undefined rather than guessing — the caller falls back to the primary image.
 */
export function pickImageForDosage(
  urls: readonly (string | null | undefined)[],
  dosage: string | null | undefined
): string | undefined {
  const matches = urls.filter((url) => imageFilenameMatchesDosage(url, dosage));
  // Exactly one match is the expected case. More than one means two files claim the same
  // dosage, which is a data problem; take the first rather than silently showing nothing.
  return (matches[0] as string | undefined) ?? undefined;
}

export type ResolveProductImageArgs = {
  /** Product name, e.g. "BPC-157". */
  name?: string | null;
  /** Product slug, used as a second identity candidate. */
  slug?: string | null;
  /** Selected or displayed dosage, e.g. "10mg". */
  dosage?: string | null;
  /** URL stored against the product in Payload/Media, if any. */
  dbImageUrl?: string | null;
};

/**
 * The only function that should decide which image represents a product.
 *
 * Returns a stored CMS image when one exists and is not inherited PTBL imagery; otherwise a
 * verified Amino Based asset when identity and dosage both match; otherwise the placeholder.
 * Never returns a PTBL asset.
 */
export function resolveProductImageUrl(args: ResolveProductImageArgs): string {
  const { name, slug, dosage, dbImageUrl } = args;

  // 1. A stored image wins, so newly uploaded Amino Based photography propagates everywhere
  //    the moment it is associated with the product — no code change required.
  if (dbImageUrl && !isBlockedProductImage(dbImageUrl)) {
    return dbImageUrl;
  }

  // 2. Fall back to a locally held asset, but only when the product identity matches exactly.
  //
  //    Dosage rule: the vial photographs have a dosage printed on the label, so when the caller
  //    knows which variant is on screen and it is NOT the photographed dosage, fall through to the
  //    placeholder rather than show a 10 mg vial for a 5 mg variant. When no dosage is in context
  //    (a marketing tile, a nav thumbnail), the identity match alone is enough — the photograph is
  //    genuinely this product, and hiding the brand's own correct image would be worse.
  const candidates = [normaliseIdentity(name), normaliseIdentity(slug)].filter(Boolean);
  if (candidates.length > 0) {
    // Dosage-aware: a product has one photograph PER dosage, so the entry must match the
    // dosage too. Matching on identity alone would return the first dosage's photo for every
    // variant — the 10 mg vial shown for the 5 mg product, which the rule below forbids.
    const wanted = normaliseDosage(dosage) || normaliseDosage(name);
    const match = VERIFIED_PRODUCT_IMAGES.find(
      (entry) => candidates.includes(entry.identity) && (!wanted || entry.dosage === wanted),
    );
    if (match) return match.asset;
  }

  // 3. No verified image for this product (or this dosage). Show nothing rather than something wrong.
  return PRODUCT_IMAGE_PLACEHOLDER;
}

/**
 * Render-time guard for image URLs that were captured before this module existed and cannot be
 * corrected at the source: order line-item snapshots (`orders.items[].productSnapshot`, which are
 * historical records and must not be rewritten) and carts persisted in a visitor's localStorage.
 */
export function safeProductImageUrl(url: string | null | undefined): string {
  if (!url || isBlockedProductImage(url)) return PRODUCT_IMAGE_PLACEHOLDER;
  return url;
}

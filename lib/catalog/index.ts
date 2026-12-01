/**
 * Public entry point for the Heramino catalogue.
 *
 * Presentation code imports from here and nowhere else. That keeps one seam between product
 * data and the UI, so when the independent Heramino Payload CMS and Supabase database come
 * online only these accessors change — every page, card and query keeps working.
 *
 * Import `./catalog` directly for listing surfaces (59 KB); this module additionally pulls in
 * `./content`, which carries page-body copy and FAQs.
 */
import { HERAMINO_PRODUCTS, HERAMINO_CATEGORIES, type HeraminoCoreProduct } from "./catalog";
import { HERAMINO_CONTENT, type HeraminoProductContent } from "./content";
import type { HeraminoVariant } from "./types";

export type { HeraminoCoreProduct, HeraminoProductContent };
export type {
  HeraminoProduct,
  HeraminoVariant,
  HeraminoIdentity,
  HeraminoContent,
  HeraminoFaq,
  HeraminoSeo,
} from "./types";
export { HERAMINO_PRODUCTS, HERAMINO_CATEGORIES } from "./catalog";
export { HERAMINO_CONTENT } from "./content";

const BY_SLUG: ReadonlyMap<string, HeraminoCoreProduct> = new Map(
  HERAMINO_PRODUCTS.map((p) => [p.slug, p])
);

/** Every approved product, in catalogue order. */
export function listProducts(): HeraminoCoreProduct[] {
  return HERAMINO_PRODUCTS;
}

/** The set of approved slugs — the authority on what may appear in the shop. */
export function approvedSlugs(): ReadonlySet<string> {
  return new Set(BY_SLUG.keys());
}

/** True when a slug is part of the approved catalogue. */
export function isApprovedProduct(slug: string | null | undefined): boolean {
  return typeof slug === "string" && BY_SLUG.has(slug);
}

/** One product's core record, or null when the slug is not approved. */
export function getProduct(slug: string): HeraminoCoreProduct | null {
  return BY_SLUG.get(slug) ?? null;
}

/** One product's long-form content, or null when the slug is not approved. */
export function getProductContent(slug: string): HeraminoProductContent | null {
  return HERAMINO_CONTENT[slug] ?? null;
}

/** Products filed under a category, in catalogue order. */
export function listByCategory(category: string): HeraminoCoreProduct[] {
  return HERAMINO_PRODUCTS.filter((p) => p.category === category);
}

/**
 * Other products in the same category, excluding the product itself.
 * Returns an empty array for an unknown slug rather than falling back to arbitrary products.
 */
export function getRelatedProducts(slug: string, limit = 8): HeraminoCoreProduct[] {
  const current = BY_SLUG.get(slug);
  if (!current) return [];
  return HERAMINO_PRODUCTS.filter(
    (p) => p.category === current.category && p.slug !== current.slug
  ).slice(0, limit);
}

/** A specific presentation of a product, by its strength label. */
export function getVariant(slug: string, strength: string): HeraminoVariant | null {
  return BY_SLUG.get(slug)?.variants.find((v) => v.strength === strength) ?? null;
}

/**
 * The image for a product, optionally for a specific strength.
 *
 * Returns null when no photograph has been supplied for that presentation. Callers must fall
 * back to the neutral placeholder — showing another compound's vial would misrepresent the
 * product, which is the same rule `lib/products/productImage.ts` enforces.
 */
export function getProductImage(slug: string, strength?: string | null): string | null {
  const product = BY_SLUG.get(slug);
  if (!product) return null;
  if (strength) {
    const exact = product.variants.find((v) => v.strength === strength);
    if (exact?.image) return exact.image;
  }
  return product.variants.find((v) => v.image)?.image ?? null;
}

/** Lowest advertised price for a product, for "from $X" display. */
export function getFromPrice(slug: string): number | null {
  return BY_SLUG.get(slug)?.fromPrice ?? null;
}

/** Catalogue totals, used by tests and the shop header. */
export function catalogStats(): {
  products: number;
  variants: number;
  categories: number;
  withPhoto: number;
} {
  const variants = HERAMINO_PRODUCTS.flatMap((p) => p.variants);
  return {
    products: HERAMINO_PRODUCTS.length,
    variants: variants.length,
    categories: HERAMINO_CATEGORIES.length,
    withPhoto: variants.filter((v) => v.image).length,
  };
}

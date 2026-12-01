import { getProduct, getProductContent, getRelatedProducts } from "@/lib/catalog";
import type { HeraminoCoreProduct } from "@/lib/catalog/catalog";
import type { ShopProduct } from "@/lib/types/shop";

/**
 * Product detail data for the current design phase.
 *
 * Reads the approved Heramino catalogue from `lib/catalog` and reshapes it into the
 * `ShopProduct` form `app/product/[slug]/page.tsx` and `ProductClient` already expect. An
 * adapter only — the catalogue decides everything about a product.
 *
 * ONLY APPROVED PRODUCTS RESOLVE
 * ------------------------------
 * `getProduct` returns null for any slug outside the approved list, and the caller turns that
 * into a 404. A near-miss is never substituted, so an unapproved product cannot be reached by
 * guessing its URL even though its record still exists elsewhere.
 *
 * CONTENT INTEGRITY
 * -----------------
 * - `coaPurity`, `coaBatchNumber`, `coaFile` are never set. Certificate facts must come from a
 *   real certificate; `toShopCardProduct` maps a missing `coaPurity` to `purity: null`, i.e.
 *   "no value means no claim". The approved Heramino purity, COA, HPLC and independent
 *   verification wording still appears in the page body, unchanged.
 * - `stock` is 0 throughout, meaning "no inventory data" rather than a counted figure. Nothing
 *   in `ProductClient` reads it; it reaches only the JSON-LD availability line.
 * - Section copy and FAQs come from the per-product content records, so no two products share a
 *   description. Unresolved scientific questions stay in `lib/catalog/content.ts` under
 *   `unverified` rather than being written away.
 */

function toShopProduct(product: HeraminoCoreProduct): ShopProduct {
  const content = getProductContent(product.slug);
  const hasVariants = product.variants.length > 1;

  return {
    id: product.slug,
    name: product.name,
    slug: product.slug,
    description: content?.shortDescription ?? "",
    price: product.fromPrice,
    // No inventory source — see the note above.
    stock: 0,
    status: "active",
    isVisible: true,
    isBestSeller: false,
    categories: [{ id: `category-${product.category}`, name: product.category }],
    hasVariants,
    variants: product.variants.map((v) => ({
      sku: v.sku,
      price: v.price,
      salePrice: null,
      stock: 0,
      options: [{ key: "Dosage", value: v.strength }],
      images: v.image ? [{ image: { url: v.image } as never }] : null,
    })),
    images: product.variants.find((v) => v.image)
      ? [{ image: { url: product.variants.find((v) => v.image)!.image! } as never }]
      : null,
    seoTitle: product.seoTitle,
    seoDescription: product.seoDescription,
    productDetailsTitle: content?.productDetailsTitle ?? null,
    productDetailsDescription: content?.productDetailsDescription ?? null,
    researchFocusTitle: content?.researchFocusTitle ?? null,
    researchFocusDescription: content?.researchFocusDescription ?? null,
    qualityPurityTitle: content?.qualityPurityTitle ?? null,
    qualityPurityDescription: content?.qualityPurityDescription ?? null,
    complianceNoticeTitle: content?.complianceNoticeTitle ?? null,
    complianceNoticeDescription: content?.complianceNoticeDescription ?? null,
    faqs: (content?.faqs ?? []).map((f, i) => ({ id: `faq-${i}`, question: f.question, answer: f.answer })),
    // Certificate fields intentionally omitted — no lot-specific certificate is on file.
  };
}

/**
 * Looks up one approved product by slug. Returns null for anything not on the approved list,
 * which the caller renders as a not-found page.
 */
export function getPreviewProductBySlug(slug: string): ShopProduct | null {
  const product = getProduct(slug);
  return product ? toShopProduct(product) : null;
}

/** Other approved products in the same category. Empty for an unknown or unapproved slug. */
export function getPreviewRelatedProducts(slug: string, limit = 8): ShopProduct[] {
  return getRelatedProducts(slug, limit).map(toShopProduct);
}

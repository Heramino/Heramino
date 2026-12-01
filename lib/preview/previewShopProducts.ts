import { HERAMINO_PRODUCTS, HERAMINO_CATEGORIES } from "@/lib/catalog/catalog";
import { PRODUCT_IMAGE_PLACEHOLDER } from "@/lib/products/productImage";
import type { ShopMockProduct, CardVariant } from "@/lib/shopCardProduct";

/**
 * Shop listing data for the current design phase.
 *
 * Reads the approved Heramino catalogue from `lib/catalog` and reshapes it into the
 * `ShopMockProduct` form `ShopClient` already expects. The catalogue is the single source of
 * truth; nothing about a product is decided here.
 *
 * WHY THIS FILE STILL EXISTS
 * --------------------------
 * It is an adapter, not a data store. When the Heramino Payload instance comes online the shop
 * page switches back to its Payload query and this module stops being imported — the catalogue
 * in `lib/catalog` becomes the import payload instead. Keeping the reshaping here means the
 * production data path in `app/shop/page.tsx` never had to change.
 *
 * ONLY APPROVED PRODUCTS
 * ----------------------
 * `HERAMINO_PRODUCTS` contains exactly the client-approved list, so unapproved records cannot
 * reach the grid, the category filters, the counts or the related-product rails. Hidden
 * products are not deleted anywhere; they simply are not in this list.
 *
 * WHAT IS DELIBERATELY NOT SET
 * ----------------------------
 * - `purity` is null for every product. A purity figure must come from a lot-specific
 *   certificate, and none is on file. `toShopCardProduct` applies the same rule to Payload data.
 * - `stock` is 0 on every variant: there is no inventory source. Nothing in the shop grid or
 *   the product card reads it, so no availability is implied anywhere in the UI.
 * - No sale price, discount or comparison price.
 */

/** Short label under a product name. Derived from the category, not a new claim. */
function typeLabel(category: string): string {
  return category.replace(/\s*Research Compounds$/i, "").trim();
}

function toCard(product: (typeof HERAMINO_PRODUCTS)[number]): ShopMockProduct {
  const variants: CardVariant[] = product.variants.map((v) => ({
    sku: v.sku,
    price: v.price,
    salePrice: null,
    // No inventory source exists; not read by the grid or the card.
    stock: 0,
    label: v.strength,
    image: v.image ?? PRODUCT_IMAGE_PLACEHOLDER,
  }));

  const primaryImage = product.variants.find((v) => v.image)?.image ?? PRODUCT_IMAGE_PLACEHOLDER;

  return {
    id: product.slug,
    name: product.name,
    slug: product.slug,
    description: product.shortDescription,
    dosageOptions: product.variants.map((v) => v.strength),
    hasVariants: product.variants.length > 1,
    variants,
    // No certificate on file means no purity claim — see the note above.
    purity: null,
    type: typeLabel(product.category),
    price: product.fromPrice,
    image: primaryImage,
    featured: false,
    category: product.category,
  };
}

/** Category filter rail, in catalogue order. */
export const PREVIEW_SHOP_CATEGORIES: string[] = [...HERAMINO_CATEGORIES];

/** The approved catalogue, shaped for `ShopClient`. */
export const PREVIEW_SHOP_PRODUCTS: ShopMockProduct[] = HERAMINO_PRODUCTS.map(toCard);

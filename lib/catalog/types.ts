/**
 * Heramino product catalogue — type definitions.
 *
 * PURPOSE
 * -------
 * One typed, centralised description of the Heramino catalogue, kept separate from every
 * presentation component. The shop grid, product page, search and structured data all read
 * from here rather than holding product facts of their own.
 *
 * FORWARD COMPATIBILITY WITH PAYLOAD / POSTGRES
 * ---------------------------------------------
 * These shapes deliberately mirror `lib/types/shop.ts` (`ShopProduct`, `ShopVariant`), which is
 * the shape Payload's `products` collection already returns. That makes the future migration a
 * field-for-field map rather than a rewrite:
 *
 *   HeraminoProduct.slug          -> products.slug
 *   HeraminoProduct.name          -> products.name
 *   HeraminoVariant.sku           -> products.variants[].sku
 *   HeraminoVariant.price         -> products.variants[].price
 *   HeraminoProduct.content.*     -> products.{productDetails,researchFocus,qualityPurity,...}
 *
 * This is NOT a second backend. There is no server, no mock API and no datastore here — only
 * typed modules read at build time. When the Heramino Payload instance and its Supabase
 * database exist, these records become the import payload and the runtime source switches to
 * Payload; nothing in the presentation layer has to change.
 *
 * SOURCE OF TRUTH
 * ---------------
 * Products, variants and prices come from the client-approved product list. Molecular identity
 * comes from `content-generation/verified-identities.json`. No price, dosage, purity figure,
 * certificate or molecular value is authored here.
 */

/** A purchasable presentation of a product, e.g. "10mg". */
export interface HeraminoVariant {
  /** Stock-keeping unit. Preserved from the existing catalogue where one already existed. */
  sku: string;
  /** Label shown in the dosage selector, exactly as the approved list writes it. */
  strength: string;
  /** USD, 2-decimal precision, exactly as the approved price list states it. */
  price: number;
  /** Web-optimised photograph for this exact presentation, or null when none is supplied. */
  image: string | null;
}

/**
 * Verified molecular identity, sourced from `verified-identities.json` (PubChem-matched).
 *
 * Every field is nullable on purpose. A multi-component blend has no single formula, and the
 * source data marks those records explicitly — see `blendNote`. Absent data stays absent; it is
 * never estimated, and a null here must render as "not stated" rather than a guess.
 */
export interface HeraminoIdentity {
  matchedName: string | null;
  /** PubChem Compound ID. */
  cid: number | null;
  formula: string | null;
  /** Molecular weight as recorded, kept as a string so significant figures survive. */
  mw: string | null;
  cas: string | null;
  /** True for multi-component products, where a combined formula does not exist. */
  blend: boolean;
  /** The source record's own caution about blends. Surfaced, never paraphrased away. */
  blendNote: string | null;
}

/** One question/answer pair on a product page. */
export interface HeraminoFaq {
  question: string;
  answer: string;
}

/**
 * Long-form page content. Section titles and bodies are stored as a pair so the CMS can later
 * own both, matching the existing Payload fields (`productDetailsTitle` / `...Description`).
 */
export interface HeraminoContent {
  /** One-sentence product-specific summary. Replaces the old single-template description. */
  shortDescription: string;
  productDetailsTitle: string;
  productDetailsDescription: string;
  researchFocusTitle: string;
  researchFocusDescription: string;
  qualityPurityTitle: string;
  qualityPurityDescription: string;
  complianceNoticeTitle: string;
  complianceNoticeDescription: string;
  faqs: HeraminoFaq[];
}

/** Search metadata for one product page. */
export interface HeraminoSeo {
  title: string;
  description: string;
  primaryKeyword: string | null;
  secondaryKeywords: string[];
  longTailKeywords: string[];
  /** The single dominant intent this page answers, used to keep pages from cannibalising. */
  primarySearchIntent: string | null;
}

/** A product in the approved Heramino catalogue. */
export interface HeraminoProduct {
  /** URL segment. Preserved from the existing catalogue so no product URL breaks. */
  slug: string;
  /** Display name, spelled as the approved product list spells it. */
  name: string;
  category: string;
  variants: HeraminoVariant[];
  identity: HeraminoIdentity | null;
  content: HeraminoContent;
  seo: HeraminoSeo;
  /**
   * Scientific questions the source material flagged as unresolved — salt form, counter-ion
   * content, peptide content vs fill mass and similar. Carried through deliberately: these are
   * real gaps, and removing them to make a page look complete would misrepresent the product.
   */
  unverified: string[];
  /** Lowest variant price, for "from $X" display. Derived, never authored. */
  fromPrice: number;
}

/** Category names, in the order the shop should list them. */
export type HeraminoCategory = string;

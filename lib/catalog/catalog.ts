import type { HeraminoIdentity, HeraminoVariant } from "./types";

/**
 * Core catalogue data — the approved Heramino product list.
 *
 * Deliberately excludes long-form copy and FAQs; those live in ./content.ts so that the shop
 * grid, search and navigation never pull page-body text into their bundle. The product detail
 * page is the only consumer that needs both.
 *
 * SOURCES (nothing here is authored from imagination)
 * ---------------------------------------------------
 * - Products, presentations, prices : the client-approved product list (USD, 2dp).
 * - Slugs and existing SKUs         : preserved from the previous catalogue, so no product URL
 *                                     or historical order reference breaks. 24 SKUs are new,
 *                                     generated as SLUG-STRENGTH for presentations the previous
 *                                     catalogue did not carry.
 * - Molecular identity              : content-generation/verified-identities.json (PubChem).
 *                                     Null throughout for blends, which have no single formula.
 *
 * ABSENT ON PURPOSE
 * -----------------
 * - No purity figure. Purity must come from a lot-specific certificate; the previous catalogue
 *   asserted one blanket "≥99.0%" across every product.
 * - No stock, availability, sale price or comparison price. No source exists for any of them.
 * - No spray products — not on the approved list.
 *
 * B-12, Pinealon and Adamax are approved but parked pending category assignment.
 */
export interface HeraminoCoreProduct {
  slug: string;
  name: string;
  category: string;
  fromPrice: number;
  variants: HeraminoVariant[];
  identity: HeraminoIdentity | null;
  seoTitle: string;
  seoDescription: string;
  shortDescription: string;
}

export const HERAMINO_PRODUCTS: HeraminoCoreProduct[] = [
  {
    slug: "5-amino-1mq",
    name: "5-Amino-1MQ",
    category: "GLP-1 & Metabolic Research Compounds",
    fromPrice: 20,
    variants: [
      {
        sku: "5AMINO1MQ-10MG",
        strength: "10mg",
        price: 20,
        image: "/products/5-amino-1mq-10mg.webp"
      },
      {
        sku: "5AMINO1MQ-50MG",
        strength: "50mg",
        price: 24,
        image: "/products/5-amino-1mq-50mg.webp"
      }
    ],
    identity: {
      matchedName: "5-amino-1-methylquinolinium",
      cid: 950107,
      formula: "C10H11N2+",
      mw: "159.21",
      cas: "685079-15-6",
      blend: false,
      blendNote: null
    },
    seoTitle: "5-Amino-1MQ | NNMT Inhibitor, Cation Salt Form Unstated | Heramino",
    seoDescription: "5-Amino-1MQ is a small-molecule NNMT inhibitor, CAS 685079-15-6. Three preclinical papers, no human trial, and a counter-anion question that affects every calculation.",
    shortDescription: "5-Amino-1MQ is a small molecule, not a peptide. PubChem records 5-amino-1-methylquinolinium as CID 950107, formula C10H11N2+, molecular weight 159.21, CAS 685079-15-6. The trailing plus sign is significant: the catalogued record is a cation, and the counter-anion of any supplied material is not stated. It is studied as an inhibitor of nicotinamide N-methyltransferase. Supplied for laboratory research use only. No clinical trial of the compound in humans could be found."
  },
  {
    slug: "ahk-cu",
    name: "AHK-Cu",
    category: "Cosmetic & Skin Research Compounds",
    fromPrice: 18,
    variants: [
      {
        sku: "AHKCU-50MG",
        strength: "50mg",
        price: 18,
        image: "/products/ahk-cu-50mg.webp"
      },
      {
        sku: "AHKCU-100MG",
        strength: "100mg",
        price: 20,
        image: "/products/ahk-cu-100mg.webp"
      }
    ],
    identity: {
      matchedName: "AHK-Cu",
      cid: 168431292,
      formula: "C15H24ClCuN6O4-",
      mw: "451.39",
      cas: "682809-81-0",
      blend: false,
      blendNote: null
    },
    seoTitle: "AHK-Cu | Copper Tripeptide, Thin Evidence Base | Heramino",
    seoDescription: "AHK-Cu is the copper complex of alanyl-histidyl-lysine, CAS 682809-81-0. What is verified, and why most claims about it are borrowed from GHK research.",
    shortDescription: "AHK-Cu is a copper-binding tripeptide recorded by PubChem as CID 168431292, formula C15H24ClCuN6O4-, molecular weight 451.39, CAS 682809-81-0. It is structurally analogous to GHK-Cu, differing in the first residue. Supplied as a solid for laboratory research use only. The AHK-specific literature is thin, and claims encountered for this compound are frequently extrapolated from work on GHK rather than demonstrated for AHK itself."
  },
  {
    slug: "aod9604",
    name: "AOD-9604",
    category: "GLP-1 & Metabolic Research Compounds",
    fromPrice: 24,
    variants: [
      {
        sku: "AOD960-5MG",
        strength: "5mg",
        price: 24,
        image: "/products/aod9604-5mg.webp"
      },
      {
        sku: "AOD960-10MG",
        strength: "10mg",
        price: 31,
        image: "/products/aod9604-10mg.webp"
      }
    ],
    identity: {
      matchedName: "AOD9604",
      cid: 71300630,
      formula: "C78H123N23O23S2",
      mw: "1815.1",
      cas: "221231-10-3",
      blend: false,
      blendNote: null
    },
    seoTitle: "AOD9604 | hGH 176-191 Fragment, Discontinued | Heramino",
    seoDescription: "AOD9604 is a modified human growth hormone 176-191 fragment, CAS 221231-10-3. It reached clinical development for obesity and was discontinued; no completed trial result is indexed.",
    shortDescription: "AOD9604 is a modified fragment corresponding to residues 176 to 191 of human growth hormone. PubChem records it as CID 71300630, formula C78H123N23O23S2, molecular weight 1815.1, CAS 221231-10-3. Development for obesity progressed into the clinic and then stopped. Searching the PubMed-indexed peer-reviewed literature produces no completed efficacy result for the compound. Supplied as a solid for laboratory research use only."
  },
  {
    slug: "ara-290",
    name: "ARA-290",
    category: "Healing & Recovery Research Compounds",
    fromPrice: 24,
    variants: [
      {
        sku: "ARA290-10MG",
        strength: "10mg",
        price: 24,
        image: "/products/ara-290-10mg.webp"
      }
    ],
    identity: {
      matchedName: "ARA-290",
      cid: 91810664,
      formula: "C51H84N16O21",
      mw: "1257.3",
      cas: "1208243-50-8",
      blend: false,
      blendNote: null
    },
    seoTitle: "ARA-290 (Cibinetide) | Phase 2b Trial Data | Heramino",
    seoDescription: "ARA-290 is an 11-residue erythropoietin-derived peptide, CAS 1208243-50-8. What the phase 2b corneal nerve fibre data showed, and what it did not.",
    shortDescription: "ARA-290, also called cibinetide, is an eleven-residue peptide derived from a helical region of erythropoietin. PubChem records it as CID 91810664, formula C51H84N16O21, molecular weight 1257.3, CAS 1208243-50-8. It reached a phase 2b trial in sarcoidosis-associated small nerve fibre loss. Supplied as a solid for laboratory research use only. It is not approved in any jurisdiction."
  },
  {
    slug: "bac-water",
    name: "BAC Water",
    category: "Reconstitution & Lab Supplies",
    fromPrice: 5,
    variants: [
      {
        sku: "BACWAT-3ML",
        strength: "3mL",
        price: 5,
        image: "/products/bac-water-3ml.webp"
      },
      {
        sku: "BACWAT-10ML",
        strength: "10mL",
        price: 6,
        image: "/products/bac-water-10ml.webp"
      }
    ],
    identity: {
      matchedName: null,
      cid: null,
      formula: null,
      mw: null,
      cas: null,
      blend: true,
      blendNote: "MULTI-COMPONENT PRODUCT - no single molecular formula exists. Typical composition: sterile water with benzyl alcohol preservative - NOT a peptide. Exact per-vial composition and ratios are supplier-specified and NOT VERIFIED. Describe each named component by its own verified identifiers; never state a combined formula or invent ratios."
    },
    seoTitle: "Bacteriostatic Water | Benzyl Alcohol Diluent, Research Grade | Heramino",
    seoDescription: "Research-grade bacteriostatic water is a benzyl-alcohol-preserved diluent. How it differs from the FDA-labelled USP product, and the neonatal contraindication on that label.",
    shortDescription: "Bacteriostatic water is a benzyl-alcohol-preserved aqueous diluent used in laboratories for dissolving solid compounds. This is research-grade material supplied for laboratory use only. It is not Bacteriostatic Water for Injection USP, which is an FDA-labelled prescription product; the approved labelling for that reference category lists neonatal toxicity as a contraindication and warning. No sterility, pyrogen or monograph-compliance claim is made for this material."
  },
  {
    slug: "bpc-157",
    name: "BPC-157",
    category: "Healing & Recovery Research Compounds",
    fromPrice: 17,
    variants: [
      {
        sku: "BPC157-5MG",
        strength: "5mg",
        price: 17,
        image: "/products/bpc-157-5mg.webp"
      },
      {
        sku: "BPC157-10MG",
        strength: "10mg",
        price: 20,
        image: "/products/bpc-157-10mg.webp"
      }
    ],
    identity: null,
    seoTitle: "BPC-157 | Pentadecapeptide, Two Salt Forms, No Published Trial | Heramino",
    seoDescription: "BPC-157 is a 15-residue gastric peptide derivative, MW 1419. Two PubChem records for free base and acetate, a phase I trial with no posted results, and a very large review literature.",
    shortDescription: "BPC-157 is a synthetic pentadecapeptide derived from a protein found in human gastric juice, with a molecular weight of 1419 as stated in the primary literature. PubChem holds two records for it: CID 9941957 for the free base and CID 155977614 for the acetate salt. It carries FDA UNII 8ED8NXK95P. Supplied as a solid for laboratory research use only. It is not approved as a medicine in any jurisdiction and no completed clinical trial result for it has been published."
  },
  {
    slug: "bpc-157-tb-500-blend",
    name: "BPC/TB-500",
    category: "Healing & Recovery Research Compounds",
    fromPrice: 24,
    variants: [
      {
        sku: "BPCTB5-55",
        strength: "5mg/5mg",
        price: 24,
        image: "/products/bpc-157-tb-500-blend-5mg-5mg.webp"
      },
      {
        sku: "BPCTB5-1010",
        strength: "10mg/10mg",
        price: 30,
        image: "/products/bpc-157-tb-500-blend-10mg-10mg.webp"
      }
    ],
    identity: {
      matchedName: null,
      cid: null,
      formula: null,
      mw: null,
      cas: null,
      blend: true,
      blendNote: "MULTI-COMPONENT PRODUCT - no single molecular formula exists. Typical composition: BPC-157 + TB-500. Exact per-vial composition and ratios are supplier-specified and NOT VERIFIED. Describe each named component by its own verified identifiers; never state a combined formula or invent ratios."
    },
    seoTitle: "BPC-157 + TB-500 Blend | One Component's Identity Open | Heramino",
    seoDescription: "A two-component research blend. The TB-500 component may be a 4963 Da protein or an 889 Da fragment, a 5.6-fold difference, and no combination evidence exists.",
    shortDescription: "This is a two-component blend pairing BPC-157 with TB-500 in a single vial. Which TB-500 entity is present, full-length thymosin beta-4 at approximately 4963 Da or the Ac-LKKTETQ fragment at approximately 889 Da, is unverified and is the primary blocking issue. Neither component is approved anywhere, and TB-500 and thymosin beta-4 are prohibited in sport under WADA Prohibited List section S2. Supplied for laboratory research use only."
  },
  {
    slug: "cagrilintide",
    name: "Cagrilintide",
    category: "GLP-1 & Metabolic Research Compounds",
    fromPrice: 26,
    variants: [
      {
        sku: "CAGRILINTIDE-5MG",
        strength: "5mg",
        price: 26,
        image: "/products/cagrilintide-5mg.webp"
      },
      {
        sku: "CAGRIL-10MG",
        strength: "10mg",
        price: 29,
        image: "/products/cagrilintide-10mg.webp"
      }
    ],
    identity: {
      matchedName: "cagrilintide",
      cid: 171397054,
      formula: "C194H312N54O59S2",
      mw: "4409",
      cas: "1415456-99-3",
      blend: false,
      blendNote: null
    },
    seoTitle: "Cagrilintide | Long-Acting Amylin Analogue, Investigational | Heramino",
    seoDescription: "Cagrilintide is an investigational long-acting amylin analogue, CAS 1415456-99-3, MW 4409. Preclinical receptor pharmacology, the CagriSema combination, and the lean mass question.",
    shortDescription: "Cagrilintide, also known as AM833, is an investigational long-acting amylin analogue. PubChem records it as CID 171397054, formula C194H312N54O59S2, molecular weight 4409, CAS 1415456-99-3. It is studied in obesity, including in combination with semaglutide. Supplied as a solid for laboratory research use only. It is investigational and not approved in any jurisdiction."
  },
  {
    slug: "cjc-1295-ipamorelin",
    name: "CJC/Ipamorelin",
    category: "Growth Hormone Secretagogue Research Compounds",
    fromPrice: 24,
    variants: [
      {
        sku: "CJC1295IPAMORELIN-10MG10MG",
        strength: "10mg/10mg",
        price: 24,
        image: "/products/cjc-1295-ipamorelin-10mg-10mg.webp"
      }
    ],
    identity: {
      matchedName: null,
      cid: null,
      formula: null,
      mw: null,
      cas: null,
      blend: true,
      blendNote: "MULTI-COMPONENT PRODUCT - no single molecular formula exists. Typical composition: CJC-1295 + ipamorelin. Exact per-vial composition and ratios are supplier-specified and NOT VERIFIED. Describe each named component by its own verified identifiers; never state a combined formula or invent ratios."
    },
    seoTitle: "CJC-1295 + Ipamorelin Blend | Which Variant Is Unstated | Heramino",
    seoDescription: "A two-component blend of a GRF analogue and a GHS-R1a agonist. The product name does not state whether the CJC-1295 is the DAC or non-DAC version.",
    shortDescription: "This is a two-component blend pairing CJC-1295 with ipamorelin in a single vial. The product name does not state which CJC-1295 variant is present, with DAC or without, and the two differ materially in pharmacology. Per-component quantity and ratio are supplier-specified rather than measured. Supplied as a solid for laboratory research use only. Neither component is an approved medicine and both are prohibited in sport."
  },
  {
    slug: "cjc-1295-no-dac",
    name: "CJC-1295 No DAC",
    category: "Growth Hormone Secretagogue Research Compounds",
    fromPrice: 22,
    variants: [
      {
        sku: "CJC1295NODAC-5MG",
        strength: "5mg",
        price: 22,
        image: "/products/cjc-1295-no-dac-5mg.webp"
      },
      {
        sku: "CJC129-10MG",
        strength: "10mg",
        price: 26,
        image: "/products/cjc-1295-no-dac-10mg.webp"
      }
    ],
    identity: {
      matchedName: null,
      cid: null,
      formula: null,
      mw: null,
      cas: null,
      blend: false,
      blendNote: null
    },
    seoTitle: "CJC-1295 no DAC | Identity Not Established | Heramino",
    seoDescription: "CJC-1295 without DAC has no PubChem record and no established formula, mass or CAS number. A name search falls back to sermorelin, a different compound.",
    shortDescription: "CJC-1295 without DAC, also called modified GRF (1-29), is a growth hormone releasing factor analogue for which no chemical identity record was found. PubChem returns no CID for either name, and a name query falls back to sermorelin, which is a different compound. No molecular formula, molecular weight or CAS number is asserted on this page because none is established. Supplied as a solid for laboratory research use only. Not approved in any jurisdiction and prohibited in sport."
  },
  {
    slug: "cjc-1295-with-dac",
    name: "CJC-1295 W/DAC",
    category: "Growth Hormone Secretagogue Research Compounds",
    fromPrice: 29,
    variants: [
      {
        sku: "CJCWDA-5MG",
        strength: "5mg",
        price: 29,
        image: "/products/cjc-1295-with-dac-5mg.webp"
      },
      {
        sku: "CJC1295WITHDAC-10MG",
        strength: "10mg",
        price: 31,
        image: "/products/cjc-1295-with-dac-10mg.webp"
      }
    ],
    identity: {
      matchedName: "CJC-1295",
      cid: 91971820,
      formula: "C165H269N47O46",
      mw: "3647.2",
      cas: "446262-90-4",
      blend: false,
      blendNote: null
    },
    seoTitle: "CJC-1295 with DAC | Albumin-Binding GRF Analogue | Heramino",
    seoDescription: "CJC-1295 with DAC is a GRF analogue with an albumin-binding modification, CAS 446262-90-4, MW 3647.2. No approved secretagogue exists for GH deficiency.",
    shortDescription: "CJC-1295 with DAC is a growth hormone releasing factor analogue bearing a drug affinity complex modification that binds reversibly to serum albumin. PubChem records it as CID 91971820, formula C165H269N47O46, molecular weight 3647.2, CAS 446262-90-4. Supplied as a solid for laboratory research use only. It is not approved in any jurisdiction and is prohibited in sport."
  },
  {
    slug: "dsip",
    name: "DSIP",
    category: "Cognitive & Nootropic Research Compounds",
    fromPrice: 18,
    variants: [
      {
        sku: "DSIP-5MG",
        strength: "5mg",
        price: 18,
        image: "/products/dsip-5mg.webp"
      },
      {
        sku: "DSIP-10MG",
        strength: "10mg",
        price: 21,
        image: "/products/dsip-10mg.webp"
      }
    ],
    identity: {
      matchedName: "delta sleep-inducing peptide",
      cid: 68816,
      formula: "C35H48N10O15",
      mw: "848.8",
      cas: "62568-57-4",
      blend: false,
      blendNote: null
    },
    seoTitle: "DSIP | Delta Sleep-Inducing Peptide, No Known Receptor | Heramino",
    seoDescription: "DSIP is a nonapeptide, CAS 62568-57-4, MW 848.8. Two rat studies, no human RCT, no established receptor, and the sleep data used a phosphorylated form.",
    shortDescription: "DSIP, delta sleep-inducing peptide, is a nonapeptide first identified in connection with sleep research. PubChem records it as CID 68816, formula C35H48N10O15, molecular weight 848.8, CAS 62568-57-4. No established receptor or molecular target was identified for it, and no completed randomised controlled trial in humans appears in the PubMed-indexed literature. Supplied as a solid for laboratory research use only."
  },
  {
    slug: "epitalon",
    name: "Epithalon",
    category: "Longevity & Anti-Aging Research Compounds",
    fromPrice: 18,
    variants: [
      {
        sku: "EPITAL-10MG",
        strength: "10mg",
        price: 18,
        image: "/products/epitalon-10mg.webp"
      },
      {
        sku: "EPITAL-50MG",
        strength: "50mg",
        price: 33,
        image: "/products/epitalon-50mg.webp"
      }
    ],
    identity: {
      matchedName: "epitalon",
      cid: 219042,
      formula: "C14H22N4O9",
      mw: "390.35",
      cas: "307297-39-8",
      blend: false,
      blendNote: null
    },
    seoTitle: "Epitalon (AEDG) | Ala-Glu-Asp-Gly Tetrapeptide | Heramino",
    seoDescription: "Epitalon is the tetrapeptide Ala-Glu-Asp-Gly, CAS 307297-39-8. Verified identity, what the published work shows, and why the evidence base needs careful reading.",
    shortDescription: "Epitalon is the synthetic tetrapeptide alanyl-glutamyl-aspartyl-glycine, abbreviated AEDG. PubChem records it as CID 219042, formula C14H22N4O9, molecular weight 390.35, CAS 307297-39-8. It is associated with research on the pineal gland and cellular ageing. Supplied as a solid for laboratory research use only. No controlled human trial outcome is identified among the references compiled for this page."
  },
  {
    slug: "ghk-cu",
    name: "GHK-Cu",
    category: "Cosmetic & Skin Research Compounds",
    fromPrice: 16,
    variants: [
      {
        sku: "GHKCU-50MG",
        strength: "50mg",
        price: 16,
        image: "/products/ghk-cu-50mg.webp"
      },
      {
        sku: "GHKCU-100MG",
        strength: "100mg",
        price: 18,
        image: "/products/ghk-cu-100mg.webp"
      }
    ],
    identity: {
      matchedName: "GHK-Cu",
      cid: 139035031,
      formula: "C14H21CuN6O4-",
      mw: "400.90",
      cas: "130120-56-8",
      blend: false,
      blendNote: null
    },
    seoTitle: "GHK-Cu | Copper Tripeptide-1 Research Material | Heramino",
    seoDescription: "GHK-Cu is the copper(II) complex of glycyl-histidyl-lysine, CAS 130120-56-8. Identity, copper stoichiometry and what the literature does and does not establish.",
    shortDescription: "GHK-Cu is the copper(II) coordination complex of the tripeptide glycyl-L-histidyl-L-lysine, catalogued by PubChem as CID 139035031 with the formula C14H21CuN6O4- and a molecular weight of 400.90, CAS 130120-56-8. It is the species referred to in cosmetic ingredient listings as Copper Tripeptide-1. Supplied as a solid for laboratory research use only; whether any given lot is the fully formed chelate or the uncomplexed tripeptide is not verified here."
  },
  {
    slug: "glow",
    name: "Glow",
    category: "Healing & Recovery Research Compounds",
    fromPrice: 32,
    variants: [
      {
        sku: "GLOW-70MG",
        strength: "70mg",
        price: 32,
        image: "/products/glow-70mg.webp"
      }
    ],
    identity: {
      matchedName: null,
      cid: null,
      formula: null,
      mw: null,
      cas: null,
      blend: true,
      blendNote: "MULTI-COMPONENT PRODUCT - no single molecular formula exists. Typical composition: GHK-Cu + BPC-157 + TB-500 (commonly marketed composition). Exact per-vial composition and ratios are supplier-specified and NOT VERIFIED. Describe each named component by its own verified identifiers; never state a combined formula or invent ratios."
    },
    seoTitle: "Glow Blend | Three Components, Composition Unverified | Heramino",
    seoDescription: "A multi-component research blend. The composition is the commonly marketed one and is not verified, no component quantities are stated, and no molar calculation is possible.",
    shortDescription: "Glow is a multi-component research blend supplied in a single 70 mg vial. The three-component composition commonly associated with this name is not verified for this product, and no component quantities are stated, so no molar calculation of any kind is possible. No component is approved in any jurisdiction, and TB-500 and thymosin beta-4 are prohibited in sport under WADA Prohibited List section S2. Supplied for laboratory research use only."
  },
  {
    slug: "glp-1trz",
    name: "Tirzepatide",
    category: "GLP-1 & Metabolic Research Compounds",
    fromPrice: 20,
    variants: [
      {
        sku: "TIRZEP-10MG",
        strength: "10mg",
        price: 20,
        image: "/products/glp-1trz-10mg.webp"
      },
      {
        sku: "TIRZEP-20MG",
        strength: "20mg",
        price: 24,
        image: "/products/glp-1trz-20mg.webp"
      },
      {
        sku: "TIRZEP-30MG",
        strength: "30mg",
        price: 27,
        image: "/products/glp-1trz-30mg.webp"
      },
      {
        sku: "GLP1TRZ-40MG",
        strength: "40mg",
        price: 30,
        image: "/products/glp-1trz-40mg.webp"
      },
      {
        sku: "TIRZEP-60MG",
        strength: "60mg",
        price: 40,
        image: "/products/glp-1trz-60mg.webp"
      }
    ],
    identity: null,
    seoTitle: "Tirzepatide (GLP-1TRZ) | Dual GIP/GLP-1 Agonist | Heramino",
    seoDescription: "Tirzepatide is a dual GIP and GLP-1 receptor agonist, CAS 2023788-19-2, MW 4813. An approved medicine exists; this research material is not that product.",
    shortDescription: "Tirzepatide is a dual GIP and GLP-1 receptor co-agonist. PubChem records a molecular formula of C225H348N48O68 and molecular weight 4813, with CAS 2023788-19-2 and CIDs including 166567236 and 163285897. Approved tirzepatide medicines exist and are available on prescription; the material supplied here is research-grade and is not an approved product. Supplied for laboratory research use only."
  },
  {
    slug: "glp-3rta",
    name: "Retatrutide",
    category: "GLP-1 & Metabolic Research Compounds",
    fromPrice: 22,
    variants: [
      {
        sku: "RETATR-10MG",
        strength: "10mg",
        price: 22,
        image: "/products/glp-3rta-10mg.webp"
      },
      {
        sku: "GLP3RTA-15MG",
        strength: "15mg",
        price: 26,
        image: "/products/glp-3rta-15mg.webp"
      },
      {
        sku: "RETATR-20MG",
        strength: "20mg",
        price: 31,
        image: "/products/glp-3rta-20mg.webp"
      },
      {
        sku: "RETATR-30MG",
        strength: "30mg",
        price: 33,
        image: "/products/glp-3rta-30mg.webp"
      },
      {
        sku: "GLP3RTA-40MG",
        strength: "40mg",
        price: 40,
        image: "/products/glp-3rta-40mg.webp"
      },
      {
        sku: "RETATR-60MG",
        strength: "60mg",
        price: 50,
        image: "/products/glp-3rta-60mg.webp"
      }
    ],
    identity: null,
    seoTitle: "Retatrutide (GLP-3RTA) | Triple Agonist, Formula Disputed | Heramino",
    seoDescription: "Retatrutide is an investigational GLP-1, GIP and glucagon triple agonist. PubChem has no record, FDA GSRS holds two conflicting formulas, and mislabelled products are documented.",
    shortDescription: "Retatrutide, also designated LY3437943, is an investigational triple agonist at the GLP-1, GIP and glucagon receptors, CAS 2381089-83-2. PubChem holds no record for it, and FDA GSRS contains two conflicting formula entries, so the exact molecular formula is not independently verified. Published work documents composition and labelling inaccuracy in products sold under this name. Supplied for laboratory research use only. It is investigational and not approved in any jurisdiction."
  },
  {
    slug: "glutathione",
    name: "Glutathione",
    category: "Longevity & Anti-Aging Research Compounds",
    fromPrice: 19,
    variants: [
      {
        sku: "GLUTAT-600MG",
        strength: "600mg",
        price: 19,
        image: "/products/glutathione-600mg.webp"
      },
      {
        sku: "GLUTAT-1500MG",
        strength: "1500mg",
        price: 22,
        image: "/products/glutathione-1500mg.webp"
      }
    ],
    identity: {
      matchedName: "glutathione",
      cid: 124886,
      formula: "C10H17N3O6S",
      mw: "307.33",
      cas: "70-18-8",
      blend: false,
      blendNote: null
    },
    seoTitle: "Glutathione | GSH Tripeptide, Oxidation and Bioavailability | Heramino",
    seoDescription: "Glutathione is the endogenous tripeptide GSH, CAS 70-18-8. What a 6-month randomised oral trial showed, why bioavailability is contested, and the GSSG problem.",
    shortDescription: "Glutathione is an endogenous tripeptide of glutamate, cysteine and glycine, abbreviated GSH. PubChem records it as CID 124886, formula C10H17N3O6S, molecular weight 307.33, CAS 70-18-8. Its free thiol oxidises readily in air to the disulfide dimer GSSG, a distinct chemical entity. Supplied for laboratory research use only. No jurisdiction approves it as a drug, and a search for an FDA-approved injectable glutathione product returned nothing."
  },
  {
    slug: "ipamorelin",
    name: "Ipamorelin",
    category: "Growth Hormone Secretagogue Research Compounds",
    fromPrice: 18,
    variants: [
      {
        sku: "IPAMOR-5MG",
        strength: "5mg",
        price: 18,
        image: "/products/ipamorelin-5mg.webp"
      },
      {
        sku: "IPAMOR-10MG",
        strength: "10mg",
        price: 20,
        image: "/products/ipamorelin-10mg.webp"
      }
    ],
    identity: {
      matchedName: "ipamorelin",
      cid: 9831659,
      formula: "C38H49N9O5",
      mw: "711.9",
      cas: "170851-70-4",
      blend: false,
      blendNote: null
    },
    seoTitle: "Ipamorelin | Selective GHS-R1a Agonist Pentapeptide | Heramino",
    seoDescription: "Ipamorelin is a pentapeptide ghrelin receptor agonist, CAS 170851-70-4, MW 711.9. What the GHS-R1a literature shows, and why MK-0677 data is not ipamorelin data.",
    shortDescription: "Ipamorelin is a synthetic pentapeptide that acts as an agonist at the ghrelin receptor, GHS-R1a. PubChem records it as CID 9831659, formula C38H49N9O5, molecular weight 711.9, CAS 170851-70-4. Supplied as a solid for laboratory research use only. It is not approved in any jurisdiction and is prohibited in sport."
  },
  {
    slug: "kisspeptin",
    name: "Kisspeptin",
    category: "Sexual & Hormonal Research Compounds",
    fromPrice: 21,
    variants: [
      {
        sku: "KISSPEPTIN-5MG",
        strength: "5mg",
        price: 21,
        image: "/products/kisspeptin-5mg.webp"
      },
      {
        sku: "KISSPE-10MG",
        strength: "10mg",
        price: 24,
        image: "/products/kisspeptin-10mg.webp"
      }
    ],
    identity: {
      matchedName: "kisspeptin-10",
      cid: 25240297,
      formula: "C63H83N17O14",
      mw: "1302.4",
      cas: "374675-21-5",
      blend: false,
      blendNote: null
    },
    seoTitle: "Kisspeptin-10 | GPR54 Agonist, Diagnostic Probe | Heramino",
    seoDescription: "Kisspeptin-10 is a GPR54 agonist, CAS 374675-21-5, MW 1302.4. A stimulation test predicted puberty better than GnRH, inhibin B or genetic testing.",
    shortDescription: "Kisspeptin-10 is a decapeptide agonist at GPR54, the kisspeptin receptor, which sits upstream of GnRH in the reproductive endocrine axis. PubChem records it as CID 25240297, formula C63H83N17O14, molecular weight 1302.4, CAS 374675-21-5. It has been studied in humans as an investigational diagnostic probe. Which kisspeptin length is supplied, the 10-residue or the 54-residue form, is not verified. Supplied for laboratory research use only and not approved in any jurisdiction."
  },
  {
    slug: "klow",
    name: "KLOW",
    category: "Healing & Recovery Research Compounds",
    fromPrice: 35,
    variants: [
      {
        sku: "KLOW-80MG",
        strength: "80mg",
        price: 35,
        image: "/products/klow-80mg.webp"
      }
    ],
    identity: {
      matchedName: null,
      cid: null,
      formula: null,
      mw: null,
      cas: null,
      blend: true,
      blendNote: "MULTI-COMPONENT PRODUCT - no single molecular formula exists. Typical composition: GHK-Cu + BPC-157 + TB-500 + KPV (commonly marketed composition). Exact per-vial composition and ratios are supplier-specified and NOT VERIFIED. Describe each named component by its own verified identifiers; never state a combined formula or invent ratios."
    },
    seoTitle: "Klow Blend | Four Components, Composition Unverified | Heramino",
    seoDescription: "A four-component research blend in one 80 mg vial. Composition unverified, no component quantities stated, and one component's molecular identity open by 5.6-fold.",
    shortDescription: "Klow is a multi-component research blend supplied in a single 80 mg vial. The four-component composition commonly associated with this name is not verified for this product, and no component quantities are stated, so no molar calculation of any kind is possible. No component is approved in any jurisdiction, and TB-500 and thymosin beta-4 are prohibited in sport under WADA Prohibited List section S2. Supplied for laboratory research use only."
  },
  {
    slug: "kpv",
    name: "KPV",
    category: "Healing & Recovery Research Compounds",
    fromPrice: 18,
    variants: [
      {
        sku: "KPV-5MG",
        strength: "5mg",
        price: 18,
        image: "/products/kpv-5mg.webp"
      },
      {
        sku: "KPV-10MG",
        strength: "10mg",
        price: 21,
        image: "/products/kpv-10mg.webp"
      }
    ],
    identity: {
      matchedName: "Lys-Pro-Val",
      cid: 125672,
      formula: "C16H30N4O4",
      mw: "342.43",
      cas: null,
      blend: false,
      blendNote: null
    },
    seoTitle: "KPV | Lys-Pro-Val, Alpha-MSH C-Terminal Tripeptide | Heramino",
    seoDescription: "KPV is the tripeptide Lys-Pro-Val, PubChem CID 125672. Identity, a documented database name collision, and what colitis-model research does and does not show.",
    shortDescription: "KPV is the tripeptide lysyl-prolyl-valine, corresponding to the C-terminal three residues of alpha-melanocyte-stimulating hormone. PubChem records the sequence Lys-Pro-Val as CID 125672, formula C16H30N4O4, molecular weight 342.43. Supplied as a solid for laboratory research use only. Note that a database search on the bare abbreviation returns an unrelated compound, a collision described on this page."
  },
  {
    slug: "ll-37",
    name: "LL-37",
    category: "Healing & Recovery Research Compounds",
    fromPrice: 24,
    variants: [
      {
        sku: "LL37-5MG",
        strength: "5mg",
        price: 24,
        image: "/products/ll-37-5mg.webp"
      },
      {
        sku: "LL37-10MG",
        strength: "10mg",
        price: 29,
        image: "/products/ll-37-10mg.webp"
      }
    ],
    identity: {
      matchedName: "LL-37",
      cid: 16198951,
      formula: "C205H340N60O53",
      mw: "4493",
      cas: "154947-66-7",
      blend: false,
      blendNote: null
    },
    seoTitle: "LL-37 | Cathelicidin Antimicrobial Peptide | Heramino",
    seoDescription: "LL-37 is the human cathelicidin peptide, CAS 154947-66-7, MW 4493. A pore-forming membrane-active peptide with documented cytotoxicity, not a selective antibiotic.",
    shortDescription: "LL-37 is the mature antimicrobial peptide of human cathelicidin, derived from hCAP18. PubChem records it as CID 16198951, formula C205H340N60O53, molecular weight 4493, CAS 154947-66-7. It forms an amphipathic helix, oligomerises under physiological conditions, and has both antimicrobial and host-cell effects, including documented cytotoxicity. Supplied as a solid for laboratory research use only and not approved in any jurisdiction."
  },
  {
    slug: "melanotan-1",
    name: "Melanotan 1",
    category: "Cosmetic & Skin Research Compounds",
    fromPrice: 21,
    variants: [
      {
        sku: "MELANO1-10MG",
        strength: "10mg",
        price: 21,
        image: "/products/melanotan-1-10mg.webp"
      }
    ],
    identity: {
      matchedName: "afamelanotide",
      cid: 16197727,
      formula: "C78H111N21O19",
      mw: "1646.8",
      cas: "75921-69-6",
      blend: false,
      blendNote: null
    },
    seoTitle: "Melanotan-1 (Afamelanotide) | Approved as an Implant Only | Heramino",
    seoDescription: "The molecule is FDA-approved as afamelanotide (SCENESSE), but only as a 16 mg clinician-placed implant. CAS 75921-69-6, MW 1646.8. This research material is not that product.",
    shortDescription: "Melanotan-1 is afamelanotide, an alpha-MSH analogue that activates eumelanogenesis through melanocortin-1 receptors. PubChem records it as CID 16197727, formula C78H111N21O19, molecular weight 1646.8, CAS 75921-69-6. The molecule is FDA-approved as SCENESSE for erythropoietic protoporphyria, but only as a 16 mg controlled-release implant placed by a clinician, not as an injectable vial. This research material is not that product. Supplied for laboratory research use only."
  },
  {
    slug: "melanotan-2",
    name: "Melanotan II",
    category: "Cosmetic & Skin Research Compounds",
    fromPrice: 19,
    variants: [
      {
        sku: "MELANO2-10MG",
        strength: "10mg",
        price: 19,
        image: "/products/melanotan-2-10mg.webp"
      }
    ],
    identity: {
      matchedName: "melanotan II",
      cid: 92432,
      formula: "C50H69N15O9",
      mw: "1024.2",
      cas: "121062-08-6",
      blend: false,
      blendNote: null
    },
    seoTitle: "Melanotan-2 | Cyclic alpha-MSH Analogue, Safety Warnings | Heramino",
    seoDescription: "Melanotan-2 is a cyclic alpha-MSH analogue, CAS 121062-08-6, MW 1024.2. Near-isobaric with bremelanotide, and the subject of national health safety warnings.",
    shortDescription: "Melanotan-2 is a cyclic lactam analogue of alpha-melanocyte-stimulating hormone. PubChem records it as CID 92432, formula C50H69N15O9, molecular weight 1024.2, CAS 121062-08-6. It is within about 1 g/mol of bremelanotide, which low-resolution mass spectrometry cannot separate. No jurisdiction has approved it, and several national health bodies have put out safety warnings covering melanotan I and II. Supplied for laboratory research use only."
  },
  {
    slug: "mots-c",
    name: "MOTS-C",
    category: "GLP-1 & Metabolic Research Compounds",
    fromPrice: 19,
    variants: [
      {
        sku: "MOTSC-10MG",
        strength: "10mg",
        price: 19,
        image: "/products/mots-c-10mg.webp"
      },
      {
        sku: "MOTSC-20MG",
        strength: "20mg",
        price: 26,
        image: "/products/mots-c-20mg.webp"
      },
      {
        sku: "MOTSC-40MG",
        strength: "40mg",
        price: 36,
        image: "/products/mots-c-40mg.webp"
      }
    ],
    identity: {
      matchedName: "MOTS-c",
      cid: 146675088,
      formula: "C101H152N28O22S2",
      mw: "2174.6",
      cas: "1627580-64-6",
      blend: false,
      blendNote: null
    },
    seoTitle: "MOTS-c | Mitochondrial-Derived Peptide, 12S rRNA | Heramino",
    seoDescription: "MOTS-c is a 16-residue peptide encoded in mitochondrial 12S rRNA, CAS 1627580-64-6, MW 2174.6. Folate cycle interference, AMPK activation and nuclear translocation.",
    shortDescription: "MOTS-c is a sixteen-residue peptide encoded by a short open reading frame within mitochondrial 12S ribosomal RNA. PubChem records it as CID 146675088, formula C101H152N28O22S2, molecular weight 2174.6, CAS 1627580-64-6. It is associated with folate cycle interference, AMPK activation and translocation to the nucleus under metabolic stress. Supplied as a solid for laboratory research use only. It is investigational and not approved in any jurisdiction."
  },
  {
    slug: "nad",
    name: "NAD+",
    category: "GLP-1 & Metabolic Research Compounds",
    fromPrice: 22,
    variants: [
      {
        sku: "NAD-500MG",
        strength: "500mg",
        price: 22,
        image: "/products/nad-500mg.webp"
      },
      {
        sku: "NAD-1000MG",
        strength: "1000mg",
        price: 27,
        image: "/products/nad-1000mg.webp"
      }
    ],
    identity: {
      matchedName: "NAD",
      cid: 5892,
      formula: "C21H27N7O14P2",
      mw: "663.4",
      cas: "53-84-9",
      blend: false,
      blendNote: null
    },
    seoTitle: "NAD+ | Coenzyme, Salt Form Determines Every Calculation | Heramino",
    seoDescription: "NAD+ is the endogenous coenzyme, CAS 53-84-9, MW 663.4. Free acid versus disodium salt changes every molar calculation, and salvage-pathway data favours precursors.",
    shortDescription: "NAD+ is nicotinamide adenine dinucleotide, an endogenous coenzyme present in all living cells and a standard laboratory biochemical reagent. PubChem records it as CID 5892, formula C21H27N7O14P2, molecular weight 663.4, CAS 53-84-9. Whether a lot is the free acid or the disodium salt is unverified and materially changes every molar calculation. It is not approved as a drug in any jurisdiction. Supplied for laboratory research use only."
  },
  {
    slug: "oxytocin",
    name: "Oxytocin",
    category: "Sexual & Hormonal Research Compounds",
    fromPrice: 20,
    variants: [
      {
        sku: "OXYTOCIN-5MG",
        strength: "5mg",
        price: 20,
        image: "/products/oxytocin-5mg.webp"
      },
      {
        sku: "OXYTOC-10MG",
        strength: "10mg",
        price: 22,
        image: "/products/oxytocin-10mg.webp"
      }
    ],
    identity: {
      matchedName: "oxytocin",
      cid: 439302,
      formula: "C43H66N12O12S2",
      mw: "1007.2",
      cas: "50-56-6",
      blend: false,
      blendNote: null
    },
    seoTitle: "Oxytocin | Approved Injectable, No Approved Nasal Product | Heramino",
    seoDescription: "Oxytocin is a cyclic nonapeptide, CAS 50-56-6, MW 1007.2. Approved for obstetric use intravenously; no approved intranasal product exists despite the behavioural literature.",
    shortDescription: "Oxytocin is a cyclic nonapeptide closed by a disulfide bridge. PubChem records it as CID 439302, formula C43H66N12O12S2, molecular weight 1007.2, CAS 50-56-6. As a medicine the molecule is approved for obstetric use, administered intravenously or intramuscularly with clinical supervision. There is no approved intranasal oxytocin product in the United States, although the behavioural research literature overwhelmingly concerns intranasal administration. Supplied for laboratory research use only."
  },
  {
    slug: "pt-141",
    name: "PT-141",
    category: "Sexual & Hormonal Research Compounds",
    fromPrice: 19,
    variants: [
      {
        sku: "PT141-10MG",
        strength: "10mg",
        price: 19,
        image: "/products/pt-141-10mg.webp"
      }
    ],
    identity: {
      matchedName: "bremelanotide",
      cid: 9941379,
      formula: "C50H68N14O10",
      mw: "1025.2",
      cas: "189691-06-3",
      blend: false,
      blendNote: null
    },
    seoTitle: "PT-141 (Bremelanotide) | Approved as Vyleesi; This Is Not It | Heramino",
    seoDescription: "Bremelanotide is FDA-approved as Vyleesi, a 1.75 mg autoinjector for HSDD. CAS 189691-06-3, MW 1025.2, and nearly isobaric with Melanotan-II.",
    shortDescription: "PT-141 is bremelanotide, a cyclic melanocortin receptor agonist. PubChem records it as CID 9941379, formula C50H68N14O10, molecular weight 1025.2, CAS 189691-06-3. It is FDA-approved as Vyleesi for acquired, generalised hypoactive sexual desire disorder in premenopausal women, as a 1.75 mg subcutaneous autoinjector. Material sold as research-grade PT-141 is not that approved product. Supplied for laboratory research use only."
  },
  {
    slug: "selank",
    name: "Selank",
    category: "Cognitive & Nootropic Research Compounds",
    fromPrice: 17,
    variants: [
      {
        sku: "SELANK-5MG",
        strength: "5mg",
        price: 17,
        image: "/products/selank-5mg.webp"
      },
      {
        sku: "SELANK-10MG",
        strength: "10mg",
        price: 21,
        image: "/products/selank-10mg.webp"
      }
    ],
    identity: {
      matchedName: "selank",
      cid: 11765600,
      formula: "C33H57N11O9",
      mw: "751.9",
      cas: "129954-34-3",
      blend: false,
      blendNote: null
    },
    seoTitle: "Selank | Tuftsin-Derived Peptide, Registered in Russia | Heramino",
    seoDescription: "Selank is a heptapeptide, CAS 129954-34-3, MW 751.9. Registered and clinically used in Russia as an anxiolytic; not approved in the US or EU.",
    shortDescription: "Selank is a synthetic heptapeptide derived from the immune peptide tuftsin, with a C-terminal Pro-Gly-Pro tripeptide appended. PubChem records it as CID 11765600, formula C33H57N11O9, molecular weight 751.9, CAS 129954-34-3. It is registered and clinically used in Russia as an anxiolytic, and is not approved in the United States or the European Union. Supplied as a solid for laboratory research use only."
  },
  {
    slug: "semaglutide",
    name: "Semaglutide",
    category: "GLP-1 & Metabolic Research Compounds",
    fromPrice: 21,
    variants: [
      {
        sku: "SEMAGL-10MG",
        strength: "10mg",
        price: 21,
        image: "/products/semaglutide-10mg.webp"
      },
      {
        sku: "SEMAGL-20MG",
        strength: "20mg",
        price: 23,
        image: "/products/semaglutide-20mg.webp"
      },
      {
        sku: "SEMAGL-30MG",
        strength: "30mg",
        price: 26,
        image: "/products/semaglutide-30mg.webp"
      }
    ],
    identity: null,
    seoTitle: "Semaglutide | GLP-1 Agonist, Approved Medicines Exist | Heramino",
    seoDescription: "Semaglutide is a GLP-1 receptor agonist, CAS 910463-68-2, MW ~4114. Approved since 2017; this research material is not an approved product.",
    shortDescription: "Semaglutide is a long-acting GLP-1 receptor agonist. PubChem records it as CID 56843331, formula C187H291N45O59, molecular weight approximately 4114, CAS 910463-68-2. It was approved by the FDA in December 2017 for type 2 diabetes and in June 2021 for chronic weight management, with an oral formulation also approved. The material supplied here is research-grade and is not an approved product. Supplied for laboratory research use only."
  },
  {
    slug: "semax",
    name: "Semax",
    category: "Cognitive & Nootropic Research Compounds",
    fromPrice: 17,
    variants: [
      {
        sku: "SEMAX-5MG",
        strength: "5mg",
        price: 17,
        image: "/products/semax-5mg.webp"
      },
      {
        sku: "SEMAX-10MG",
        strength: "10mg",
        price: 20,
        image: "/products/semax-10mg.webp"
      }
    ],
    identity: {
      matchedName: "semax",
      cid: 9811102,
      formula: "C37H51N9O10S",
      mw: "813.9",
      cas: "80714-61-0",
      blend: false,
      blendNote: null
    },
    seoTitle: "Semax | Registered in Russia, Not in the US or EU | Heramino",
    seoDescription: "Semax is a heptapeptide, CAS 80714-61-0, MW 813.9. Registered and clinically used in Russia for ischaemic stroke; not approved in the US or EU.",
    shortDescription: "Semax is a synthetic heptapeptide combining a fragment of ACTH with a C-terminal Pro-Gly-Pro tripeptide. PubChem records it as CID 9811102, formula C37H51N9O10S, molecular weight 813.9, CAS 80714-61-0. It is registered and clinically used in Russia for ischaemic stroke, and is not approved in the United States or the European Union. Supplied as a solid for laboratory research use only."
  },
  {
    slug: "semax-selank-blend",
    name: "Semax/Selank",
    category: "Cognitive & Nootropic Research Compounds",
    fromPrice: 23,
    variants: [
      {
        sku: "SEMAXS-10MG10MG",
        strength: "10mg/10mg",
        price: 23,
        image: "/products/semax-selank-blend-10mg-10mg.webp"
      }
    ],
    identity: {
      matchedName: null,
      cid: null,
      formula: null,
      mw: null,
      cas: null,
      blend: true,
      blendNote: "MULTI-COMPONENT PRODUCT - no single molecular formula exists. Typical composition: semax + selank. Exact per-vial composition and ratios are supplier-specified and NOT VERIFIED. Describe each named component by its own verified identifiers; never state a combined formula or invent ratios."
    },
    seoTitle: "Semax + Selank Blend | Double Pro-Gly-Pro Load | Heramino",
    seoDescription: "A two-component blend of two Russian-registered peptides. Both carry the same C-terminal Pro-Gly-Pro, so a blend delivers roughly double that active moiety.",
    shortDescription: "This is a two-component blend pairing Semax and Selank in a single vial. Both components share the same C-terminal Pro-Gly-Pro tripeptide, which is pharmacologically active in its own right, so a blend delivers roughly double the Pro-Gly-Pro of either component alone. Per-component ratio is supplier-specified rather than measured. Both components are registered in Russia individually; the combination is not approved anywhere. Supplied for laboratory research use only."
  },
  {
    slug: "sermorelin",
    name: "Sermorelin",
    category: "Growth Hormone Secretagogue Research Compounds",
    fromPrice: 20,
    variants: [
      {
        sku: "SERMORELIN-5MG",
        strength: "5mg",
        price: 20,
        image: "/products/sermorelin-5mg.webp"
      },
      {
        sku: "SERMOR-10MG",
        strength: "10mg",
        price: 23,
        image: "/products/sermorelin-10mg.webp"
      }
    ],
    identity: {
      matchedName: "sermorelin",
      cid: 16132413,
      formula: "C149H246N44O42S",
      mw: "3357.9",
      cas: "86168-78-7",
      blend: false,
      blendNote: null
    },
    seoTitle: "Sermorelin | GRF (1-29), Approved Then Withdrawn | Heramino",
    seoDescription: "Sermorelin is GRF (1-29), CAS 86168-78-7, MW 3357.9. Geref NDAs were withdrawn in 2006 and 2008; no secretagogue is approved for GH deficiency.",
    shortDescription: "Sermorelin is GRF (1-29), the first twenty-nine residues of growth hormone releasing hormone. PubChem records it as CID 16132413, formula C149H246N44O42S, molecular weight 3357.9, CAS 86168-78-7. It was previously approved as Geref Diagnostic and Geref Pediatric, whose new drug applications were withdrawn in 2008 and 2006 respectively. It is not currently approved or marketed in the United States. Supplied for laboratory research use only."
  },
  {
    slug: "snap-8",
    name: "Snap8",
    category: "Cosmetic & Skin Research Compounds",
    fromPrice: 19,
    variants: [
      {
        sku: "SNAP8-10MG",
        strength: "10mg",
        price: 19,
        image: "/products/snap-8-10mg.webp"
      }
    ],
    identity: {
      matchedName: "SNAP-8",
      cid: 71587832,
      formula: "C42H72N16O15S",
      mw: "1073.2",
      cas: null,
      blend: false,
      blendNote: null
    },
    seoTitle: "SNAP-8 | Acetyl Octapeptide-3, Cosmetic Ingredient | Heramino",
    seoDescription: "SNAP-8 is acetyl octapeptide-3, MW 1073.2, no CAS obtained. No clinical trial identified, and FDA penetration data on a shorter analogue found none reaching the dermis.",
    shortDescription: "SNAP-8 is acetyl octapeptide-3, a cosmetic ingredient rather than a drug. PubChem records it, matched on the name SNAP-8, as CID 71587832, formula C42H72N16O15S, molecular weight 1073.2; no CAS number was obtained. A search of the PubMed-indexed literature produces no peer-reviewed clinical trial of SNAP-8. It is not approved as a drug in any jurisdiction. Supplied for laboratory research use only."
  },
  {
    slug: "ss-31",
    name: "SS-31",
    category: "Longevity & Anti-Aging Research Compounds",
    fromPrice: 23,
    variants: [
      {
        sku: "SS31-10MG",
        strength: "10mg",
        price: 23,
        image: "/products/ss-31-10mg.webp"
      },
      {
        sku: "SS31-50MG",
        strength: "50mg",
        price: 41,
        image: "/products/ss-31-50mg.webp"
      }
    ],
    identity: {
      matchedName: "elamipretide",
      cid: 11764719,
      formula: "C32H49N9O5",
      mw: "639.8",
      cas: "736992-21-5",
      blend: false,
      blendNote: null
    },
    seoTitle: "SS-31 (Elamipretide) | Cardiolipin-Binding Peptide | Heramino",
    seoDescription: "SS-31 is elamipretide, CAS 736992-21-5, MW 639.8. It binds cardiolipin with high affinity and protects cristae membranes. Studied in trials but not approved.",
    shortDescription: "SS-31 is elamipretide, a small synthetic peptide that binds cardiolipin, the signature phospholipid of the inner mitochondrial membrane. PubChem records it as CID 11764719, formula C32H49N9O5, molecular weight 639.8, CAS 736992-21-5. It has been studied in clinical trials but is not an approved medicine. Supplied as a solid for laboratory research use only."
  },
  {
    slug: "tb-500",
    name: "TB-500",
    category: "Healing & Recovery Research Compounds",
    fromPrice: 21,
    variants: [
      {
        sku: "TB500-5MG",
        strength: "5mg",
        price: 21,
        image: "/products/tb-500-5mg.webp"
      },
      {
        sku: "TB500-10MG",
        strength: "10mg",
        price: 27,
        image: "/products/tb-500-10mg.webp"
      }
    ],
    identity: {
      matchedName: "thymosin beta-4 (FULL PROTEIN)",
      cid: 45382195,
      formula: "C212H350N56O78S",
      mw: "4963",
      cas: null,
      blend: false,
      blendNote: null
    },
    seoTitle: "TB-500 | Which Entity? Fragment or Full Thymosin Beta-4 | Heramino",
    seoDescription: "TB-500 may denote the Ac-LKKTETQ fragment near 889 Da or full-length thymosin beta-4 near 4963 Da. A 5.6-fold difference, and WADA prohibition under S2.",
    shortDescription: "TB-500 is a name used for two materially different substances: the acetylated heptapeptide Ac-LKKTETQ, around 889 Da, and full-length thymosin beta-4, which PubChem records as CID 45382195, formula C212H350N56O78S, molecular weight approximately 4963. Which entity is supplied is not verified here and is the primary blocking issue for this product. Supplied as a solid for laboratory research use only. TB-500 and thymosin beta-4 are prohibited in sport under WADA Prohibited List section S2."
  },
  {
    slug: "tesamorelin",
    name: "Tesamorelin",
    category: "Growth Hormone Secretagogue Research Compounds",
    fromPrice: 26,
    variants: [
      {
        sku: "TESAMO-10MG",
        strength: "10mg",
        price: 26,
        image: "/products/tesamorelin-10mg.webp"
      },
      {
        sku: "TESAMO-20MG",
        strength: "20mg",
        price: 38,
        image: "/products/tesamorelin-20mg.webp"
      }
    ],
    identity: {
      matchedName: "tesamorelin",
      cid: 16137828,
      formula: "C221H366N72O67S",
      mw: "5136",
      cas: "218949-48-5",
      blend: false,
      blendNote: null
    },
    seoTitle: "Tesamorelin | Approved GRF Analogue (Egrifta) | Heramino",
    seoDescription: "Tesamorelin is an approved GRF analogue, CAS 218949-48-5, MW 5136, FDA-approved November 2010 for HIV-associated lipodystrophy. This research material is not that product.",
    shortDescription: "Tesamorelin is a growth hormone releasing factor analogue and the only compound in its family holding a current approval. PubChem records it as CID 16137828, formula C221H366N72O67S, molecular weight 5136, CAS 218949-48-5. The FDA approved it in November 2010 for HIV-associated lipodystrophy, marketed as Egrifta. The material supplied here is research-grade and is not that approved product. Supplied for laboratory research use only."
  },
  {
    slug: "tesamorelin-ipamorelin-blend",
    name: "Tesa/IPA",
    category: "Growth Hormone Secretagogue Research Compounds",
    fromPrice: 30,
    variants: [
      {
        sku: "TESAMORELINIPAMORELINBLEND-5MG5MG",
        strength: "5mg/5mg",
        price: 30,
        image: "/products/tesamorelin-ipamorelin-blend-5mg-5mg.webp"
      }
    ],
    identity: {
      matchedName: null,
      cid: null,
      formula: null,
      mw: null,
      cas: null,
      blend: true,
      blendNote: "MULTI-COMPONENT PRODUCT - no single molecular formula exists. Typical composition: tesamorelin + ipamorelin. Exact per-vial composition and ratios are supplier-specified and NOT VERIFIED. Describe each named component by its own verified identifiers; never state a combined formula or invent ratios."
    },
    seoTitle: "Tesamorelin + Ipamorelin Blend | Mixed Regulatory Status | Heramino",
    seoDescription: "A blend of an approved drug and an unapproved compound. Per-component ratio is not verified, and the combination has never been approved or evaluated.",
    shortDescription: "This is a two-component blend pairing tesamorelin with ipamorelin in a single vial. Tesamorelin is an approved human drug, FDA-approved in November 2010 for HIV-associated lipodystrophy; ipamorelin is not approved anywhere. The combination has never been approved or evaluated. Per-component ratio is not verified and is not inferred. Supplied for laboratory research use only."
  },
  {
    slug: "thymosin-alpha-1",
    name: "Thymosin Alpha-1",
    category: "Healing & Recovery Research Compounds",
    fromPrice: 29,
    variants: [
      {
        sku: "THYMOSINALPHA1-10MG",
        strength: "10mg",
        price: 29,
        image: "/products/thymosin-alpha-1-10mg.webp"
      }
    ],
    identity: {
      matchedName: "thymalfasin",
      cid: 16130571,
      formula: "C129H215N33O55",
      mw: "3108.3",
      cas: "62304-98-7",
      blend: false,
      blendNote: null
    },
    seoTitle: "Thymosin Alpha-1 | FDA Committee Voted 4-17 Against | Heramino",
    seoDescription: "Thymosin alpha-1 is thymalfasin, CAS 62304-98-7, MW 3108.3. An FDA advisory committee voted 4 yes / 17 no against 503A Bulks List inclusion, citing effectiveness data.",
    shortDescription: "Thymosin alpha-1, also called thymalfasin, is a 28-residue peptide hormone of thymic origin. PubChem records it as CID 16130571, formula C129H215N33O55, molecular weight 3108.3, CAS 62304-98-7. It is not FDA-approved. In December 2024 the FDA proposed it not be added to the section 503A Bulks List, and its advisory committee voted 4 yes to 17 no against inclusion. It is reported to be approved in a number of other countries for chronic hepatitis B. Supplied for laboratory research use only."
  },
  {
    slug: "vip",
    name: "VIP",
    category: "Healing & Recovery Research Compounds",
    fromPrice: 24,
    variants: [
      {
        sku: "VIP-5MG",
        strength: "5mg",
        price: 24,
        image: "/products/vip-5mg.webp"
      },
      {
        sku: "VIP-10MG",
        strength: "10mg",
        price: 27,
        image: "/products/vip-10mg.webp"
      }
    ],
    identity: {
      matchedName: "aviptadil",
      cid: 16132300,
      formula: "C147H237N43O43S",
      mw: "3326.8",
      cas: "40077-57-4",
      blend: false,
      blendNote: null
    },
    seoTitle: "VIP (Aviptadil) | Definitive Trial Stopped for Futility | Heramino",
    seoDescription: "Aviptadil is vasoactive intestinal peptide, CAS 40077-57-4, MW 3326.8. The NIH-funded TESICO trial was stopped for futility; Fast Track is not approval.",
    shortDescription: "VIP is vasoactive intestinal peptide, supplied as aviptadil. PubChem records it as CID 16132300, formula C147H237N43O43S, molecular weight 3326.8, CAS 40077-57-4. It received FDA Fast Track designation in 2020 for COVID-19 respiratory distress, which is a review-speed designation and not an approval, and no approval followed. The definitive NIH-funded randomised trial was stopped for futility. Supplied as a solid for laboratory research use only."
  }
];

/** Category order for the shop filter rail. Derived from the products actually present. */
export const HERAMINO_CATEGORIES: string[] = Array.from(
  new Set(HERAMINO_PRODUCTS.map((p) => p.category))
).sort();

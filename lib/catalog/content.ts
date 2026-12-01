import type { HeraminoContent } from "./types";

/**
 * Long-form product page content, keyed by slug.
 *
 * Separated from ./catalog.ts so listing surfaces never bundle page-body text.
 *
 * Source: content-generation/*.json, rebranded to Heramino. Each record is product-specific —
 * there is no shared template sentence. Approved Heramino purity, COA, HPLC and independent
 * verification wording is preserved as written; no testing claim was added, weakened or invented.
 *
 * `unverified` carries the source material's own unresolved scientific questions — salt form,
 * counter-ion identity, peptide content versus fill mass and similar. These are surfaced rather
 * than deleted: removing them would make a page look more certain than the data supports.
 */
export interface HeraminoProductContent extends HeraminoContent {
  keywords: {
    primary: string | null;
    secondary: string[];
    longTail: string[];
    intent: string | null;
  };
  unverified: string[];
}

export const HERAMINO_CONTENT: Record<string, HeraminoProductContent> = {
  "5-amino-1mq": {
    "shortDescription": "5-Amino-1MQ is a small molecule, not a peptide. PubChem records 5-amino-1-methylquinolinium as CID 950107, formula C10H11N2+, molecular weight 159.21, CAS 685079-15-6. The trailing plus sign is significant: the catalogued record is a cation, and the counter-anion of any supplied material is not stated. It is studied as an inhibitor of nicotinamide N-methyltransferase. Supplied for laboratory research use only. No clinical trial of the compound in humans could be found.",
    "productDetailsTitle": "A Cation Without a Stated Counter-Anion, and Why That Blocks the Arithmetic",
    "productDetailsDescription": "5-Amino-1MQ sits apart from most of this catalogue because it is not a peptide at all. It is a quinolinium small molecule: PubChem records 5-amino-1-methylquinolinium as CID 950107, formula C10H11N2+, molecular weight 159.21, CAS 685079-15-6.\n\nThe trailing plus sign on that formula is the most important detail on this page. The catalogued species is a cation, a permanently charged quaternary nitrogen centre, and a cation cannot be isolated on its own. Whatever is in a vial is a salt: the cation paired with some anion, which might be iodide, chloride, bromide or something else. The identity of that anion is not stated for this product, and it determines what fraction of the labelled mass is the active species.\n\nThe arithmetic makes the point. The cation itself is 159.21. An iodide pairs it with roughly 127 additional mass units, which would mean a little over half of a weighed sample is the species of interest. A chloride adds about 35, and the fraction rises above eighty per cent. Those two cases differ by a factor approaching 1.8 in molar content from the same mass on the same balance. Without the anion identity, a 150 mg figure cannot be converted into a molar quantity at all, and this is recorded as the primary blocking gap for this product rather than a footnote.\n\nThe gap also reaches the literature. Of the three indexed preclinical papers on this compound, two state no salt form and the third used the iodide specifically. Whether a published finding transfers to material of a different or unstated salt form is therefore an open question, not an assumption to make quietly.\n\nThis product ships as a solid sealed into a glass vial, at a nominal fill of 150 mg. That is a fill mass. Quaternary salts are commonly hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "NNMT as a Target: Three Preclinical Papers and No Human Data",
    "researchFocusDescription": "Interest in this compound follows from interest in its target. Nicotinamide N-methyltransferase, NNMT, methylates nicotinamide using S-adenosylmethionine, placing it at the intersection of NAD metabolism and methyl-group handling. A review in RSC Chemical Biology (PMID 34704059) puts the case for the target carefully, describing the role of NNMT in healthy and disease states as slowly being elucidated and giving an indication that it may be an interesting therapeutic target in cancer, diabetes and obesity. That is a statement about promise, not about a validated mechanism.\n\nThe same review notes that most NNMT inhibitors described to date are structurally related to one or both of the enzyme's substrates, which is where 5-Amino-1MQ sits. It also reports macrocyclic peptide inhibitors with IC50 values as low as 229 nM that are non-competitive with either SAM or nicotinamide, pointing to possible allosteric inhibition. Those are different chemical tools; the figure belongs to them and not to this compound.\n\nThat NNMT inhibition is a usable pharmacological handle has independent support. Work in Molecular Cancer Therapeutics (PMID 36622754) identified NNMT as an FTO target linked to platinum response in ovarian cancer, and found that either an NNMT inhibitor or NNMT knockdown restored platinum sensitivity in FTO-overexpressing cells. The convergence of a chemical and a genetic approach is the kind of evidence that makes a target credible.\n\nOn the compound itself, a direct PubMed search returns three indexed records, all preclinical. A 2022 study in Scientific Reports (PMID 35013352) examined the cecal microbiome of diet-induced obese mice, with adiposity and weight loss on 5-amino-1-methylquinolinium plus a low-fat diet stated as background in the abstract. A 2024 study in the Journal for ImmunoTherapy of Cancer (PMID 39067875) reported that the iodide salt reduced tumour growth and enhanced the apoptotic effect of anti-PD-L1 in mouse urothelial bladder cancer models. A 2021 in vitro study in the Journal of Obstetrics and Gynaecology (PMID 33645410) found inhibition of HeLa proliferation with reduced phospho-Akt and SIRT1. These were assessed from PubMed records and abstracts; full texts were not read.\n\nNo clinical trial of the compound in humans could be found. The body-composition claims that circulate about it rest on rodent work, and the one indexed obesity-adjacent paper is a microbiome study in which the weight observation is framed as background.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSix properties are unverified. The counter-anion identity, which is the primary blocking gap and determines what fraction of the labelled mass is the active cation. The molar content of the 150 mg presentation, which cannot be calculated without that anion. Any human clinical trial outcome, none having been identified. Whether the three published preclinical findings apply to material of this salt form, given that two of those papers state no salt form and the third used the iodide. The purity and organic-impurity profile. And product-specific stability, for which no study has been performed.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Methods named here are ones a researcher might apply rather than ones applied to this lot: mass spectrometry to confirm the cation, reverse-phase HPLC for an organic purity profile, and ion chromatography or elemental analysis to establish the anion.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\n5-Amino-1MQ is not approved as a medicine in any jurisdiction, for any indication. No human clinical trial of it was identified, which means there is no human safety dataset: no established tolerability, no characterised adverse-effect profile and no dose-ranging information of any kind. The published work is in rodents and in cell culture.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published research; it is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid chemical powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is 5-Amino-1MQ?",
        "answer": "A quinolinium small molecule rather than a peptide, studied as an inhibitor of nicotinamide N-methyltransferase. PubChem records 5-amino-1-methylquinolinium as CID 950107, formula C10H11N2+, molecular weight 159.21, CAS 685079-15-6. It is not approved as a medicine in any jurisdiction."
      },
      {
        "question": "Why does the formula end in a plus sign?",
        "answer": "Because the catalogued species is a cation, with a permanently charged quaternary nitrogen. A cation cannot exist in isolation, so any material in a vial is a salt of it paired with some anion. The identity of that anion is not stated for this product, and it is the single most consequential gap on this page."
      },
      {
        "question": "How much does the counter-anion change the calculation?",
        "answer": "Substantially. The cation is 159.21. An iodide adds roughly 127 mass units, so a little over half of a weighed sample would be the active species; a chloride adds about 35 and the fraction exceeds eighty per cent. The same mass can therefore differ in molar content by close to a factor of 1.8 depending on the anion."
      },
      {
        "question": "Is there any human trial evidence?",
        "answer": "No clinical trial of the compound in humans could be found. That means no human safety data, no tolerability information and no dose-ranging data exist for it in the indexed literature. The three published studies are in mice and in cell culture, and the body-composition claims circulating about this compound rest on that rodent work."
      },
      {
        "question": "What do the three published studies actually report?",
        "answer": "A 2022 Scientific Reports paper (PMID 35013352) studied the cecal microbiome of diet-induced obese mice, with the weight and adiposity observation stated as background. A 2024 paper (PMID 39067875) reported the iodide salt reducing tumour growth and enhancing anti-PD-L1 apoptotic effect in mouse bladder cancer models. A 2021 in vitro study (PMID 33645410) found inhibition of HeLa proliferation with reduced phospho-Akt and SIRT1."
      },
      {
        "question": "Does the published work apply to this material?",
        "answer": "That cannot be assumed. Two of the three indexed papers state no salt form, and the third used the iodide specifically. Since this product's salt form is not stated, whether a published result transfers to it is an open question. It is recorded among the unverified properties rather than treated as settled."
      },
      {
        "question": "What is NNMT and why is it a target of interest?",
        "answer": "Nicotinamide N-methyltransferase methylates nicotinamide using S-adenosylmethionine, placing it between NAD metabolism and methyl-group handling. A review in RSC Chemical Biology (PMID 34704059) describes it as a potentially interesting therapeutic target in cancer, diabetes and obesity while noting that its role is still being elucidated."
      },
      {
        "question": "Is NNMT inhibition established as a real pharmacological effect?",
        "answer": "There is reasonable support for the target, if not for this specific compound. Work in Molecular Cancer Therapeutics (PMID 36622754) found that either an NNMT inhibitor or NNMT knockdown restored platinum sensitivity in FTO-overexpressing ovarian cancer cells. Agreement between a chemical and a genetic approach is the kind of convergence that makes a target credible."
      },
      {
        "question": "Is the 229 nM IC50 figure a figure for this compound?",
        "answer": "No. That value belongs to macrocyclic peptide inhibitors reported in the RSC Chemical Biology review, which were non-competitive with both SAM and nicotinamide and may act allosterically. They are a different class of chemical tool. No potency figure for 5-Amino-1MQ is stated on this page."
      },
      {
        "question": "How should identity and content be established in the laboratory?",
        "answer": "Mass spectrometry confirms the cation at 159.21. Reverse-phase HPLC gives an organic purity profile. For the question that actually blocks the arithmetic, the anion, ion chromatography or elemental analysis is the direct route. None of these has been applied to this lot by Heramino."
      }
    ],
    "keywords": {
      "primary": "5-Amino-1MQ",
      "secondary": [
        "5-amino-1-methylquinolinium",
        "NNMT inhibitor",
        "5-Amino-1MQ molecular weight",
        "5-Amino-1MQ CAS 685079-15-6",
        "nicotinamide N-methyltransferase",
        "5-Amino-1MQ salt form"
      ],
      "longTail": [
        "what is 5-Amino-1MQ",
        "are there any 5-Amino-1MQ studies",
        "5-Amino-1MQ molecular formula C10H11N2+",
        "is 5-Amino-1MQ a cation or salt",
        "5-Amino-1MQ iodide molecular weight",
        "does 5-Amino-1MQ work",
        "what does NNMT do",
        "5-Amino-1MQ human trials",
        "5-Amino-1MQ 150mg",
        "5-Amino-1MQ certificate of analysis"
      ],
      "intent": "Informational with a verification component. The searcher wants to know what 5-Amino-1MQ is, whether any evidence exists for it, and what NNMT inhibition means."
    },
    "unverified": [
      "COUNTER-ANION IDENTITY - the verified record is a cation; the supplied salt form is not stated. This determines what fraction of the 150 mg is active species and is the primary blocking issue.",
      "Molar content of the 150 mg presentation - cannot be calculated without the counter-anion",
      "Any human clinical trial outcome - none identified",
      "Whether the three published preclinical findings apply to the material supplied here - two of the three indexed papers state no salt form and the third used the iodide; this product's salt form is not stated",
      "Purity and organic-impurity profile - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Product-specific stability - no study supplied, none claimed"
    ]
  },
  "ahk-cu": {
    "shortDescription": "AHK-Cu is a copper-binding tripeptide recorded by PubChem as CID 168431292, formula C15H24ClCuN6O4-, molecular weight 451.39, CAS 682809-81-0. It is structurally analogous to GHK-Cu, differing in the first residue. Supplied as a solid for laboratory research use only. The AHK-specific literature is thin, and claims encountered for this compound are frequently extrapolated from work on GHK rather than demonstrated for AHK itself.",
    "productDetailsTitle": "One Residue Different From GHK, and Why That Is Not a Small Thing",
    "productDetailsDescription": "AHK-Cu is the copper complex of the tripeptide alanyl-histidyl-lysine. PubChem records it as CID 168431292, formula C15H24ClCuN6O4-, molecular weight 451.39, CAS 682809-81-0. The formula includes chlorine, indicating that the catalogued species is a chloride-containing salt form rather than a bare complex cation, which is worth noting before any molar calculation.\n\nThe obvious comparison is GHK-Cu, and the relationship is close: both are histidine-containing tripeptides that coordinate copper(II), and both appear in cosmetic ingredient listings. The difference is the N-terminal residue, alanine in place of glycine. Alanine carries a methyl side chain where glycine carries a hydrogen. That is a small structural change by atom count and a real one by chemistry, because the N-terminal amine participates directly in copper coordination and its local environment is altered by what sits beside it.\n\nWhat the substitution does to binding affinity, geometry and biological behaviour is not something this page can state from the sources available for it. That is the central caution for this product. Much of the material circulating about AHK-Cu reasons by analogy: GHK-Cu has an extensive literature, AHK-Cu is structurally similar, therefore AHK-Cu is assumed to do comparable things. Structural similarity is a reason to form a hypothesis, not evidence that the hypothesis holds. A one-residue change is routinely enough to alter potency or selectivity substantially, and nothing here establishes that it does not.\n\nAs with any copper tripeptide, whether a given lot is the formed complex or the uncomplexed peptide is a material question. Heramino does not verify copper loading or stoichiometry for this material, and no elemental analysis accompanies it. Where copper content matters to an experiment, measure it.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 50 mg and 100 mg quantities. That is a fill mass, not a statement of peptide content; salt form and residual water both contribute and neither is characterised here. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "Borrowed Evidence: What Is Actually Published on AHK Rather Than GHK",
    "researchFocusDescription": "The honest summary of the AHK-Cu research position is that it is thin, and that readers are routinely offered GHK evidence in its place.\n\nThe references compiled for this product are dominated by GHK work. A 2015 review in BioMed Research International (PMID 26236730) describes GHK as a modulator of multiple cellular pathways in skin regeneration; its authors are affiliated with a company selling GHK products, a disclosed but material conflict. Work in Aging Pathobiology and Therapeutics (PMID 35083444) reports serum GHK falling from around 200 ng/ml at age twenty to roughly 80 ng/ml by sixty, an observational association rather than a demonstrated mechanism. A rat dermal wound study (PMID 15803494) found that biotinylated GHK in a collagen matrix was associated with an approximately ninefold rise in copper at the wound site, which supports a copper-delivery reading of GHK's behaviour in that model.\n\nNone of those three studies is about AHK. They are included here because they are the evidence most often cited in connection with AHK-Cu, and a reader deserves to see plainly that the citation trail leads to a different molecule. Where a claim about AHK-Cu rests on a GHK reference, it is an extrapolation.\n\nThat does not mean AHK-Cu is inert or uninteresting. It means the compound is under-characterised relative to the confidence with which it is often described, and that a researcher choosing between the two should not assume the evidence transfers. If anything, the gap is an argument for working on AHK directly: a well-controlled comparison of the two tripeptides under identical conditions would address a question the published record currently leaves open.\n\nTwo design points follow. First, any comparison between AHK-Cu and GHK-Cu needs both compounds run in the same experiment, since cross-study comparison cannot separate compound differences from protocol differences. Second, the copper confound that affects GHK applies here too: an observed effect may belong to the peptide, to the copper, or to the complex, and copper-only and peptide-only controls are the way to tell.\n\nHeramino has not conducted research on this compound. The studies cited were performed by independent groups and none used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made.\n\nFive properties are unverified for this product. Copper loading and stoichiometry are not established. Salt form and counter-ion content are not established, which matters particularly here because the catalogued formula is itself a chloride-containing species and any molar calculation depends on knowing what is actually in the vial. Peptide content against fill mass is not established. No product-specific stability study has been performed. And the AHK-specific evidence base is itself limited, which is a documentation gap of a different kind but a real one.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Methods named here are ones a researcher might apply rather than ones applied to this lot: mass spectrometry to confirm the species present, reverse-phase HPLC for a purity profile, and ICP-MS or atomic absorption to quantify copper.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nAHK-Cu is not an approved medicine in any jurisdiction. It appears in cosmetic ingredient listings, and in many jurisdictions may lawfully be used in finished cosmetic products placed on the market by a manufacturer who has assumed the applicable safety and labelling obligations. That position attaches to those finished products, not to this material, which is a research chemical: not formulated, not assessed for topical safety, and not offered for use on a person.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid chemical powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream, with attention to local requirements for metal-bearing waste.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is AHK-Cu?",
        "answer": "It is the copper complex of the tripeptide alanyl-histidyl-lysine. PubChem records it as CID 168431292, formula C15H24ClCuN6O4-, molecular weight 451.39, CAS 682809-81-0. The catalogued formula contains chlorine, which indicates a chloride-containing salt form rather than a bare complex ion."
      },
      {
        "question": "How does it differ from GHK-Cu?",
        "answer": "The N-terminal residue. AHK begins with alanine, GHK with glycine; the histidine and lysine positions are shared. Alanine adds a methyl side chain next to the amine that participates in copper coordination. The molecules are also catalogued separately, with different formulas, masses and CAS numbers, so they are distinct substances rather than variants of one."
      },
      {
        "question": "Does the GHK research apply to AHK-Cu?",
        "answer": "Not directly, and this is the most important caveat on this page. The references most often cited for AHK-Cu are GHK studies. Structural similarity justifies forming a hypothesis about AHK; it does not demonstrate that the hypothesis holds. A single-residue substitution is frequently enough to change potency or selectivity, and nothing available here rules that out."
      },
      {
        "question": "Is there AHK-specific published research?",
        "answer": "The AHK-specific literature is markedly thinner than the GHK literature, and that limitation is recorded against this product rather than glossed over. Where you encounter a confident mechanistic claim about AHK-Cu, check whether the citation supporting it is an AHK study or a GHK study. In our experience of the citation trail, it is usually the latter."
      },
      {
        "question": "Why does the formula include chlorine?",
        "answer": "Because the species catalogued under CID 168431292 is a chloride-containing form rather than an isolated complex cation. For routine identity purposes it makes little difference, but for molar calculations it does: the mass you weigh includes the counter-ion, and the counter-ion content of any particular lot is not verified here."
      },
      {
        "question": "Is the copper content of this lot verified?",
        "answer": "No. Whether the material is the formed Cu(II) complex or the uncomplexed tripeptide is not established for this product, and the two are materially different substances. Where copper content is relevant to your work, ICP-MS, atomic absorption or elemental analysis will determine it directly."
      },
      {
        "question": "Is AHK-Cu approved for any use?",
        "answer": "It is not an approved medicine in any jurisdiction. It appears in cosmetic ingredient listings, and finished cosmetic products containing it may be marketed lawfully in many jurisdictions by a manufacturer who has taken on the relevant safety and labelling obligations. That regulatory position belongs to those finished products and not to research material supplied in a vial."
      },
      {
        "question": "How would I compare AHK-Cu against GHK-Cu properly?",
        "answer": "Run both in the same experiment under identical conditions, with copper-only and peptide-only controls alongside. Comparing results drawn from separate published studies cannot distinguish a genuine compound difference from a difference in cell line, concentration, vehicle or readout, and that is the error most comparative claims about these two peptides rest on."
      },
      {
        "question": "What does the stated milligram figure refer to?",
        "answer": "The mass of material in the vial. It is not a statement of peptide content and not a statement of copper content. Salt form and residual water both contribute to that mass, and neither is characterised for this product, so a molar quantity should be derived from analysis of the lot rather than from the label."
      },
      {
        "question": "What should I check before relying on a supplier purity figure?",
        "answer": "That a certificate exists for the specific lot rather than the product line, that the analytical method and integration basis are stated, and that identity was confirmed by mass spectrometry rather than inferred from retention time. For a copper peptide, also check whether metal content was quantified at all, since an organic purity figure says nothing about stoichiometry."
      }
    ],
    "keywords": {
      "primary": "AHK-Cu",
      "secondary": [
        "AHK copper peptide",
        "alanyl-histidyl-lysine copper",
        "AHK-Cu molecular weight",
        "copper tripeptide",
        "AHK-Cu CAS"
      ],
      "longTail": [
        "what is AHK-Cu",
        "AHK-Cu vs GHK-Cu difference",
        "is AHK-Cu researched",
        "AHK-Cu molecular formula",
        "AHK-Cu CAS 682809-81-0",
        "does AHK-Cu work like GHK",
        "copper tripeptide comparison",
        "AHK-Cu certificate of analysis",
        "AHK-Cu copper content",
        "alanine vs glycine tripeptide copper"
      ],
      "intent": "Informational. The searcher wants to know what AHK-Cu is, how it differs from GHK-Cu, and whether GHK evidence applies."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Copper loading / stoichiometry of the supplied material - NOT VERIFIED",
      "AHK-specific research literature is markedly thinner than for GHK. Most mechanistic claims encountered for AHK-Cu are extrapolated from GHK work rather than demonstrated for AHK."
    ]
  },
  aod9604: {
    "shortDescription": "AOD9604 is a modified fragment corresponding to residues 176 to 191 of human growth hormone. PubChem records it as CID 71300630, formula C78H123N23O23S2, molecular weight 1815.1, CAS 221231-10-3. Development for obesity progressed into the clinic and then stopped. Searching the PubMed-indexed peer-reviewed literature produces no completed efficacy result for the compound. Supplied as a solid for laboratory research use only.",
    "productDetailsTitle": "A Sixteen-Residue Fragment, a Modification, and Two Sulfur Atoms",
    "productDetailsDescription": "AOD9604 is a short peptide derived from a much larger protein. It corresponds to residues 176 to 191 of human growth hormone, a sixteen-residue stretch from the C-terminal region of a 191-residue hormone. PubChem records it as CID 71300630, formula C78H123N23O23S2, molecular weight 1815.1, CAS 221231-10-3.\n\nThe designation AOD9604 does not mean the plain hGH 176-191 fragment. It denotes a modified version of that fragment, and the two are distinguishable by mass: they differ by roughly 44 mass units. That is a small difference against a molecular weight above 1800, around two and a half per cent, but it is well within the resolution of ordinary mass spectrometry and it is the only reliable way to tell which of the two is in a vial. The specific nature of the modification for any given lot is not verified for this product, and a label stating one name does not by itself establish which species is present. For work where the distinction matters, it should be determined analytically rather than inferred from the name on the vial.\n\nThe formula carries two sulfur atoms, from a pair of cysteine residues, which in the intact peptide form a disulfide bridge. That bridge creates a specific vulnerability. Reduction of a disulfide adds two hydrogens, shifting the mass by only two units out of more than 1800. A mass measurement that is not resolved and calibrated carefully enough can miss a reduced species entirely, and a reduced peptide has a different three-dimensional arrangement from the oxidised one. Disulfide bridge integrity is recorded as unverified for this product, and where conformation matters it is worth confirming directly.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 5 mg and 10 mg quantities. That is a fill mass rather than a statement of peptide content; salt form and residual water both contribute and neither is characterised here. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "A Compound That Entered Clinical Development and Left No Published Result",
    "researchFocusDescription": "The research position on AOD9604 is unusual, and the unusual part is an absence rather than a finding.\n\nThis compound was a genuine clinical development candidate for obesity. Two independent reviews from the period confirm it. A 2006 review in Current Opinion in Investigational Drugs (PMID 16625817) surveyed obesity drugs then in clinical development and listed a human growth hormone fragment, AOD-9604, as a compound that increases adipose tissue breakdown. A 2007 Polish-language review in Postepy Higieny i Medycyny Doswiadczalnej (PMID 17971763) likewise listed the hGH fragment among new antiobesity drugs then under clinical development. Neither review has an indexed DOI.\n\nThe 2006 review contains a detail worth dwelling on. Of the compounds it surveyed, it states that only rimonabant had progressed as far as completing phase III trials. AOD9604 was not among those that had. And the compound was subsequently discontinued.\n\nWhat is missing is any completed efficacy trial result. No such publication for AOD9604 appears in the PubMed-indexed peer-reviewed literature. That absence is recorded explicitly among the unverified properties for this product rather than left for a reader to notice. It matters because a compound that enters clinical development, leaves no published outcome and is then discontinued is a specific pattern. It is consistent with trials that did not meet their endpoints, with a programme halted for commercial or strategic reasons, with results that exist but were never published, or with some combination. The published record does not distinguish between those possibilities, and this page does not guess.\n\nWhat can be stated from the sources available is narrow: AOD9604 is a modified hGH 176-191 fragment, it was described in contemporaneous reviews as a fat-metabolism-directed candidate under clinical investigation for obesity, it did not reach completed phase III at the time of those reviews, and it was discontinued. Claims about fat loss in humans are not supported by any trial result in the indexed literature, and a reader encountering such a claim should ask which publication it cites.\n\nHeramino has not conducted research on this compound, and neither cited review involved material supplied by Heramino.",
    "qualityPurityTitle": "What Is and Is Not Documented for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSeven properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. The outcome of any completed AOD9604 efficacy trial, no such publication having been found. The specific nature of the modification distinguishing this compound from the plain hGH 176-191 fragment for any given lot, the two differing by about 44 mass units and requiring analytical separation. And disulfide bridge integrity, the reduced form being mass-shifted by only two units.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry of sufficient resolution confirms both which fragment is present and whether the disulfide is intact; reverse-phase HPLC gives a purity profile. Both are methods a researcher might apply rather than methods applied to this lot.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nAOD9604 is not approved as a medicine in any jurisdiction, for any indication. It reached clinical development for obesity and was discontinued, and no completed efficacy trial result for it appears in the indexed peer-reviewed literature. A compound that has been through clinical development without an approval is not a compound with a favourable evidence base; it is one whose development stopped.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published literature; it is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is AOD9604?",
        "answer": "A modified peptide fragment corresponding to residues 176 to 191 of human growth hormone, a sixteen-residue stretch from the C-terminal region of the 191-residue hormone. PubChem records it as CID 71300630, formula C78H123N23O23S2, molecular weight 1815.1, CAS 221231-10-3."
      },
      {
        "question": "Is AOD9604 the same as hGH 176-191?",
        "answer": "No. AOD9604 is a modified version of that fragment, and the two differ by roughly 44 mass units. Against a molecular weight above 1800 that is about two and a half per cent, comfortably resolvable by mass spectrometry. The modification for any given lot is not verified here, so the distinction should be established analytically rather than from the label."
      },
      {
        "question": "What happened to its clinical development?",
        "answer": "It entered clinical development for obesity and was discontinued. A 2006 review (PMID 16625817) listed it among obesity drugs then under investigation and noted that of the compounds surveyed only rimonabant had completed phase III. A 2007 Polish-language review (PMID 17971763) listed it similarly."
      },
      {
        "question": "Are there published trial results?",
        "answer": "No completed efficacy trial result for AOD9604 appears in the PubMed-indexed peer-reviewed literature, and that absence is recorded explicitly among the unverified properties for this product. The pattern of a compound entering development, publishing no outcome and then being discontinued has several possible explanations, and the record does not distinguish between them."
      },
      {
        "question": "Do the fat-loss claims about this compound have trial support?",
        "answer": "Not in the indexed literature. The two sources available describe it as a candidate that increases adipose tissue breakdown, which is how it was characterised in contemporaneous reviews of compounds under investigation. That is a description of a development rationale, not a trial result. Anyone making a human fat-loss claim should be asked which publication supports it."
      },
      {
        "question": "Why do the two sulfur atoms matter?",
        "answer": "They come from a pair of cysteine residues that form a disulfide bridge in the intact peptide. Reduction of that bridge adds two hydrogens, shifting the mass by only two units out of more than 1800, which an insufficiently resolved measurement can miss. A reduced peptide has a different three-dimensional arrangement, and bridge integrity is unverified for this product."
      },
      {
        "question": "What does the milligram figure refer to?",
        "answer": "The mass of material in the vial. It is not a statement of peptide content. Salt form and residual water both contribute to that mass and neither is characterised for this product, so a molar quantity should be derived from analysis of the lot rather than calculated from the label."
      },
      {
        "question": "Is AOD9604 approved anywhere?",
        "answer": "No. It is not approved as a medicine in any jurisdiction, for any indication. There is no approved labelling, no established dosing and no post-marketing surveillance. It is supplied here for laboratory research use only and is not for human or veterinary use."
      },
      {
        "question": "How would I confirm which species is in the vial?",
        "answer": "Mass spectrometry at sufficient resolution answers both relevant questions at once: whether the mass corresponds to the modified compound or the plain fragment, about 44 units apart, and whether the disulfide is intact or reduced, two units apart. Reverse-phase HPLC adds a purity profile. Neither has been applied to this lot by Heramino."
      },
      {
        "question": "What should I check on a supplier certificate for this compound?",
        "answer": "That it belongs to the specific lot rather than the product line, that identity was confirmed by mass rather than inferred from retention time, and in particular that the reported mass distinguishes the modified compound from the unmodified fragment. A certificate that names the compound without a mass has not settled which of the two it is."
      }
    ],
    "keywords": {
      "primary": "AOD9604",
      "secondary": [
        "AOD-9604",
        "hGH fragment",
        "AOD9604 molecular weight",
        "AOD9604 CAS 221231-10-3",
        "AOD9604 vs HGH Frag 176-191",
        "growth hormone fragment fat loss"
      ],
      "longTail": [
        "what is AOD9604",
        "does AOD9604 work for weight loss",
        "AOD9604 clinical trial results",
        "AOD9604 vs hGH fragment 176-191 difference",
        "AOD9604 molecular formula C78H123N23O23S2",
        "was AOD9604 discontinued",
        "is AOD9604 FDA approved",
        "AOD9604 phase 2b trial",
        "AOD9604 1815 molecular weight",
        "AOD9604 certificate of analysis"
      ],
      "intent": "Informational with a verification component. The searcher wants to know what AOD9604 is, whether it works, and how it differs from the plain hGH fragment."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Outcome of any completed AOD9604 efficacy trial - no such publication found in the PubMed-indexed literature",
      "The specific nature of the modification distinguishing AOD9604 from the plain hGH 176-191 fragment for any given lot - the two differ by about 44 g/mol and must be distinguished analytically",
      "Disulfide bridge integrity - the formula contains two sulfur atoms; the reduced form is mass-shifted by only 2 units"
    ]
  },
  "ara-290": {
    "shortDescription": "ARA-290, also called cibinetide, is an eleven-residue peptide derived from a helical region of erythropoietin. PubChem records it as CID 91810664, formula C51H84N16O21, molecular weight 1257.3, CAS 1208243-50-8. It reached a phase 2b trial in sarcoidosis-associated small nerve fibre loss. Supplied as a solid for laboratory research use only. It is not approved in any jurisdiction.",
    "productDetailsTitle": "An Erythropoietin-Derived Peptide and a Target Named by Its Developers",
    "productDetailsDescription": "ARA-290, also known as cibinetide, is a short peptide derived from erythropoietin. PubChem records it as CID 91810664, formula C51H84N16O21, molecular weight 1257.3, CAS 1208243-50-8. At eleven residues it is a fragment of a much larger glycoprotein hormone, and notably it contains no sulfur, so there is no disulfide bridge to reduce and none of the oxidation-state ambiguity that complicates many peptides in this catalogue.\n\nThe design rationale is worth stating plainly because it explains why the peptide exists. Erythropoietin has two broadly separable kinds of activity: the haematopoietic effect on red cell production that makes it a medicine, and tissue-protective effects observed in various injury models. A fragment that retained the second without the first would be a useful tool, since stimulating red cell production is precisely what one does not want when studying tissue protection. ARA-290 was developed on that premise.\n\nThe target is where care is needed. The compound is usually described as acting at an innate repair receptor. That terminology is used principally by the group that developed the compound and does not correspond to a widely established receptor nomenclature. There is no entry in standard receptor classifications under that name. This page therefore treats it as a proposed target rather than a characterised molecular entity, and that status is recorded among the unverified properties. A researcher designing experiments around it should know that the receptor is a hypothesis carried by the same programme that produced the ligand, which is a circularity worth planning around rather than inheriting.\n\nThe material is supplied as a solid in a sealed glass vial in a nominal 10 mg quantity. That is a fill mass rather than a statement of peptide content; salt form and counter-ion content are not characterised here and both affect molar calculations. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "The Phase 2b Result Read Properly: A Positive Endpoint and a Negative One",
    "researchFocusDescription": "ARA-290 has something most compounds in this catalogue lack: randomised, placebo-controlled human trial data. It also illustrates why having trial data and having a demonstrated benefit are different things.\n\nAn earlier blinded, placebo-controlled study in Molecular Medicine (PMID 24136731) gave 28 days of daily subcutaneous ARA-290 to patients with documented sarcoidosis-associated small nerve fibre loss. It reported significant improvement in neuropathic symptoms, a significant increase in corneal small nerve fibre density, changes in cutaneous temperature sensitivity and increased exercise capacity on the six-minute walk test. The author list includes personnel from Araim Pharmaceuticals, the sponsor.\n\nThe phase 2b trial, published in Investigative Ophthalmology and Visual Science (PMID 28475703), is the more informative study and repays a careful reading. Sixty-four subjects with sarcoid-associated small nerve fibre loss and neuropathic pain were randomised across 28 days to placebo or to cibinetide at 1, 4 or 8 mg daily. How far corneal nerve fibre area had shifted by day 28 served as the primary endpoint. Taking the arms in order, placebo-corrected mean change in square micrometres came to 109 on 1 mg, bounded by minus 429 and 647. The 4 mg arm returned 697, bounded by 159 and 1236, at P equals 0.012. The 8 mg arm returned 431, bounded by minus 130 and 992. Intraepidermal GAP-43 positive fibres increased in the 4 mg group, P equals 0.035. The corneal nerve fibre area change correlated with the GAP-43 change, rho 0.575, and with the six-minute walk test, rho 0.645. Authors again include sponsor personnel.\n\nTwo features of that result deserve emphasis. First, the dose response is non-monotonic: the middle dose reached significance and the higher dose did not, with a confidence interval crossing zero. A dose response that rises and then falls, in a trial of 64 subjects, is the kind of pattern that may reflect a real biological window or may reflect the play of chance across three dose arms. Whether the 4 mg signal replicates has not been confirmed in a larger study identified here, and that is recorded as unverified.\n\nSecond, and more often misreported: pain improved significantly in all groups, including placebo. The placebo-corrected decrease in the 4 mg group among moderate-to-severe pain subjects gave P equals 0.157, which is not significant. So the structural endpoint, corneal nerve fibre area, was met at one dose, while the symptomatic endpoint that a patient would care about was not. Any description of this compound as shown to relieve neuropathic pain is at odds with the trial it cites.\n\nHeramino has not conducted research on this compound, and neither trial used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSix properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. The innate repair receptor as a distinct molecular entity, that terminology being used principally by the developing group and not corresponding to established receptor nomenclature. And whether the 4 mg efficacy signal replicates, the non-monotonic dose response in a 64-subject trial not having been confirmed in a larger study identified here.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present and reverse-phase HPLC with UV detection gives a purity profile. The absence of sulfur in this peptide removes one common analytical complication: there is no disulfide oxidation state to establish.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nARA-290 is not approved as a medicine in any jurisdiction, for any indication. It reached phase 2b for sarcoidosis-associated small nerve fibre loss and is not an approved treatment for that or any other condition. The trials described on this page were conducted under regulatory oversight in defined patient populations with clinical monitoring; they are published research, not a basis for use outside that setting. Sarcoidosis and small fibre neuropathy are serious conditions requiring clinical care.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The milligram figures appearing in the trial descriptions above are reported study parameters, not instructions. The scientific information here describes published research; it is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is ARA-290?",
        "answer": "An eleven-residue peptide derived from a helical region of erythropoietin, also known as cibinetide. PubChem records it as CID 91810664, formula C51H84N16O21, molecular weight 1257.3, CAS 1208243-50-8. It reached phase 2b for sarcoidosis-associated small nerve fibre loss and is not approved in any jurisdiction."
      },
      {
        "question": "Why was a peptide derived from erythropoietin?",
        "answer": "Erythropoietin has a haematopoietic effect on red cell production and separately shows tissue-protective effects in injury models. A fragment retaining the second without the first would be a cleaner research tool, since stimulating red cell production is exactly what one does not want when studying tissue protection. ARA-290 was designed on that premise."
      },
      {
        "question": "What is the innate repair receptor?",
        "answer": "It is the proposed target for this compound, and the terminology is used principally by the group that developed it. It does not correspond to a widely established receptor nomenclature and has no entry in standard receptor classifications. This page treats it as a proposed target rather than a characterised molecular entity, and that status is recorded as unverified."
      },
      {
        "question": "What did the phase 2b trial show?",
        "answer": "In 64 subjects over 28 days (PMID 28475703), the primary endpoint of corneal nerve fibre area change was met at 4 mg per day: placebo-corrected mean change 697 square micrometres, confidence interval 159 to 1236, P equals 0.012. The 1 mg and 8 mg arms did not reach significance, with confidence intervals crossing zero."
      },
      {
        "question": "Did it reduce pain?",
        "answer": "Not demonstrably. Pain improved significantly in all groups, including placebo. The placebo-corrected decrease in the 4 mg group among moderate-to-severe pain subjects gave P equals 0.157, which is not significant. So the structural endpoint was met at one dose while the symptomatic endpoint was not, and descriptions of this compound as shown to relieve neuropathic pain misstate the trial."
      },
      {
        "question": "What should I make of a dose response that rises then falls?",
        "answer": "Because the middle dose reached significance and the higher one did not. In a 64-subject trial across three dose arms, a response that rises and then falls may reflect a genuine biological window or may reflect chance. Whether the 4 mg signal replicates has not been confirmed in a larger study identified here, and that is recorded as unverified."
      },
      {
        "question": "Who conducted the trials?",
        "answer": "Both the earlier Molecular Medicine study (PMID 24136731) and the phase 2b trial include personnel from Araim Pharmaceuticals, the sponsor, among their authors. That is disclosed in the publications and is normal for industry-sponsored trials, but it is a consideration when the same programme supplies both the compound and the receptor hypothesis."
      },
      {
        "question": "Does this peptide have a disulfide bridge?",
        "answer": "No. The formula C51H84N16O21 contains no sulfur, so there are no cysteine residues and no disulfide bridge. That removes a common source of analytical ambiguity: there is no reduced versus oxidised form to distinguish, and no two-unit mass shift to worry about resolving."
      },
      {
        "question": "What does the 10 mg figure refer to?",
        "answer": "The mass of material in the vial. It is not a statement of peptide content. Salt form and counter-ion content are not characterised for this product and both affect molar calculations, so a molar quantity should be derived from analysis of the lot rather than from the label."
      },
      {
        "question": "Is ARA-290 approved for any use?",
        "answer": "No. It is not approved by any regulatory authority, for any indication, in any jurisdiction. Reaching phase 2b means a compound was studied in a controlled clinical setting, not that it was shown to be safe and effective or cleared for use. It is supplied here for laboratory research use only and is not for human or veterinary use."
      }
    ],
    "keywords": {
      "primary": "ARA-290",
      "secondary": [
        "cibinetide",
        "ARA 290 peptide",
        "ARA-290 molecular weight",
        "ARA-290 CAS 1208243-50-8",
        "innate repair receptor",
        "erythropoietin helix B peptide"
      ],
      "longTail": [
        "what is ARA-290",
        "ARA-290 cibinetide trial results",
        "does ARA-290 help neuropathic pain",
        "ARA-290 molecular formula C51H84N16O21",
        "ARA-290 dose response 4mg 8mg",
        "is ARA-290 approved",
        "ARA-290 sarcoidosis small fiber neuropathy",
        "what is the innate repair receptor",
        "ARA-290 corneal nerve fiber area",
        "ARA-290 certificate of analysis"
      ],
      "intent": "Informational. The searcher wants to know what ARA-290 is, what its trial evidence shows, and whether the pain claims hold up."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "The \"innate repair receptor\" as a distinct molecular entity - this terminology is used principally by the group that developed this compound and does not correspond to a widely established receptor nomenclature; treated on the page as a proposed target rather than a characterised one",
      "Whether the 4 mg efficacy signal replicates - the non-monotonic dose response in a 64-subject trial has not been confirmed in a larger study identified here"
    ]
  },
  "bac-water": {
    "shortDescription": "Bacteriostatic water is a benzyl-alcohol-preserved aqueous diluent used in laboratories for dissolving solid compounds. This is research-grade material supplied for laboratory use only. It is not Bacteriostatic Water for Injection USP, which is an FDA-labelled prescription product; the approved labelling for that reference category lists neonatal toxicity as a contraindication and warning. No sterility, pyrogen or monograph-compliance claim is made for this material.",
    "productDetailsTitle": "What This Is, and What It Is Not",
    "productDetailsDescription": "Bacteriostatic water is water with a preservative in it. The preservative is benzyl alcohol, which inhibits bacterial growth and so allows a container to be entered more than once with less risk of contamination than plain water would carry. In a laboratory it functions as a diluent: a liquid in which a solid compound is dissolved.\n\nThe distinction that governs this entire page is between two different things that share a name. Bacteriostatic Water for Injection, USP is an FDA-labelled prescription product. Its approved labelling describes it as a sterile, nonpyrogenic preparation of water for injection containing 0.9 per cent, that is 9 mg per mL, or 1.1 per cent, 11 mg per mL, of benzyl alcohol. That product is manufactured under pharmaceutical quality systems, released against a USP monograph, and accompanied by regulator-reviewed labelling.\n\nThis material is not that product. It is research-grade, and the difference is not a technicality. Four things are unverified here. The benzyl alcohol concentration: the approved reference category specifies either 0.9 or 1.1 per cent, and which of those, if either, applies to this material is not stated. Sterility assurance, pyrogen status and container-closure integrity: no lot certificate is supplied and no sterility claim is made. Whether the material meets the Bacteriostatic Water for Injection USP monograph, which should not be assumed. And compatibility with any specific compound.\n\nThat last point is a real chemistry question rather than a disclaimer. Benzyl alcohol is a reactive organic solvent-class preservative, not an inert carrier. Several products in this catalogue have documented chemical vulnerabilities: a free thiol that oxidises, a disulfide bridge whose reduction shifts mass by two units out of more than a thousand, an aspartate-glycine arrangement that isomerises with no mass change at all. Whether the benzyl alcohol in a diluent like this one speeds any of those reactions has to be settled by measurement, and no compatibility data for individual peptides accompanies this product. Where it matters, it is worth establishing for the specific combination rather than assumed from general practice.",
    "researchFocusTitle": "The Benzyl Alcohol Question, and Why the Approved Label Carries a Warning",
    "researchFocusDescription": "The most important published information about this category is not an efficacy finding. It is a safety warning, and it belongs on this page because it concerns the preservative rather than the water.\n\nFDA-approved labelling for Bacteriostatic Water for Injection, USP, lists neonatal toxicity as both a contraindication and a warning. It states that solutions containing benzyl alcohol must not be used in that patient population, and that for medications for use in neonates only preservative-free Sterile Water for Injection should be used. The 30 mL vial tray panel carries the explicit warning, not for use in neonates.\n\nThe underlying clinical syndrome is described in the approved labelling of other benzyl-alcohol-containing products. The Saizen label characterises gasping syndrome as central nervous system depression, metabolic acidosis, gasping respirations and high levels of benzyl alcohol and its metabolites. The Leukine label states that benzyl alcohol has been reported to be associated with a fatal gasping syndrome in premature infants.\n\nThat material is reproduced here for a specific reason. The preservative that makes bacteriostatic water convenient is a pharmacologically active substance with a documented toxicity profile and a population in which the regulator has contraindicated it outright. Anyone handling this diluent should understand that the benzyl alcohol is not a neutral ingredient, and the fact that the approved product carries a boxed-style warning on its tray panel indicates how seriously that is taken.\n\nThere is a second implication that runs the other way. If the concentration of benzyl alcohol in a given material is not known, then neither the preservative efficacy nor the exposure from any given volume is known. Both depend on the concentration, and that concentration is unverified for this product. A diluent whose preservative content is unstated cannot be relied upon to be bacteriostatic either, which is the one property its name asserts.\n\nFor laboratory work, the practical consequence is that this material should be treated as an uncharacterised aqueous solution containing an unquantified organic preservative, with any property that matters established by measurement. Heramino has not conducted testing on this material beyond what may appear on a published lot certificate.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing.\n\nFour properties are unverified. The benzyl alcohol concentration in this product: the approved reference category specifies 0.9 per cent, 9 mg per mL, or 1.1 per cent, 11 mg per mL, and which, if either, applies here is not stated. Sterility assurance, pyrogen status and container-closure integrity: no lot certificate is supplied and no sterility claim is made on this page. Whether this material meets the Bacteriostatic Water for Injection USP monograph, which should not be assumed. And compatibility with any specific compound, benzyl alcohol being a reactive organic preservative and compound-specific compatibility data not being supplied.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or sterility testing on this material beyond what appears on a published lot certificate. Benzyl alcohol content can be quantified by gas chromatography or by reverse-phase HPLC with UV detection; sterility and endotoxin status require compendial microbiological and LAL testing respectively. Those are methods a researcher might apply rather than methods applied to this lot.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nThis material is not Bacteriostatic Water for Injection, USP. That is an FDA-labelled prescription product, manufactured under pharmaceutical quality systems and released against a compendial monograph. This is research-grade material for which no sterility, pyrogen or monograph-compliance claim is made. It must not be treated as interchangeable with the approved product, and it is not supplied for injection into a person or an animal.\n\nThe approved labelling for the reference category lists neonatal toxicity as a contraindication and warning, states that benzyl-alcohol-containing solutions must not be used in that population, and carries the warning not for use in neonates on the 30 mL vial tray panel. That information is reproduced on this page because the preservative is pharmacologically active, not because this material is offered for any clinical purpose.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The volumes and concentrations mentioned on this page are quoted from approved labelling for a different product; they are not instructions.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling laboratory reagents applies, including protective equipment, appropriate ventilation given the organic preservative, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is bacteriostatic water?",
        "answer": "Water containing benzyl alcohol as a preservative. The preservative inhibits bacterial growth, which is what allows a container to be entered more than once with less contamination risk than plain water would carry. In a laboratory it serves as a diluent for dissolving solid compounds."
      },
      {
        "question": "Is this the same as Bacteriostatic Water for Injection USP?",
        "answer": "No, and the distinction governs this whole page. That is an FDA-labelled prescription product made under pharmaceutical quality systems and released against a compendial monograph. This is research-grade material for which no sterility, pyrogen or monograph-compliance claim is made, and it should not be assumed to meet that monograph."
      },
      {
        "question": "What concentration of benzyl alcohol does it contain?",
        "answer": "Not stated, and that is recorded as unverified. The approved reference category specifies either 0.9 per cent, 9 mg per mL, or 1.1 per cent, 11 mg per mL. Which of those, if either, applies to this material is not established. Gas chromatography or reverse-phase HPLC with UV detection would quantify it directly."
      },
      {
        "question": "Why does the approved label warn about neonates?",
        "answer": "Because benzyl alcohol is toxic in that population. The approved labelling lists neonatal toxicity as a contraindication and warning, states that benzyl-alcohol-containing solutions must not be used there, and directs that only preservative-free Sterile Water for Injection be used for medications intended for neonates. The 30 mL vial tray panel carries the warning not for use in neonates."
      },
      {
        "question": "What is gasping syndrome?",
        "answer": "A clinical syndrome associated with benzyl alcohol exposure, described in approved labelling for other benzyl-alcohol-containing products. The Saizen label characterises it as central nervous system depression, metabolic acidosis, gasping respirations and high levels of benzyl alcohol and its metabolites. The Leukine label states it has been reported as fatal in premature infants."
      },
      {
        "question": "Is benzyl alcohol compatible with peptides?",
        "answer": "That depends on the peptide and is not answered generally. Benzyl alcohol is a reactive organic solvent-class preservative, not an inert carrier. Several compounds have documented chemical vulnerabilities, including oxidisable thiols, reducible disulfide bridges and isomerisation-prone sequences. Whether this diluent accelerates any of those is empirical, and compound-specific compatibility data is not supplied."
      },
      {
        "question": "Is this material sterile?",
        "answer": "No sterility claim is made. Sterility assurance, pyrogen status and container-closure integrity are all unverified, and no lot certificate is supplied with this listing. Establishing those properties requires compendial microbiological testing and LAL endotoxin testing, neither of which has been performed by Heramino on this material."
      },
      {
        "question": "Can I rely on it being bacteriostatic?",
        "answer": "Not without knowing the preservative concentration. Bacteriostatic activity depends on how much benzyl alcohol is present, and that concentration is unverified here. A diluent whose preservative content is unstated cannot be relied upon to deliver the one property its name asserts, which is a reason to measure rather than assume."
      },
      {
        "question": "How should this material be handled in the laboratory?",
        "answer": "As an uncharacterised aqueous solution containing an unquantified organic preservative. Standard reagent practice applies: protective equipment, appropriate ventilation given the organic content, and disposal through an approved waste stream. Any property that matters to the work, concentration included, should be established by measurement rather than taken from the label."
      },
      {
        "question": "Why is a warning from another product's label on this page?",
        "answer": "Because it concerns the preservative rather than the specific product, and the preservative is the same substance. The information is reproduced so that anyone handling this diluent understands that benzyl alcohol is pharmacologically active with a documented toxicity profile, not because this material is offered for any clinical purpose. It is supplied for laboratory research use only."
      }
    ],
    "keywords": {
      "primary": "BAC Water",
      "secondary": [
        "bacteriostatic water",
        "Bacteriostatic Water for Injection USP",
        "benzyl alcohol preservative",
        "BAC water vs sterile water",
        "bacteriostatic water 30mL",
        "benzyl alcohol 0.9%"
      ],
      "longTail": [
        "what is BAC water",
        "bacteriostatic water vs sterile water difference",
        "how much benzyl alcohol is in bacteriostatic water",
        "is bacteriostatic water sterile",
        "bacteriostatic water not for use in neonates",
        "what is gasping syndrome benzyl alcohol",
        "bacteriostatic water peptide compatibility",
        "bacteriostatic sodium chloride vs bacteriostatic water",
        "bacteriostatic water 3mL 10mL 30mL",
        "bacteriostatic water certificate of analysis"
      ],
      "intent": "Informational and practical. The searcher wants to know what bacteriostatic water is, how it differs from sterile water, and what the safety considerations are."
    },
    "unverified": [
      "Benzyl alcohol concentration in this product - the approved reference category specifies 0.9% (9 mg/mL) or 1.1% (11 mg/mL); which, if either, applies here is not stated",
      "Sterility assurance, pyrogen status and container-closure integrity - no lot certificate supplied and no sterility claim is made here",
      "Whether this material meets the Bacteriostatic Water for Injection USP monograph - it should not be assumed to",
      "Compatibility with any specific peptide - benzyl alcohol is a reactive organic solvent-class preservative and peptide-specific compatibility data is not supplied"
    ]
  },
  "bpc-157": {
    "shortDescription": "BPC-157 is a synthetic pentadecapeptide derived from a protein found in human gastric juice, with a molecular weight of 1419 as stated in the primary literature. PubChem holds two records for it: CID 9941957 for the free base and CID 155977614 for the acetate salt. It carries FDA UNII 8ED8NXK95P. Supplied as a solid for laboratory research use only. It is not approved as a medicine in any jurisdiction and no completed clinical trial result for it has been published.",
    "productDetailsTitle": "Two PubChem Records, One Name, and Which One Is in the Vial",
    "productDetailsDescription": "BPC-157 is a synthetic peptide of fifteen residues, derived from a sequence within a protein found in human gastric juice. The primary literature states its sequence and gives a molecular weight of 1419: the 2003 Journal of Orthopaedic Research paper on Achilles tendon (PMID 14554208) sets out both. It carries an FDA substance identifier, UNII 8ED8NXK95P, which is a registry entry rather than any kind of approval.\n\nThe identity point specific to this compound is that PubChem holds two separate records for it. CID 9941957 is the free base. CID 155977614 is the acetate salt. These are different chemical entities with different masses, and which of them is supplied for any given lot is not independently verified here. The difference matters arithmetically: an acetate counter-ion contributes around 60 mass units against a peptide of roughly 1419, so the molar content of a fixed mass differs by about four per cent between the two forms. That is a modest error for a qualitative experiment and a significant one for anything concentration-dependent. The distinction also runs through the literature, where papers do not consistently state which form was used.\n\nThis compound has also appeared in the development record under several programme designations rather than one. The 2003 tendon paper refers to clinical-trial status under PLD-116 and PL 14736, both Pliva designations. A 2005 European Journal of Pharmacology paper (PMID 15840402) refers to inflammatory bowel disease work under PL-10, PLD-116 and PL-14736. Encountering those codes and the name BPC-157 in the same literature can give an impression of a broader evidence base than a single programme actually produced, and it is worth recognising them as the same compound under different labels.\n\nNothing among the sources available confirmed this compound's canonical SMILES or InChIKey, so neither string is printed here. Carrying one across from an unchecked origin would dress guesswork up as a verified record.\n\nThis product ships as a solid sealed into a glass vial, at nominal fills of 5 mg and 10 mg. That is a fill mass and not a statement of peptide content. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "A Large Review Literature, One Registered Trial, and No Posted Result",
    "researchFocusDescription": "BPC-157 has an unusual evidence profile: an extensive published literature that is heavily weighted toward reviews, and essentially no published human outcome data.\n\nThe breadth is real. Reviews compiled for this product cover musculoskeletal soft tissue healing (PMID 30915550), wound healing (PMID 34267654), the central nervous system (PMID 34380875), fistula healing (PMID 32329684), striated, smooth and cardiac muscle (PMID 36551977), ocular conditions (PMID 37513963), intestinal anastomoses (PMID 39204186), the nitric oxide system (PMID 23755725), the brain-gut axis (PMID 27138887), and a combined literature and patent review (PMID 40005999). There is also a review of biopharmaceutical challenges and translational development barriers (PMID 42198317) and pharmacokinetic and ADME work in rats and dogs (PMC9794587).\n\nThat list should be read for what it is. A review does not generate new evidence; it summarises existing evidence, and where a compound's literature is dominated by reviews the underlying primary studies may be fewer than the citation count suggests. A reader counting publications will overestimate how much independent experimental work stands behind them.\n\nOn human data, the position is sparse and specific. The 2003 and 2005 papers refer to clinical-trial status, including phase II in inflammatory bowel disease, under the Pliva programme designations. One registered trial is identifiable: NCT02637284, a phase I study in healthy volunteers of oral PCO-02 containing 1 mg BPC-157, with 42 participants, run by PharmaCotherapia at Hospital Angeles Tijuana, with a completion date of March 2016. Its status on ClinicalTrials.gov is recorded as unknown and no results have been posted.\n\nSo the summary is that this compound entered clinical development, has one identifiable registered phase I trial whose results were never posted and whose status is unknown, and has no published completed trial outcome. A phase I study is a safety and tolerability study in any case; even posted results would not have addressed efficacy. Claims about healing outcomes in humans do not have a published trial to rest on, and the substantial preclinical and review literature is not a substitute for one.\n\nThe compound has also been the subject of FDA Pharmacy Compounding Advisory Committee briefing material, which is the source used here for identifiers, salt form and compounding status. That briefing material records regulatory consideration of the substance; it is not an approval.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "What Is and Is Not Documented for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFive properties are unverified. The salt form supplied for any given lot, free base or acetate, which is not independently verified and which affects molar calculations. Peptide content against fill mass for the 5 mg and 10 mg presentations, for which no data is supplied. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. And the canonical SMILES and InChIKey, which were not independently verified from the available sources and are deliberately not reproduced rather than carried over from an unchecked source.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present and can distinguish the free base from the acetate; reverse-phase HPLC with UV detection gives a purity profile. Both are methods a researcher might apply rather than methods applied to this lot.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nBPC-157 is not approved as a medicine in any jurisdiction, for any indication. Holding an FDA substance identifier, UNII 8ED8NXK95P, means the substance is registered in a chemical registry; it does not indicate approval, review of safety or review of effectiveness. The compound has been the subject of FDA Pharmacy Compounding Advisory Committee briefing material, which records regulatory consideration rather than authorisation. No completed clinical trial result for it has been published, and the one identifiable registered trial has no posted results and an unknown status.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The 1 mg figure appearing in the trial description above is a reported study parameter, not an instruction. The scientific information here describes published literature; it is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is BPC-157?",
        "answer": "A synthetic peptide of fifteen residues derived from a sequence within a protein found in human gastric juice. The primary literature gives its molecular weight as 1419 (PMID 14554208). It carries FDA UNII 8ED8NXK95P and is not approved as a medicine in any jurisdiction."
      },
      {
        "question": "Why are there two PubChem records?",
        "answer": "Because two different chemical entities share the name. CID 9941957 is the free base and CID 155977614 is the acetate salt. An acetate counter-ion adds roughly 60 mass units against a peptide of about 1419, so molar content differs by around four per cent between them. Which form is supplied for a given lot is not independently verified here."
      },
      {
        "question": "Is there any published human trial result?",
        "answer": "No completed trial outcome for BPC-157 has been published. One registered trial is identifiable: NCT02637284, a phase I study of oral PCO-02 containing 1 mg BPC-157 in 42 healthy volunteers, completion March 2016. Its status is recorded as unknown and no results have been posted. A phase I study addresses safety and tolerability rather than efficacy in any case."
      },
      {
        "question": "What do PL-10, PLD-116 and PL 14736 refer to?",
        "answer": "They are programme designations for the same compound from the Pliva development effort. The 2003 tendon paper refers to PLD-116 and PL 14736; the 2005 inflammatory bowel disease paper (PMID 15840402) refers to PL-10, PLD-116 and PL-14736. Seeing several codes alongside the name can suggest a broader evidence base than one programme produced."
      },
      {
        "question": "Why is the review literature so large relative to the evidence?",
        "answer": "Because much of the published output on this compound consists of reviews rather than primary studies, spanning soft tissue, wound healing, the central nervous system, fistulas, muscle, the eye, anastomoses, the nitric oxide system and the brain-gut axis. A review summarises existing evidence without generating new evidence, so a publication count overstates how much independent experimental work stands behind it."
      },
      {
        "question": "Does the FDA UNII mean it is approved?",
        "answer": "No. A UNII is a unique ingredient identifier in a chemical substance registry. It records that a substance has been catalogued, not that it has been reviewed for safety or effectiveness, and not that it has been authorised for any use. BPC-157 is not an approved medicine in any jurisdiction."
      },
      {
        "question": "Why are the SMILES and InChIKey not shown?",
        "answer": "Because they could not be independently verified from the sources available for this product. Reproducing a structural identifier from an unchecked source would present unverified data with the appearance of a verified record, so they are deliberately omitted and the omission is recorded among the unverified properties."
      },
      {
        "question": "What is known about its pharmacokinetics?",
        "answer": "Pharmacokinetic and ADME work in rats and dogs is available (PMC9794587), and a review addresses biopharmaceutical challenges and translational development barriers (PMID 42198317). That the barriers themselves have been the subject of a review is informative about where this compound stands in development. No human pharmacokinetic result is published here."
      },
      {
        "question": "What do the 5 mg and 10 mg figures mean?",
        "answer": "The mass of material in the vial. They are not statements of peptide content, and no data on peptide content against fill mass is supplied for either presentation. Because the salt form is also unverified, a molar quantity should be derived from analysis of the lot rather than calculated from the label."
      },
      {
        "question": "How would I confirm which form I have?",
        "answer": "Mass spectrometry is the direct route and can distinguish the free base from the acetate, the two differing by roughly 60 mass units. Reverse-phase HPLC with UV detection adds a purity profile. Neither has been applied to this lot by Heramino, and a certificate that names the compound without stating the salt form has not settled the question."
      }
    ],
    "keywords": {
      "primary": "BPC-157",
      "secondary": [
        "BPC-157 peptide",
        "BPC 157 research peptide",
        "body protection compound 157",
        "BPC-157 molecular weight",
        "BPC-157 molecular formula",
        "pentadecapeptide BPC 157"
      ],
      "longTail": [
        "what is BPC-157 used for in research",
        "BPC-157 amino acid sequence GEPPPGKPADDAGLV",
        "BPC-157 molecular weight 1419",
        "BPC-157 free base vs acetate salt",
        "BPC-157 mechanism of action receptor",
        "has BPC-157 been tested in humans",
        "BPC-157 clinical trial results",
        "is BPC-157 FDA approved",
        "BPC-157 research use only meaning",
        "BPC-157 CAS number"
      ],
      "intent": "Informational-commercial. The searcher wants to establish what the compound is, confirm its chemical identity, and judge the state of the evidence before sourcing it for research."
    },
    "unverified": [
      "Salt form supplied for any given Heramino lot (free base vs acetate) - NOT INDEPENDENTLY VERIFIED; affects molar calculations",
      "Peptide content vs fill mass for the 5mg and 10mg presentations - no data supplied",
      "Product-specific stability, shelf-life and reconstituted-stability figures - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Canonical SMILES / InChIKey - not independently verified from available sources; deliberately not reproduced"
    ]
  },
  "bpc-157-tb-500-blend": {
    "shortDescription": "This is a two-component blend pairing BPC-157 with TB-500 in a single vial. Which TB-500 entity is present, full-length thymosin beta-4 at approximately 4963 Da or the Ac-LKKTETQ fragment at approximately 889 Da, is unverified and is the primary blocking issue. Neither component is approved anywhere, and TB-500 and thymosin beta-4 are prohibited in sport under WADA Prohibited List section S2. Supplied for laboratory research use only.",
    "productDetailsTitle": "A Blend Inheriting Its Component's Identity Problem",
    "productDetailsDescription": "This product combines BPC-157 with TB-500 in a single vial, and it inherits an identity problem from one of its components that no amount of care about the mixture can resolve.\n\nTB-500 is a name used for two materially different substances. Full-length thymosin beta-4 is PubChem CID 16132341 via CAS 77591-33-4, formula C212H350N56O78S, molecular weight approximately 4963. The acetylated heptapeptide Ac-LKKTETQ is CID 62707662 via CAS 885340-08-9, formula C38H68N10O14, molecular weight 889.0. Both records are reachable by CAS number; name-based lookups fail entirely, since PubChem holds no record under TB-500, Ac-LKKTETQ or thymosin beta 4 (17-23). The arithmetic confirms itself: unacetylated LKKTETQ is CID 10169788 at 847.0, and 889.0 minus 847.0 is exactly 42.0, the mass of one acetyl group.\n\nThose two candidates differ by roughly 5.6-fold in molecular weight. Which is present here is unverified, and it is recorded as the primary blocking issue, inherited from the TB-500 component. A fixed mass of the fragment contains about 5.6 times more molar material than the same mass of the protein, so the molar composition of this blend is unknown by that factor before any question about the ratio is even reached.\n\nThe other component's position is documented on the BPC-157 page in this catalogue. For development context, BPC-157 appeared under the designation PL-14736 in work on inflammatory bowel disease (PMID 15777950), and one registered trial is identifiable, NCT02637284, a phase I study of oral PCO-02 containing 1 mg BPC-157 in 42 healthy volunteers, completion March 2016, status unknown, no results posted.\n\nThe quantitative gaps are specific. Per-component quantitation is unverified: whether each stated mass refers to that component individually, and whether the actual content matches, is not supplied. Salt form, counter-ion content and peptide content against fill mass are unverified.\n\nOne gap is particular to combining these two. Whether the components are chemically compatible in a single vial over time has no stability study behind it. For a mixture, stability concerns each component separately and also whether either affects the other, and nothing here addresses the second question. The solid is hygroscopic, so a sealed vial should reach room temperature before opening.",
    "researchFocusTitle": "No Combination Evidence, and an Identity Gap That Prevents Any",
    "researchFocusDescription": "No evidence for the combination as distinct from the components was identified. On this particular blend that absence is compounded by something more fundamental: even a well-designed combination study on this material would not be interpretable.\n\nComponent evidence is documented on the BPC-157 and TB-500 pages in this catalogue and is not restated here. That separation is deliberate, because repeating component evidence on a blend page invites the inference that evidence for the parts is evidence for the whole.\n\nThree obstacles stand between the component literature and any conclusion about this product, and the third is the distinctive one.\n\nThe first is combination pharmacology. Two compounds together may be additive, synergistic, antagonistic, or interacting in ways none of those words describes, and that is settled empirically by studying the combination against its components. No such study exists.\n\nThe second is attribution. An experiment using a fixed blend cannot say which component produced an observed effect. Resolving that requires single-agent arms alongside the combination, which requires each compound separately at known quantities, and a fixed blend forecloses the design.\n\nThe third is that identity is open on one component. This is not merely another gap; it changes what any experiment on this material could establish. A result obtained with this blend could not be written up reproducibly, because the report could not state which TB-500 entity was used or at what molar quantity. Another laboratory could not repeat it, and the original experimenters could not repeat it themselves except by drawing from the same vial. An experiment that cannot be specified cannot be replicated, and replication is what makes a result evidence.\n\nThat is worth stating plainly because it is a stronger objection than the usual blend caveats. The ordinary complaint about a mixture is that it limits what can be attributed. Here the limitation is upstream of attribution: the material itself is not sufficiently specified for a result to mean anything beyond that vial.\n\nA researcher wanting to study either compound, or their combination, would be better served by the individual catalogue entries, where identity is established for BPC-157 and the TB-500 identity question can at least be addressed by measurement before an experiment is designed around it.\n\nHeramino has not conducted research on this product or on the combination.",
    "qualityPurityTitle": "Verification Status: Identity Before Anything Else",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nEight properties are unverified. Which TB-500 entity is present, full-length thymosin beta-4 at approximately 4963 Da or the Ac-LKKTETQ fragment at approximately 889 Da, the primary blocking issue inherited from the TB-500 component. Per-component quantitation: whether each stated mass refers to that component individually, and whether the actual content matches, is not supplied. Whether the two components are chemically compatible in a single vial over time, with no stability study for the combination. Any evidence for the combination as distinct from the components, none having been identified. Salt form and counter-ion content. Peptide content against fill mass. Product-specific stability, shelf life and reconstituted stability. And purity.\n\nA purity figure carries very little information here, for two compounding reasons. For a deliberate mixture the main chromatographic peak is only one intended component, so a percentage quoted without identifying which peak it describes cannot be interpreted. And with one component's molecular identity open by a factor of 5.6, there is no settled reference against which to assess any peak at all.\n\nWhat this product needs is identity first and quantitation second. Mass spectrometry resolves the TB-500 question unambiguously, separating approximately 4963 from approximately 889, and would also distinguish the acetylated fragment from the unacetylated one at 847.0, a 42-unit difference. Quantitative HPLC against reference standards for each component would then establish the amounts. Neither has been applied to this lot by Heramino, which has not performed independent laboratory testing, manufacturing validation or primary research on this product beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "Research Use Only, and Prohibition in Sport",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nNeither component is approved anywhere. Neither BPC-157 nor TB-500 is an approved medicine in any jurisdiction, for any indication, and the combination is not approved either. There is no approved labelling, no established dosing and no post-marketing surveillance for any part of it. No completed clinical trial result has been published for BPC-157, and the one identifiable registered trial has no posted results and an unknown status.\n\nTB-500 and thymosin beta-4 are prohibited in sport under section S2 of the WADA Prohibited List, as set out in the USADA athlete advisory. That prohibition applies at all times, in and out of competition, and it covers both names and therefore both of the substances either could denote. Inclusion in a blend changes nothing. An athlete subject to anti-doping rules who uses this product is exposed to sanctions under the applicable code, and because the identity and quantity of the TB-500 component are both unverified, that exposure cannot be assessed in advance at all.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The 1 mg figure in the trial description above is a reported study parameter for a different, oral formulation of one component, not an instruction.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is in this blend?",
        "answer": "BPC-157 and TB-500, two peptides associated with repair and recovery research, combined in a single vial. Component evidence is documented on the individual BPC-157 and TB-500 pages in this catalogue and is deliberately not restated here, so that evidence for the parts is not mistaken for evidence about the whole."
      },
      {
        "question": "Which TB-500 entity is present?",
        "answer": "Unverified, and this is recorded as the primary blocking issue. Full-length thymosin beta-4 is CID 16132341 via CAS 77591-33-4 at approximately 4963 Da; the acetylated fragment Ac-LKKTETQ is CID 62707662 via CAS 885340-08-9 at 889.0 Da. The two differ by roughly 5.6-fold in mass."
      },
      {
        "question": "Why do name lookups fail for that component?",
        "answer": "Because PubChem holds no record under TB-500, Ac-LKKTETQ or thymosin beta 4 (17-23). CAS-based lookups succeed where name-based ones return nothing. The arithmetic self-confirms: unacetylated LKKTETQ is CID 10169788 at 847.0, and 889.0 minus 847.0 is exactly 42.0, the mass of one acetyl group."
      },
      {
        "question": "How much of each component is present?",
        "answer": "Not supplied. Whether each stated mass refers to that component individually, and whether the actual content matches, is unverified. Combined with the 5.6-fold identity uncertainty on one component, the molar composition of this blend is unknown by a wide margin before the ratio question is even reached."
      },
      {
        "question": "Why is the identity gap worse than a usual blend caveat?",
        "answer": "Because it sits upstream of attribution. The ordinary complaint about a mixture is that it limits what an effect can be attributed to. Here the material itself is not sufficiently specified for a result to mean anything beyond that particular vial, which is a more fundamental problem."
      },
      {
        "question": "Could a result from this product be published reproducibly?",
        "answer": "Not meaningfully. A report could not state which TB-500 entity was used or at what molar quantity, so another laboratory could not repeat the experiment, and the original experimenters could not repeat it themselves except from the same vial. An experiment that cannot be specified cannot be replicated, and replication is what makes a result evidence."
      },
      {
        "question": "Is there evidence for the combination?",
        "answer": "No evidence for the combination as distinct from the components was identified. Two compounds together may be additive, synergistic, antagonistic or interacting in ways none of those words captures, and which applies is settled by studying the combination against its components. No such study exists."
      },
      {
        "question": "Are the two components chemically compatible?",
        "answer": "Unverified. No stability study for the combination is supplied. For a mixture, stability concerns each component separately and also whether either affects the other in the solid state or in solution, and nothing available here addresses the second question."
      },
      {
        "question": "What is known about the BPC-157 component clinically?",
        "answer": "Little. It appeared under the designation PL-14736 in inflammatory bowel disease work (PMID 15777950), and one registered trial is identifiable: NCT02637284, a phase I study of oral PCO-02 containing 1 mg BPC-157 in 42 healthy volunteers, completion March 2016, with status unknown and no results posted."
      },
      {
        "question": "Is this blend banned in sport?",
        "answer": "A component of it is. TB-500 and thymosin beta-4 are prohibited under section S2 of the WADA Prohibited List per the USADA advisory, at all times, in and out of competition, covering both names and both substances either could denote. Because the component's identity and quantity are unverified, the exposure cannot be assessed in advance."
      }
    ],
    "keywords": {
      "primary": "BPC-157 TB-500 blend",
      "secondary": [
        "BPC-157 and TB-500",
        "BPC-157 TB-500 stack",
        "BPC-157 TB-500 5mg",
        "peptide healing blend",
        "BPC-157 TB-500 ratio"
      ],
      "longTail": [
        "what is BPC-157 TB-500 blend",
        "should BPC-157 and TB-500 be combined",
        "BPC-157 TB-500 blend evidence",
        "is TB-500 in the blend the fragment or full protein",
        "BPC-157 TB-500 blend molecular weight",
        "BPC-157 TB-500 blend molar ratio",
        "is BPC-157 TB-500 banned WADA",
        "BPC-157 TB-500 blend certificate of analysis",
        "why buy peptides separately not blended",
        "BPC-157 TB-500 combination study"
      ],
      "intent": "Informational. The searcher wants to know what is in the blend, whether combining is justified, and what evidence exists for the combination."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "WHICH TB-500 ENTITY IS PRESENT - full-length thymosin beta-4 (approx 4963 Da) or the Ac-LKKTETQ fragment (approx 889 Da). Primary blocking issue, inherited from the TB-500 component.",
      "Per-component quantitation - whether each stated mass refers to that component individually, and whether the actual content matches, is not supplied",
      "Whether the two components are chemically compatible in a single vial over time - no stability study supplied for the combination",
      "Any evidence for the COMBINATION as distinct from the components - none identified"
    ]
  },
  cagrilintide: {
    "shortDescription": "Cagrilintide, also known as AM833, is an investigational long-acting amylin analogue. PubChem records it as CID 171397054, formula C194H312N54O59S2, molecular weight 4409, CAS 1415456-99-3. It is studied in obesity, including in combination with semaglutide. Supplied as a solid for laboratory research use only. It is investigational and not approved in any jurisdiction.",
    "productDetailsTitle": "An Amylin Analogue Built for Duration",
    "productDetailsDescription": "Cagrilintide, originally designated AM833, is a synthetic analogue of amylin. PubChem records it as CID 171397054, formula C194H312N54O59S2, molecular weight 4409, CAS 1415456-99-3. At that mass it is a substantial peptide, several times the size of most compounds in this catalogue, and the formula carries two sulfur atoms, from a cysteine pair that forms a disulfide bridge in the native hormone's structure.\n\nAmylin is a 37-residue hormone co-secreted with insulin by pancreatic beta cells, with roles in satiety signalling and gastric emptying. Native human amylin has a well-documented practical problem: it aggregates readily, forming amyloid fibrils, which makes the unmodified hormone difficult to formulate and short-lived. Analogue design in this area is therefore substantially about solving aggregation and duration rather than about finding new activity.\n\nThat framing explains the structural features of this molecule. The descriptor long-acting is not marketing shorthand; it names the design objective. A compound in this class is engineered for an extended duration of action compared with the native hormone, which is what makes a dosing interval measured in days rather than minutes conceivable at all. The molecular weight of 4409, well above the roughly 3900 of native amylin, is consistent with substantial modification.\n\nTwo analytical consequences follow. The disulfide bridge implied by the two sulfur atoms can be reduced, and reduction shifts the mass by two units out of 4409, a fractional change of less than one part in two thousand. Resolving that requires a well-calibrated instrument, and bridge integrity is worth confirming where conformation matters. Separately, a peptide of this size and modification pattern has many more possible closely related impurities than a tripeptide does, so a purity figure for a compound like this carries more weight than for a small molecule, and its absence carries more too.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 5 mg and 10 mg quantities. That is a fill mass rather than a statement of peptide content; salt form and counter-ion content are not characterised here. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "Receptor Pharmacology, the Combination Strategy and the Lean Mass Question",
    "researchFocusDescription": "The published material compiled for this product is preclinical pharmacology and review literature. There is no completed clinical trial result among the references here, and the compound is investigational.\n\nThe most compound-specific source is a study in the Journal of Pharmacology and Experimental Therapeutics (PMID 33727283), which characterised AM833 across twenty-five endpoints against six selective and non-selective agonists. The design is worth noting for its own sake: profiling a candidate across that many endpoints alongside both selective and non-selective comparators is how receptor selectivity is actually established, as opposed to asserted. Amylin signals through calcitonin receptor complexes with receptor activity-modifying proteins, and selectivity among those complexes is not a trivial question, which is why a comparison of this breadth is the appropriate experiment.\n\nThe therapeutic rationale appears in a review in the Journal of Obesity and Metabolic Syndrome (PMID 34929674) on amylin as a future obesity treatment. Amylin's satiety and gastric-emptying effects operate through pathways distinct from the incretin axis, which is the premise behind combining the two.\n\nThat combination is where this compound is most visible in the development landscape. A review in the International Journal of Obesity (PMID 38302593) covers the obesity pipeline including CagriSema, the GLP-1 and amylin combination pairing this compound with semaglutide. The logic is additive mechanisms: two different satiety-relevant pathways engaged at once. Readers should note that a review describing a pipeline is reporting what is being developed, not what has been shown to work.\n\nOne further reference raises a question that deserves more attention than it usually gets. A paper in Diabetes Care (PMID 38687506) addresses incretin pharmacotherapy and lean mass. Substantial weight reduction is not automatically favourable in composition terms: if a meaningful share of the loss is lean tissue rather than fat, the metabolic consequences differ from what a weight figure alone suggests. For any compound in this class, what was lost is a separate question from how much, and a trial reporting only total weight change has not answered it.\n\nNo human trial outcome for cagrilintide appears among the references compiled for this page. Heramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFive properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. And sterility and endotoxin content, which are not established for research material and are not claimed here.\n\nThat last point carries more weight for a peptide of this size than the phrase might suggest. Research material is not manufactured under pharmaceutical quality systems, is not released against a compendial monograph, and is not tested for sterility or bacterial endotoxin unless a certificate says so. Nothing on this page should be read as asserting any of those properties.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present and, at sufficient resolution, the oxidation state of the disulfide bridge; reverse-phase HPLC with UV detection gives a purity profile against the main peak.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nCagrilintide is investigational and not approved in any jurisdiction, for any indication. Investigational means a compound is under study, which is the opposite of a compound whose safety and effectiveness have been established. There is no approved labelling, no established dosing and no post-marketing surveillance. Clinical studies of compounds in this class are conducted under regulatory oversight with clinical monitoring; this material is not supplied for any such purpose.\n\nNo regulator, the FDA included, has approved it, and the references gathered for this page hold no human trial outcome for the compound. Obesity and metabolic disease are conditions requiring clinical care, and approved medicines exist for them.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published research; it is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is cagrilintide?",
        "answer": "An investigational long-acting amylin analogue, originally designated AM833. PubChem records it as CID 171397054, formula C194H312N54O59S2, molecular weight 4409, CAS 1415456-99-3. It is studied in obesity, including in combination with semaglutide, and is not approved in any jurisdiction."
      },
      {
        "question": "What is amylin?",
        "answer": "A 37-residue hormone co-secreted with insulin by pancreatic beta cells, with roles in satiety signalling and gastric emptying. Native human amylin aggregates readily into amyloid fibrils, which makes the unmodified hormone difficult to formulate and short-lived. Analogue design in this area is largely about solving aggregation and duration."
      },
      {
        "question": "What does long-acting mean here?",
        "answer": "It names the design objective rather than a marketing claim. The molecule is engineered for an extended duration of action compared with the native hormone, which is what makes a dosing interval measured in days rather than minutes conceivable. The molecular weight of 4409, above native amylin's roughly 3900, is consistent with substantial modification."
      },
      {
        "question": "What does the receptor pharmacology study show?",
        "answer": "A study in the Journal of Pharmacology and Experimental Therapeutics (PMID 33727283) profiled AM833 across twenty-five endpoints against six selective and non-selective agonists. That breadth is how receptor selectivity is established rather than asserted, which matters because amylin signals through calcitonin receptor complexes with receptor activity-modifying proteins and selectivity among them is not trivial."
      },
      {
        "question": "What is CagriSema?",
        "answer": "The combination of this compound with semaglutide, covered in a review of the obesity pipeline in the International Journal of Obesity (PMID 38302593). The rationale is additive mechanisms, since amylin's satiety and gastric-emptying pathways are distinct from the incretin axis. A review describing a pipeline reports what is being developed, not what has been shown to work."
      },
      {
        "question": "Why does lean mass come up?",
        "answer": "Because what is lost is a separate question from how much. A paper in Diabetes Care (PMID 38687506) addresses incretin pharmacotherapy and lean mass. If a meaningful share of weight reduction is lean tissue rather than fat, the metabolic consequences differ from what a weight figure alone implies, and a trial reporting only total weight change has not addressed it."
      },
      {
        "question": "Is there any human trial result for cagrilintide?",
        "answer": "No human trial outcome for it appears among the references compiled for this page. The compound is investigational, which means it is under study rather than established. The available sources are preclinical receptor pharmacology and review literature on amylin and on the obesity development pipeline."
      },
      {
        "question": "Why do the two sulfur atoms matter?",
        "answer": "They come from a cysteine pair forming a disulfide bridge. Reduction of that bridge shifts the mass by two units out of 4409, less than one part in two thousand, so resolving it requires a well-calibrated instrument. Where the three-dimensional arrangement matters to an experiment, bridge integrity is worth confirming directly."
      },
      {
        "question": "Is this material sterile?",
        "answer": "No sterility or endotoxin claim is made, and both are recorded as unverified. Research material is not manufactured under pharmaceutical quality systems, is not released against a compendial monograph, and is not tested for sterility or bacterial endotoxin unless a lot certificate states otherwise. No certificate is supplied with this listing."
      },
      {
        "question": "Why does purity matter more for a peptide this size?",
        "answer": "Because a 4409-dalton modified peptide has far more possible closely related impurities than a small molecule does: truncations, deletions, incomplete modifications and oxidation products that a short sequence simply cannot generate. A purity figure therefore carries more information for a compound like this, and its absence carries more too."
      }
    ],
    "keywords": {
      "primary": "cagrilintide",
      "secondary": [
        "AM833",
        "amylin analogue",
        "cagrilintide research peptide",
        "cagrilintide molecular weight",
        "long-acting amylin agonist",
        "amylin receptor agonist"
      ],
      "longTail": [
        "what is cagrilintide",
        "cagrilintide AM833 molecular formula",
        "cagrilintide vs pramlintide",
        "is cagrilintide FDA approved",
        "amylin receptor calcitonin receptor difference",
        "cagrilintide CAS 1415456-99-3",
        "what is an amylin analogue",
        "cagrilintide and semaglutide combination",
        "does cagrilintide aggregate",
        "cagrilintide certificate of analysis"
      ],
      "intent": "Informational-commercial. The searcher wants to establish what cagrilintide is, how it differs from pramlintide and from incretin agonists, and how mature the evidence is."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Sterility and endotoxin content - not established for research material"
    ]
  },
  "cjc-1295-ipamorelin": {
    "shortDescription": "This is a two-component blend pairing CJC-1295 with ipamorelin in a single vial. The product name does not state which CJC-1295 variant is present, with DAC or without, and the two differ materially in pharmacology. Per-component quantity and ratio are supplier-specified rather than measured. Supplied as a solid for laboratory research use only. Neither component is an approved medicine and both are prohibited in sport.",
    "productDetailsTitle": "Two Pathways in One Vial, and an Unstated Variant",
    "productDetailsDescription": "This product combines two compounds that act on growth hormone release through different receptors. CJC-1295 is a growth hormone releasing factor analogue acting at the GHRH receptor. Ipamorelin is a pentapeptide agonist at the ghrelin receptor GHS-R1a, catalogued as PubChem CID 9831659, formula C38H49N9O5, molecular weight 711.9, CAS 170851-70-4. The rationale for pairing them is that two distinct pathways converging on the same pituitary output might produce a different response than either alone.\n\nThe immediate problem is that the product name does not identify one of its own components. CJC-1295 exists in two versions. The DAC-bearing compound is catalogued as PubChem CID 91971820, formula C165H269N47O46, molecular weight 3647.2, CAS 446262-90-4, and carries a drug affinity complex modification that binds reversibly to serum albumin, greatly extending its circulating half-life. The version without DAC has no PubChem record at all, no established formula, mass or CAS number, and a name search for it returns sermorelin, a different compound.\n\nWhich of those is in this vial is not stated, and it is recorded as unverified. The difference is not incremental. One version produces sustained stimulation of the GHRH receptor over an extended period; the other produces a brief pulse. Paired with a secretagogue, those are two different experiments. A reader cannot reason about this blend's pharmacology at all without resolving it, and the name does not permit that.\n\nThe quantitative picture is similarly open. Per-component quantity and ratio within the vial are supplier-specified rather than measured. Whether a paired designation such as the one in this catalogue listing refers to each component separately or to a combined total is also unverified. Those two readings differ by a factor of two in the amount of each compound present, which is not a detail that can be set aside.\n\nA blend compounds the usual gaps rather than adding one of its own. Salt form and counter-ion content are unverified, peptide content against fill mass is unverified, and no product-specific stability study exists, so no shelf life or solution stability is claimed. For a mixture, stability is additionally a question about each component and about whether either affects the other, and nothing here addresses that. The solid is hygroscopic, so a sealed vial should reach room temperature before opening.",
    "researchFocusTitle": "Why a Blend Is Harder to Draw Conclusions From",
    "researchFocusDescription": "No study of this combination appears among the references compiled for this page. What exists is literature on each pathway separately, and the gap between that and a blend is the central methodological point.\n\nOn the releasing-factor side, a review in Expert Opinion on Investigational Drugs (PMID 19243281) sets out the rationale for GRF analogues against recombinant human growth hormone: stimulating endogenous release preserves pulsatility and feedback regulation that administered hormone does not. Tesamorelin, reviewed in Annals of Pharmacotherapy (PMID 22298602), is the one approved compound in that family, with phase 3 evidence for a defined indication.\n\nOn the secretagogue side, work in the Annals of the New York Academy of Sciences (PMID 18056963) reports that MK-0677, a different GHS-R1a agonist, restored episodic growth hormone release amplitude in elderly subjects. A review in Endocrine Development (PMID 28873385) addresses ghrelin and growth, and work in Neuropeptides (PMID 33333485) surveys the breadth of the ghrelin and GHS-R1a system, including endoplasmic reticulum stress, oxidative stress and autophagy.\n\nNone of that is evidence about this product. Two separate issues stand in the way, and they are worth keeping distinct.\n\nThe first is combination pharmacology. Two compounds acting through different receptors on the same output may be additive, more than additive, less than additive, or interacting in some way none of those words describes. Which of those applies is an empirical question answered by studying the combination, and no such study appears here. The common assumption that effects simply add is an assumption.\n\nThe second is experimental design, and it is the practical one. An experiment using a fixed blend cannot attribute an observed effect to either component. To know what is doing what, each compound has to be available separately so that single-agent arms can run alongside the combination. A blend at a fixed ratio forecloses that: whatever is observed, the design cannot say whether the GRF analogue, the secretagogue, or their interaction produced it. Where mechanism matters, separate compounds at known quantities are the better starting point, and both are available individually in this catalogue.\n\nAdd the unresolved variant question and a third layer appears. Even a careful combination study on this material would not be interpretable or reproducible without establishing which CJC-1295 is present, because the DAC and non-DAC versions produce different exposure profiles.\n\nHeramino has not conducted research on this product, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status: More Gaps Than a Single Compound",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSeven properties are unverified. Which CJC-1295 variant is present, with DAC or without, which is not stated by the product name and materially changes the pharmacology. Per-component quantity and ratio within the vial, which are supplier-specified rather than measured. Whether a paired milligram designation refers to each component separately or to a combined total. Salt form and counter-ion content. Peptide content against fill mass. Product-specific stability, shelf life and reconstituted stability. And purity.\n\nA purity figure means something different for a blend than for a single compound, and the difference is easy to miss. For one substance it describes how much of the sample is the intended molecule. For a deliberate mixture, the main chromatographic peak is only one of the intended components, so a figure quoted without reference to which peak it describes is close to uninterpretable. What a blend actually needs is per-component quantification: how much of each compound is present, confirmed by measurement rather than taken from a supplier statement.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this product beyond what appears on a published lot certificate. Mass spectrometry would identify which components are present and resolve the variant question; quantitative HPLC against reference standards for each compound would establish the ratio.",
    "complianceNoticeTitle": "Research Use Only, and Prohibition in Sport",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nNeither component is an approved medicine. Neither CJC-1295 in either version nor ipamorelin is approved in any jurisdiction, for any indication, and the combination is not approved anywhere either. No growth hormone secretagogue is approved for treating adult-onset or childhood-onset growth hormone deficiency, and the sermorelin products that once held approvals in this family had their applications withdrawn in 2006 and 2008.\n\nBoth components are prohibited in sport. Athletes subject to anti-doping rules should treat growth hormone secretagogues and releasing factors as restricted substances, with sanctions available under the applicable anti-doping code independently of any other legal position. A blend does not change that for either substance in it.\n\nGrowth hormone deficiency is a diagnosable endocrine condition requiring clinical assessment, and approved treatments for it exist. Nothing on this page should be read as suggesting this material is an alternative to them.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published literature on two compound classes; it is educational content, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is in this blend?",
        "answer": "Two compounds that raise growth hormone release through different receptors: CJC-1295, a growth hormone releasing factor analogue acting at the GHRH receptor, and ipamorelin, a pentapeptide agonist at the ghrelin receptor GHS-R1a, catalogued as PubChem CID 9831659, molecular weight 711.9, CAS 170851-70-4."
      },
      {
        "question": "Which CJC-1295 variant does it contain?",
        "answer": "Not stated, and this is the most consequential gap on the page. The DAC-bearing compound is catalogued as CID 91971820, molecular weight 3647.2, CAS 446262-90-4, and is long-acting through reversible albumin binding. The version without DAC has no chemical record at all and is short-acting. Which is present here is recorded as unverified."
      },
      {
        "question": "Why does the variant matter so much?",
        "answer": "Because the two implement opposite exposure profiles. One produces sustained stimulation of the GHRH receptor over an extended period, the other a brief pulse. Paired with a secretagogue those are two different experiments, and the pharmacology of this blend cannot be reasoned about at all until the question is resolved."
      },
      {
        "question": "How much of each component is in the vial?",
        "answer": "Per-component quantity and ratio are supplier-specified rather than measured, and that is recorded as unverified. It is also unverified whether a paired milligram designation refers to each component separately or to a combined total, and those two readings differ by a factor of two in the amount of each compound present."
      },
      {
        "question": "Is there research on this combination?",
        "answer": "No study of the combination appears among the references compiled for this page. What exists is literature on each pathway separately: the GRF analogue rationale (PMID 19243281), tesamorelin as the approved comparator (PMID 22298602), and GHS-R1a work including the MK-0677 result in elderly subjects (PMID 18056963)."
      },
      {
        "question": "Do the effects of two components simply add?",
        "answer": "That is an assumption rather than a finding. Two compounds acting through different receptors on the same output may be additive, more than additive, less than additive, or interacting in ways none of those words captures. Which applies is answered by studying the combination, and no such study appears here."
      },
      {
        "question": "Why might separate compounds be better for research?",
        "answer": "Because a fixed blend cannot attribute an effect to either component. Establishing what is doing what needs single-agent arms running alongside the combination, which requires each compound separately at known quantities. A fixed ratio forecloses that design, and both components are available individually in this catalogue."
      },
      {
        "question": "What does a purity figure mean for a blend?",
        "answer": "Less than for a single compound. For one substance a purity percentage describes how much of the sample is the intended molecule. For a deliberate mixture the main chromatographic peak is only one intended component, so a figure quoted without saying which peak it describes is close to uninterpretable. What a blend needs is per-component quantification."
      },
      {
        "question": "Is stability different for a mixture?",
        "answer": "It has an extra dimension. For a single compound, stability concerns that compound. For a mixture it concerns each component and also whether either affects the other in the solid state or in solution. No product-specific stability study exists for this material, so neither question is addressed and no shelf life or solution stability is claimed."
      },
      {
        "question": "Are these components banned in sport?",
        "answer": "Yes, both. Growth hormone secretagogues and releasing factors are prohibited substances, and combining them in one vial changes nothing about that for either. Athletes subject to anti-doping rules face sanctions under the applicable anti-doping code independently of any other legal position."
      }
    ],
    "keywords": {
      "primary": "CJC-1295 Ipamorelin",
      "secondary": [
        "CJC-1295 ipamorelin blend",
        "GHRH GHS-R1a combination",
        "peptide blend growth hormone",
        "CJC-1295 ipamorelin 5mg",
        "two component peptide preparation"
      ],
      "longTail": [
        "what is CJC-1295 ipamorelin blend",
        "does CJC-1295 ipamorelin use DAC",
        "why combine CJC-1295 and ipamorelin",
        "CJC-1295 ipamorelin molecular weight",
        "is there evidence for CJC-1295 ipamorelin",
        "blend certificate of analysis per component",
        "CJC-1295 ipamorelin ratio",
        "GHRH plus GHRP combination rationale",
        "CJC-1295 ipamorelin vs separate components",
        "is CJC-1295 ipamorelin approved"
      ],
      "intent": "Informational. The searcher wants to know what is actually in the blend, which CJC-1295 variant it uses, and whether combining the classes is justified."
    },
    "unverified": [
      "WHICH CJC-1295 VARIANT - with DAC or without - is present. Not stated by the product name. Materially changes the pharmacology.",
      "Per-component quantity and ratio within the vial - supplier-specified, not measured",
      "Whether the 5mg/5mg designation refers to each component separately or to a combined total",
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim"
    ]
  },
  "cjc-1295-no-dac": {
    "shortDescription": "CJC-1295 without DAC, also called modified GRF (1-29), is a growth hormone releasing factor analogue for which no chemical identity record was found. PubChem returns no CID for either name, and a name query falls back to sermorelin, which is a different compound. No molecular formula, molecular weight or CAS number is asserted on this page because none is established. Supplied as a solid for laboratory research use only. Not approved in any jurisdiction and prohibited in sport.",
    "productDetailsTitle": "A Product Name Without a Chemical Record Behind It",
    "productDetailsDescription": "This page has to begin with an absence. For most compounds in this catalogue a verified identity record anchors everything else: a formula, a mass, a CAS number. For CJC-1295 without DAC there is no such record, and rather than fill the gap with plausible-looking numbers this page states none.\n\nA PubChem query returns no CID for CJC-1295 without DAC and none for modified GRF (1-29). What it does return is more troublesome than nothing. A name query for the product falls back to sermorelin: CID 16132413, formula C149H246N44O42S, molecular weight 3357.9, CAS 86168-78-7. Sermorelin is not this compound. Anyone verifying this product by searching its name in a chemical database will be handed a confident record for a different substance, and a certificate quoting sermorelin's formula or mass for a product labelled CJC-1295 no DAC has not identified what is in the vial.\n\nThe underlying chemistry explains why the gap exists. Sermorelin is GRF (1-29), the first twenty-nine residues of growth hormone releasing hormone. Modified GRF (1-29) is that sequence with amino-acid substitutions intended to resist enzymatic degradation. But which specific substitutions the supplied material carries is not stated by any public source, and without knowing them there is no sequence, and without a sequence there is no formula. The uncertainty is not clerical; it goes to what the molecule is.\n\nThat leads to the practical question. Whether supplied material is modified GRF (1-29) or plain sermorelin must be confirmed analytically. The two are closely related, and substitutions of the kind described would shift the mass by a modest amount, so a reasonably resolved mass measurement distinguishes them while a purity percentage does not. Where the distinction matters, it should be measured.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 5 mg and 10 mg quantities. That is a fill mass, and because no molecular weight is established for this product it cannot be converted into a molar quantity at all. Salt form and peptide content against fill mass are also unverified. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "The GRF Analogue Rationale, and What DAC Changes",
    "researchFocusDescription": "No published study of this specific material was identified, so what follows is about the class it belongs to, which is the honest framing.\n\nThe rationale for growth hormone releasing factor analogues is set out in a review in Expert Opinion on Investigational Drugs (PMID 19243281). The argument is that stimulating the pituitary to release its own growth hormone differs from administering recombinant human growth hormone directly. Endogenous release is pulsatile and subject to feedback regulation; exogenous hormone is neither. Whether that difference produces a clinical advantage is the question such analogues were developed to answer, and it remains the most interesting question about the class.\n\nThere is one approved compound in this family, and it is useful as a reference point. Tesamorelin, reviewed in Annals of Pharmacotherapy (PMID 22298602), is an approved GRF analogue. Its existence shows the approach can clear a regulatory bar for a defined indication; it does not transfer to unapproved analogues, which have not been through that process.\n\nThe designation without DAC is the defining feature of this product and is worth understanding precisely. DAC stands for drug affinity complex, a modification that allows the peptide to bind reversibly to serum albumin after administration, greatly extending its circulating half-life. The DAC-bearing compound is a distinct, catalogued substance: PubChem CID 91971820, formula C165H269N47O46, molecular weight 3647.2, CAS 446262-90-4. Removing DAC removes that half-life extension.\n\nThat is a substantial pharmacological difference, not a formulation detail. A short-acting GRF analogue produces a brief pulse of releasing-factor activity; a long-acting one produces sustained elevation. Given that pulsatility is the stated rationale for the whole approach, the two versions implement opposite strategies while sharing a name, and literature or reasoning about one does not apply to the other.\n\nBroader context on the growth hormone secretagogue system is available in work on GHS-R1a agonists and episodic GH release (PMID 18056963) and on the breadth of the ghrelin and GHS-R1a system (PMID 33333485). Those concern a different receptor pathway from GRF analogues; they are relevant background on growth hormone regulation rather than evidence about this compound.\n\nNo human trial result for this material appears among the references compiled for this page. Heramino has not conducted research on it, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status: Identity Is the First Gap",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSeven properties are unverified, and the first is more fundamental than the others. The exact chemical identity: molecular formula, molecular weight and CAS number are not established, and none is asserted on this page. Which specific amino-acid substitutions the supplied material carries, not stated by any public source. Whether supplied material is modified GRF (1-29) or plain sermorelin, which must be confirmed analytically. Salt form and counter-ion content. Peptide content against fill mass. Product-specific stability, shelf life and reconstituted stability. And purity.\n\nWith no established molecular weight, a purity percentage on this product would describe how much of a sample is its main chromatographic peak without anyone being able to say what that peak is. Mass spectrometry is the measurement that carries information here, and it would also distinguish a modified sequence from plain sermorelin. Heramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "Research Use Only, and Prohibition in Sport",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nThis compound is not approved as a medicine in any jurisdiction, for any indication. There is no approved labelling, no established dosing and no post-marketing surveillance. It is also prohibited in sport, and athletes subject to anti-doping rules should treat growth hormone secretagogues and releasing factors as restricted substances carrying sanctions under the applicable anti-doping code independently of any other legal position.\n\nThere is a further consideration specific to this product. Its chemical identity is not established, so a purchaser cannot know from any public source what substance they have. That is a material limitation for research use and would be an unacceptable one for any other purpose.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published literature on a compound class; it is educational content, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is CJC-1295 without DAC?",
        "answer": "A growth hormone releasing factor analogue, also called modified GRF (1-29), understood to be the first twenty-nine residues of growth hormone releasing hormone with substitutions intended to resist enzymatic degradation. Which substitutions the supplied material carries is not stated by any public source."
      },
      {
        "question": "Why is no molecular weight given?",
        "answer": "Because none is established. PubChem returns no CID for CJC-1295 without DAC or for modified GRF (1-29), and without a stated sequence there is no formula and therefore no mass. Rather than present a plausible-looking figure from an unverified source, this page asserts no formula, mass or CAS number."
      },
      {
        "question": "What happens if I search the name in a chemical database?",
        "answer": "Something worse than nothing. A name query falls back to sermorelin: CID 16132413, formula C149H246N44O42S, molecular weight 3357.9, CAS 86168-78-7. Sermorelin is a different compound. Anyone verifying this product by name will be handed a confident record for the wrong substance."
      },
      {
        "question": "Could this material just be sermorelin?",
        "answer": "That cannot be ruled out from available information, and it is recorded as unverified: whether the supplied material is modified GRF (1-29) or plain sermorelin must be confirmed analytically. Substitutions of the kind described would shift the mass modestly, so a reasonably resolved mass measurement distinguishes them while a purity figure does not."
      },
      {
        "question": "What does DAC mean and why does its absence matter?",
        "answer": "DAC stands for drug affinity complex, a modification allowing reversible binding to serum albumin that greatly extends circulating half-life. Removing it removes that extension. A short-acting analogue produces a brief pulse of activity while a long-acting one produces sustained elevation, so the two versions implement opposite strategies under one name."
      },
      {
        "question": "Is the DAC version a different substance?",
        "answer": "Yes, and unlike this one it is catalogued: PubChem CID 91971820, formula C165H269N47O46, molecular weight 3647.2, CAS 446262-90-4. It is a distinct chemical entity with its own identifiers, so literature or reasoning about the DAC-bearing compound does not transfer to this one."
      },
      {
        "question": "Why would anyone want a releasing factor rather than growth hormone itself?",
        "answer": "Because the pattern of exposure differs. A review in Expert Opinion on Investigational Drugs (PMID 19243281) sets out the rationale: stimulating the pituitary to release its own hormone produces pulsatile, feedback-regulated release, whereas administering recombinant human growth hormone does not. Whether that yields a clinical advantage is the question the class was developed to answer."
      },
      {
        "question": "Is any compound in this class approved?",
        "answer": "Tesamorelin is an approved GRF analogue, reviewed in Annals of Pharmacotherapy (PMID 22298602). That shows the approach can clear a regulatory bar for a defined indication. It says nothing about unapproved analogues, which have not been through that process, and this compound is not approved in any jurisdiction."
      },
      {
        "question": "Can I calculate a molar concentration from the vial label?",
        "answer": "No. The 5 mg and 10 mg figures are fill masses, and with no established molecular weight for this product there is no conversion available at all. Salt form and peptide content against fill mass are also unverified, so even a known mass would not settle it. The molecular weight would have to be established analytically first."
      },
      {
        "question": "Is it banned in sport?",
        "answer": "Yes. This compound is prohibited in sport. Athletes subject to anti-doping rules should treat growth hormone secretagogues and releasing factors as restricted substances, with sanctions available under the applicable anti-doping code independently of any other legal position."
      }
    ],
    "keywords": {
      "primary": "CJC-1295 No DAC",
      "secondary": [
        "modified GRF 1-29",
        "CJC-1295 without DAC",
        "GHRH analogue",
        "mod GRF 1-29",
        "CJC-1295 no DAC peptide"
      ],
      "longTail": [
        "what is CJC-1295 no DAC",
        "is CJC-1295 no DAC the same as sermorelin",
        "modified GRF 1-29 molecular weight",
        "CJC-1295 with DAC vs without DAC",
        "what does modified mean in modified GRF 1-29",
        "CJC-1295 no DAC CAS number",
        "how to verify modified GRF 1-29 identity",
        "mod GRF 1-29 vs sermorelin mass",
        "is CJC-1295 no DAC approved",
        "CJC-1295 no DAC certificate of analysis"
      ],
      "intent": "Informational. The searcher wants to know what modified GRF 1-29 actually is and how it differs from sermorelin and the DAC version."
    },
    "unverified": [
      "EXACT CHEMICAL IDENTITY - molecular formula, molecular weight and CAS number are NOT ESTABLISHED. None asserted on this page.",
      "Which specific amino-acid substitutions the supplied material carries - not stated by any public source",
      "Whether supplied material is modified GRF 1-29 or plain sermorelin - MUST be confirmed analytically",
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim"
    ]
  },
  "cjc-1295-with-dac": {
    "shortDescription": "CJC-1295 with DAC is a growth hormone releasing factor analogue bearing a drug affinity complex modification that binds reversibly to serum albumin. PubChem records it as CID 91971820, formula C165H269N47O46, molecular weight 3647.2, CAS 446262-90-4. Supplied as a solid for laboratory research use only. It is not approved in any jurisdiction and is prohibited in sport.",
    "productDetailsTitle": "The Albumin-Binding Modification and What It Is For",
    "productDetailsDescription": "CJC-1295 with DAC is a growth hormone releasing factor analogue with a specific engineering feature. PubChem records it as CID 91971820, formula C165H269N47O46, molecular weight 3647.2, CAS 446262-90-4. Unlike the version sold without DAC, this compound has a proper chemical record, which makes it the better-characterised of the pair by a considerable margin.\n\nDAC stands for drug affinity complex. It is a modification that allows the peptide to form a reversible covalent link with serum albumin after administration. Albumin is the most abundant protein in plasma and has a long residence time, so a molecule that attaches to it inherits something of that longevity. The purpose is pharmacokinetic: a peptide that would otherwise be cleared or degraded within minutes persists for far longer.\n\nThat sits in an interesting tension with the rationale for the whole class. The argument for GRF analogues over recombinant growth hormone, set out in Expert Opinion on Investigational Drugs (PMID 19243281), rests partly on the pulsatile, feedback-regulated nature of endogenous release as against the flat exposure of administered hormone. A long-acting releasing factor produces sustained stimulation of the pituitary rather than pulses. Whether that preserves the advantage the class was built on, or converts a pulsatile strategy into a continuous one, is a real pharmacological question and not one this page can settle. It is, though, the question a researcher comparing the DAC and non-DAC versions should be designing around.\n\nThe formula contains no sulfur, so there are no cysteine residues and no disulfide bridge, which removes a common source of analytical ambiguity. The compound is nonetheless a large modified peptide, and a molecule of this size and complexity admits many closely related impurities, which is why a purity figure matters here and why its absence matters too.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 5 mg and 10 mg quantities. That is a fill mass rather than a statement of peptide content; salt form and counter-ion content are not characterised here and both affect molar calculations. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "A Class With One Approval, Two Withdrawals and No Approved Secretagogue",
    "researchFocusDescription": "The regulatory history of this compound class is more informative than the thin literature on this specific molecule, and it is worth setting out because it is rarely mentioned.\n\nFDA records and Pharmacy Compounding Advisory Committee briefing material document two withdrawals: the new drug applications for Geref Diagnostic and Geref Pediatric were withdrawn in 2008 and 2006 respectively. Those were sermorelin products, the plain GRF (1-29) peptide, approved and then taken off the market. The same material states that no growth hormone secretagogue is approved for treating adult-onset or childhood-onset growth hormone deficiency.\n\nThat combination deserves attention. Products in this family reached approval, were marketed, and were withdrawn; and as things stand no secretagogue holds an approval for the deficiency indications these compounds are most often discussed in connection with. A withdrawal can follow from commercial decisions, from manufacturing issues, or from safety or efficacy concerns, and the records available here do not distinguish between those. What they do establish is that the regulatory path for this class has been tried and has not ended in a standing approval for growth hormone deficiency.\n\nThere is one approval in the broader family. Tesamorelin, reviewed in Annals of Pharmacotherapy (PMID 22298602), is an approved GRF analogue with phase 3 evidence behind it, for a defined indication. It demonstrates that the molecular approach can satisfy a regulator. It does not extend to this compound, which has not been through that process.\n\nFor this specific molecule, no human trial result appears among the references compiled for this page. The available sources are the class rationale review (PMID 19243281), the tesamorelin comparison, and the regulatory record. Claims about growth hormone elevation, body composition or recovery in humans attributable to this compound do not have a published trial to cite, and a reader meeting such a claim should ask which one it rests on.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFour properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations, for which no data is provided. Product-specific stability, shelf life and reconstituted stability, for which no study exists. And purity.\n\nThis product is better placed than its non-DAC counterpart in one important respect: its chemical identity is established, with a formula, a molecular weight of 3647.2 and a CAS number from a public database record. That means a mass measurement has something definite to confirm against, and that a molar quantity becomes calculable once salt form and peptide content are known. The remaining gaps are lot-specific rather than fundamental.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present against the catalogued mass and reverse-phase HPLC with UV detection gives a purity profile. Both are methods a researcher might apply rather than methods applied to this lot.",
    "complianceNoticeTitle": "Research Use Only, and Prohibition in Sport",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nCJC-1295 with DAC is not approved as a medicine in any jurisdiction, for any indication. More broadly, no growth hormone secretagogue is approved for treating adult-onset or childhood-onset growth hormone deficiency, and the sermorelin products that once held approvals in this family had their applications withdrawn in 2006 and 2008. There is no approved labelling for this compound, no established dosing and no post-marketing surveillance.\n\nIt is also prohibited in sport. Athletes subject to anti-doping rules should treat growth hormone secretagogues and releasing factors as restricted substances, with sanctions available under the applicable anti-doping code independently of any other legal position.\n\nGrowth hormone deficiency is a diagnosable endocrine condition requiring clinical assessment and management, and approved treatments for it exist. Nothing on this page should be read as suggesting that this material is an alternative to them.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published literature and regulatory records; it is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is CJC-1295 with DAC?",
        "answer": "A growth hormone releasing factor analogue carrying a drug affinity complex modification. PubChem records it as CID 91971820, formula C165H269N47O46, molecular weight 3647.2, CAS 446262-90-4. It is not approved in any jurisdiction and is prohibited in sport."
      },
      {
        "question": "What does the DAC modification do?",
        "answer": "It allows the peptide to form a reversible covalent link with serum albumin after administration. Albumin is the most abundant plasma protein and has a long residence time, so a molecule that attaches to it persists far longer than a peptide which would otherwise be cleared or degraded within minutes. The purpose is purely pharmacokinetic."
      },
      {
        "question": "How does it differ from the version without DAC?",
        "answer": "In two ways that matter. Pharmacologically, this one is long-acting and produces sustained stimulation where the non-DAC version produces a brief pulse. Analytically, this one has an established chemical record with a formula, mass and CAS number, while the non-DAC version has none and a name search for it returns sermorelin instead."
      },
      {
        "question": "Does a long-acting releasing factor still have the advantage of the class?",
        "answer": "That is a genuine open question rather than a settled point. The rationale for GRF analogues rests partly on pulsatile, feedback-regulated release as against the flat exposure of administered hormone (PMID 19243281). Sustained stimulation converts a pulsatile strategy into a continuous one, and whether the original advantage survives that is what a comparison of the two versions would address."
      },
      {
        "question": "Is any growth hormone secretagogue approved for GH deficiency?",
        "answer": "No. FDA Pharmacy Compounding Advisory Committee briefing material states that no growth hormone secretagogue is approved for treating adult-onset or childhood-onset growth hormone deficiency. Growth hormone deficiency is a diagnosable endocrine condition with approved treatments, and this material is not one of them."
      },
      {
        "question": "What happened to the Geref products?",
        "answer": "Their new drug applications were withdrawn: Geref Diagnostic in 2008 and Geref Pediatric in 2006. Those were sermorelin products, the plain GRF (1-29) peptide, approved and then removed from the market. A withdrawal can follow commercial, manufacturing, safety or efficacy reasons, and the available records do not distinguish between them."
      },
      {
        "question": "Is there a trial result for this compound?",
        "answer": "No human trial result for it appears among the references compiled for this page. The available sources are the class rationale review, the tesamorelin comparison and the regulatory record. Claims about growth hormone elevation, body composition or recovery attributable to this compound have no published trial behind them in these sources."
      },
      {
        "question": "What is tesamorelin and why is it mentioned?",
        "answer": "It is the one approved GRF analogue, reviewed in Annals of Pharmacotherapy (PMID 22298602) with phase 3 evidence behind it for a defined indication. It is cited as a reference point: it shows the molecular approach can satisfy a regulator. It does not extend to this compound, which has not been through that process."
      },
      {
        "question": "Does this peptide have a disulfide bridge?",
        "answer": "No. The formula C165H269N47O46 contains no sulfur, so there are no cysteine residues and no disulfide bridge. That removes one common analytical complication, since there is no reduced versus oxidised form to distinguish and no small mass shift to resolve."
      },
      {
        "question": "What do the 5 mg and 10 mg figures mean?",
        "answer": "The mass of material in the vial. They are not statements of peptide content, and no data on peptide content against fill mass is provided. Because this compound does have an established molecular weight of 3647.2, a molar quantity becomes calculable once salt form and peptide content are determined for the lot."
      }
    ],
    "keywords": {
      "primary": "CJC-1295 with DAC",
      "secondary": [
        "CJC-1295 DAC",
        "Drug Affinity Complex peptide",
        "long-acting GHRH analogue",
        "CJC-1295 molecular weight",
        "albumin binding peptide",
        "GRF analogue"
      ],
      "longTail": [
        "what is CJC-1295 with DAC",
        "what does DAC mean in CJC-1295",
        "CJC-1295 with DAC vs without DAC",
        "CJC-1295 vs sermorelin",
        "CJC-1295 molecular formula C165H269N47O46",
        "CJC-1295 CAS 446262-90-4",
        "how does drug affinity complex work",
        "covalent vs reversible albumin binding",
        "is CJC-1295 approved",
        "CJC-1295 DAC half life mechanism"
      ],
      "intent": "Informational. The searcher wants to know what the DAC modification does and how this differs from the non-DAC version and from sermorelin."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim"
    ]
  },
  dsip: {
    "shortDescription": "DSIP, delta sleep-inducing peptide, is a nonapeptide first identified in connection with sleep research. PubChem records it as CID 68816, formula C35H48N10O15, molecular weight 848.8, CAS 62568-57-4. No established receptor or molecular target was identified for it, and no completed randomised controlled trial in humans appears in the PubMed-indexed literature. Supplied as a solid for laboratory research use only.",
    "productDetailsTitle": "A Named Peptide Without a Known Receptor",
    "productDetailsDescription": "DSIP stands for delta sleep-inducing peptide, a nonapeptide that takes its name from the electroencephalographic delta activity of deep sleep. PubChem records it as CID 68816, formula C35H48N10O15, molecular weight 848.8, CAS 62568-57-4. The formula contains no sulfur, so there is no disulfide bridge and none of the oxidation-state ambiguity that complicates many peptides.\n\nThe name is the first thing to treat carefully. Delta sleep-inducing peptide describes a hypothesis about function that was attached to the molecule at discovery, not a demonstrated mechanism. Compound names of that kind become self-reinforcing: a reader meets the name, infers the activity, and treats the inference as established. The sources available for this product do not support that inference as a settled matter.\n\nThe more striking gap is at the receptor level. No established receptor or molecular target was identified for DSIP. For a peptide that has been known and named for decades, that is unusual and worth stating plainly. Most peptides in this catalogue have at least a proposed target; here there is no accepted answer to the question of what the molecule binds. One rat study implicates mu-opioid receptor involvement, and only indirectly, through the observation that naloxone altered the outcome. That is a pharmacological inference from an antagonist experiment, which suggests a pathway is involved somewhere without identifying a binding site for this peptide.\n\nThe practical consequence is that no receptor-level assay or binding study can be designed for this compound from the published record, because there is no established target to assay against. Work on DSIP is necessarily phenotypic: measure an outcome and observe whether the peptide changes it. That is a legitimate approach but it is a weaker position from which to interpret a result.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 5 mg and 10 mg quantities. That is a fill mass rather than a statement of peptide content; salt form and counter-ion content are not characterised here and both affect molar calculations, which matters proportionally more for a peptide of 848.8 than for a large one. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "Two Rat Studies, a Modified Form and a Dose Response That Reverses",
    "researchFocusDescription": "The evidence compiled for this product consists of two rat studies. Both are informative, and both carry a caveat that changes what can be concluded.\n\nThe sleep study comes from the Defence Institute of Physiology and Allied Sciences in India, published in Life Sciences (PMID 30107169). Morris-water-maze-trained rats were exposed to simulated high-altitude hypobaric hypoxia equivalent to 7,620 metres and given 10 micrograms per kilogram intraperitoneally. The peptide enhanced non-REM and REM sleep and improved maze performance. It lowered monoamine levels and tyrosine hydroxylase expression and increased MAO-A, GAD and ChAT expression. Naloxone, a mu-opioid receptor antagonist, altered navigational memory and decreased hippocampal CREB and phosphorylated CREB, suggesting suppression of the sleep-inducing effect and implying opioid-receptor involvement.\n\nThe caveat is central. That study used phosphorylated DSIP, p-DSIP, not the unmodified peptide. Phosphorylation adds a charged phosphate group, and in peptide pharmacology such a modification routinely changes solubility, stability, membrane behaviour and target interaction. Whether unmodified DSIP reproduces those sleep-architecture findings is not established, and it is recorded as unverified for this product. This is the best sleep evidence available for the compound, and it was obtained with a different chemical species.\n\nThe second study, from Kursk State Medical University, appeared in the Bulletin of Experimental Biology and Medicine (PMID 26902351). Wistar rats under restraint stress received unmodified DSIP at 40, 120 or 360 micrograms per kilogram intraperitoneally, with oxidative-stress endpoints rather than sleep: catalase, superoxide dismutase and malondialdehyde. The 40 microgram dose produced the most pronounced effect. At the remaining doses under acute stress the paper reports nothing reaching significance, and it records that raising the dose to 360 micrograms per kilogram wiped the effects out altogether.\n\nA dose response in which the lowest dose works, the middle does nothing significant and the highest abolishes the effect is not a conventional curve. It may reflect a narrow effective window, a compensatory response at higher exposure, or variability in a small study. Whatever the explanation, it means that more is not better for this compound in that model, and that any experiment assuming a monotonic relationship would be poorly designed.\n\nNo human randomised controlled trial outcome was identified in the indexed literature. Claims about DSIP improving sleep in people therefore rest on a rat study of a phosphorylated analogue, which is a long way from a human result.\n\nHeramino has not conducted research on this compound, and neither study used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSeven properties are unverified. Salt form and counter-ion content, affecting molar calculations. Peptide content against fill mass for the supplied presentations. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. Any human randomised controlled trial outcome, none having been identified in the indexed literature. Whether unmodified DSIP reproduces the sleep-architecture findings obtained with phosphorylated DSIP, which is not established. And the receptor or molecular target, no established receptor having been identified, with one rat study implicating mu-opioid involvement only indirectly via naloxone.\n\nThe last two of those are not lot-level gaps. They are gaps in what is known about the compound, and they constrain what any experiment with it can conclude regardless of how well characterised a particular vial turns out to be.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present against the catalogued mass of 848.8 and would also distinguish the unmodified peptide from a phosphorylated form, the phosphate adding about 80 mass units. Reverse-phase HPLC with UV detection gives a purity profile.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nDSIP is not approved as a medicine in any jurisdiction, for any indication. There is no approved labelling, no established dosing and no post-marketing surveillance, and no completed randomised controlled trial in humans was identified in the indexed literature. Sleep disorders are diagnosable conditions requiring clinical assessment, and approved treatments for them exist.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The microgram-per-kilogram figures appearing in the research descriptions above are reported parameters from rat studies, not instructions, and they are expressed per kilogram of animal body weight in experimental protocols that have no human counterpart.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is DSIP?",
        "answer": "A nonapeptide named delta sleep-inducing peptide after the electroencephalographic delta activity of deep sleep. PubChem records it as CID 68816, formula C35H48N10O15, molecular weight 848.8, CAS 62568-57-4. It is not approved as a medicine in any jurisdiction."
      },
      {
        "question": "Does the name describe what it does?",
        "answer": "The name describes a hypothesis attached to the molecule at discovery, not a demonstrated mechanism. Names of that kind are self-reinforcing: a reader meets the name, infers the activity and treats the inference as established. The sources available for this product do not support that as a settled matter."
      },
      {
        "question": "What receptor does DSIP act on?",
        "answer": "Searching turned up no settled receptor or molecular target, which is a strange gap for a peptide that has carried a name for decades. One rat study implicates mu-opioid receptor involvement, and only indirectly, through naloxone altering the outcome. That is an inference from an antagonist experiment rather than identification of a binding site."
      },
      {
        "question": "Why does the missing receptor matter practically?",
        "answer": "Because no receptor-level binding or displacement assay can be designed from the published record; there is no established target to assay against. Work on this compound is necessarily phenotypic, measuring an outcome and observing whether the peptide changes it. That is legitimate but a weaker position from which to interpret a result."
      },
      {
        "question": "What did the sleep study show?",
        "answer": "In rats exposed to simulated high altitude at 7,620 metres, 10 micrograms per kilogram intraperitoneally enhanced non-REM and REM sleep and improved Morris water maze performance, lowered monoamines and tyrosine hydroxylase, and increased MAO-A, GAD and ChAT expression (PMID 30107169). Naloxone suppressed the sleep-inducing effect and decreased hippocampal CREB and phosphorylated CREB."
      },
      {
        "question": "Was that study done with this compound?",
        "answer": "Not exactly, and this is the key caveat. It used phosphorylated DSIP, not the unmodified peptide. Phosphorylation adds a charged group that routinely changes solubility, stability, membrane behaviour and target interaction. Whether unmodified DSIP reproduces those findings is not established and is recorded as unverified."
      },
      {
        "question": "What happened in the oxidative stress study?",
        "answer": "Wistar rats under restraint stress received unmodified DSIP at 40, 120 or 360 micrograms per kilogram (PMID 26902351). The 40 microgram dose produced the most pronounced effect on catalase, superoxide dismutase and malondialdehyde. Nothing reached significance at the remaining doses under acute stress, and at 360 micrograms per kilogram the effects were wiped out."
      },
      {
        "question": "Why does that dose response matter?",
        "answer": "Because it is not a conventional curve: the lowest dose worked, the middle did nothing significant, and the highest abolished the effect. That may reflect a narrow effective window, a compensatory response, or variability in a small study. Whatever the cause, more is not better in that model, and any design assuming a monotonic relationship would be poor."
      },
      {
        "question": "Is there human evidence for DSIP and sleep?",
        "answer": "No human randomised controlled trial outcome was identified in the indexed literature. Claims about DSIP improving sleep in people rest on a rat study of a phosphorylated analogue under simulated high-altitude hypoxia, which is several steps removed from a human result in ordinary conditions."
      },
      {
        "question": "How would I confirm the material is unmodified DSIP?",
        "answer": "By mass. The catalogued mass is 848.8, and a phosphate group adds about 80 units, so mass spectrometry distinguishes the unmodified peptide from a phosphorylated form straightforwardly. Reverse-phase HPLC with UV detection adds a purity profile. Neither has been applied to this lot by Heramino."
      }
    ],
    "keywords": {
      "primary": "DSIP",
      "secondary": [
        "delta sleep-inducing peptide",
        "DSIP peptide",
        "DSIP molecular weight",
        "DSIP CAS 62568-57-4",
        "p-DSIP",
        "DSIP sleep"
      ],
      "longTail": [
        "what is DSIP",
        "does DSIP actually help sleep",
        "DSIP human clinical trials",
        "DSIP molecular formula C35H48N10O15",
        "DSIP vs phosphorylated DSIP",
        "DSIP receptor target",
        "DSIP dose response non-monotonic",
        "is DSIP approved",
        "DSIP WAGGDASGE sequence",
        "DSIP certificate of analysis"
      ],
      "intent": "Informational with scepticism. The searcher wants to know what DSIP is and whether it actually does what its name says."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Any human randomised controlled trial outcome - none identified in the indexed literature",
      "Whether unmodified DSIP reproduces the sleep-architecture findings obtained with phosphorylated DSIP - not established",
      "Receptor or molecular target - no established receptor was identified; one rat study implicates mu-opioid receptor involvement indirectly via naloxone"
    ]
  },
  epitalon: {
    "shortDescription": "Epitalon is the synthetic tetrapeptide alanyl-glutamyl-aspartyl-glycine, abbreviated AEDG. PubChem records it as CID 219042, formula C14H22N4O9, molecular weight 390.35, CAS 307297-39-8. It is associated with research on the pineal gland and cellular ageing. Supplied as a solid for laboratory research use only. No controlled human trial outcome is identified among the references compiled for this page.",
    "productDetailsTitle": "A Four-Residue Peptide and a Literature Dominated by One Group",
    "productDetailsDescription": "Epitalon is a short synthetic peptide of four residues: alanine, glutamic acid, aspartic acid, glycine, giving the abbreviation AEDG. PubChem records it as CID 219042, formula C14H22N4O9, molecular weight 390.35, CAS 307297-39-8. Two of its four residues carry acidic side chains, making it strongly anionic at physiological pH, a property that bears on solubility and on how it behaves in buffer.\n\nIts origin is unusual and relevant to how the literature reads. The peptide emerged from Russian work on pineal gland extracts, and a 2017 paper in the Bulletin of Experimental Biology and Medicine (PMID 29124531) reports AEDG being detected among the tetrapeptides of an epiphysis polypeptide complex by selective reaction monitoring. That is a finding about the composition of a biological extract, and it is the basis for describing AEDG as a naturally occurring sequence rather than a purely designed one. It is worth noting that the same research group originated both the extract work and much of the subsequent peptide research.\n\nStructural characterisation of the molecule is less complete than its circulation might suggest. A 2025 review in the International Journal of Molecular Sciences (PMID 40141333), from the Medical University of Warsaw, surveys roughly twenty-five years of study and notes that structural investigation of this peptide remains quite limited. For a compound this widely discussed, the absence of thorough solid-state characterisation is a genuine gap, and it is recorded against this product.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 10 mg and 50 mg quantities. That figure is a fill mass. Short acidic peptides are commonly isolated as salts and the counter-ion contributes mass, so the relationship between what the balance reads and the molar quantity of AEDG depends on a salt form that is not characterised here. The solid is hygroscopic; let a sealed vial reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "Provenance, Independent Replication and the Telomerase Question",
    "researchFocusDescription": "The AEDG literature has a structural feature a reader should know about before weighing any individual result: a large share of it originates from a single research group, and independent replication is comparatively sparse. That is not an accusation of error. It is a reason to weight independent work heavily when it appears.\n\nOne such independent study is available among the references here. Published in Aging (PMID 35413689) by investigators at Shanxi Medical University and the Chinese Academy of Sciences, and explicitly not from the originating group, it reports that AEDG at 0.1 mM in culture medium reduced intracellular reactive oxygen species. That is a cell-culture result at a defined concentration from an unaffiliated laboratory, which makes it among the more useful data points available on this compound.\n\nThe 2025 Warsaw review (PMID 40141333) catalogues the range of effects attributed to AEDG across twenty-five years, including antioxidant, neuroprotective and antimutagenic activity and influence on melatonin synthesis. A review of this kind maps what has been claimed and by whom; it is a guide to the literature rather than independent confirmation of each entry in it.\n\nOne frequently cited result deserves a specific caution. A study of neuronal differentiation in human periodontal ligament stem cells (PMID 30791821) reported increased GAP43 and Nestin expression, and that result is often attributed to AEDG alone. The paper attributes it to a compound of several peptides rather than to AEDG in isolation. Anyone citing it for AEDG specifically is overstating what was shown. A further Russian-language study in Advances in Gerontology (PMID 33342107, no DOI) reports a 1.5-fold increase in MitoTracker Red mitochondrial staining area and a 22 per cent decrease in ribosomal protein L7A expression in senescing human pineal cells.\n\nOn telomerase: claims that Epitalon extends telomeres or activates telomerase circulate widely. No controlled human trial outcome supporting such a claim is identified among the references compiled for this page, and this page does not make one. Cell-culture observations about oxidative stress or mitochondrial staining are not telomere-length findings, and the two should not be merged.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "What Is and Is Not Documented for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it is published on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a number means no result is being claimed.\n\nSix properties are unverified for this product. Salt form and counter-ion content are not established, which matters for a peptide with two acidic side chains, since the counter-ion contributes materially to the mass weighed. Peptide content against fill mass is not established. No product-specific stability, shelf-life or reconstituted-stability study has been performed. Crystal structure and solid-state characterisation remain limited, a gap the 2025 review itself identifies. And no controlled human trial outcome has been identified in the indexed literature.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. For work where identity is load-bearing, mass spectrometry confirms the species present and reverse-phase HPLC with UV detection gives a purity profile against the main peak. Those are methods a researcher might apply, not methods applied to this lot.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nEpitalon is not approved as a medicine in any jurisdiction, for any indication. There is no regulator-reviewed labelling for it, no approved indication, and no post-marketing surveillance. Material described as Epitalon is supplied outside any medicinal regulatory framework, and claims about longevity, telomeres or ageing that circulate in connection with it have not been evaluated by any regulator.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published research; it is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is Epitalon?",
        "answer": "A synthetic tetrapeptide with the sequence alanine-glutamic acid-aspartic acid-glycine, abbreviated AEDG. PubChem records it as CID 219042, formula C14H22N4O9, molecular weight 390.35, CAS 307297-39-8. It is associated with research on the pineal gland and on cellular ageing, and it is not an approved medicine anywhere."
      },
      {
        "question": "Where did the sequence come from?",
        "answer": "It emerged from Russian research on pineal gland extracts. A 2017 paper in the Bulletin of Experimental Biology and Medicine (PMID 29124531) reports AEDG being detected among the tetrapeptides of an epiphysis polypeptide complex using selective reaction monitoring, which is the basis for describing the sequence as naturally occurring rather than purely designed."
      },
      {
        "question": "Does Epitalon lengthen telomeres?",
        "answer": "No controlled human trial outcome supporting that claim is identified among the references compiled for this page, and this page makes no such claim. The telomerase and telomere-length assertions that circulate about this compound are not established by the cell-culture work available here, and observations about oxidative stress or mitochondrial staining are not telomere measurements."
      },
      {
        "question": "Is any of the research independent of the originating group?",
        "answer": "Yes, and it is worth weighting accordingly. A study in Aging (PMID 35413689) from Shanxi Medical University and the Chinese Academy of Sciences, explicitly unaffiliated with the originating group, reported reduced intracellular reactive oxygen species with AEDG at 0.1 mM in culture medium. Independent replication is comparatively sparse for this compound, which makes that result notable."
      },
      {
        "question": "What does the 2025 review conclude?",
        "answer": "The review in the International Journal of Molecular Sciences (PMID 40141333), from the Medical University of Warsaw, surveys around twenty-five years of work and catalogues antioxidant, neuroprotective and antimutagenic effects and influence on melatonin synthesis. It also notes that structural investigation of the peptide remains quite limited. A review maps claims; it does not independently confirm each one."
      },
      {
        "question": "Is the stem cell differentiation result about AEDG alone?",
        "answer": "No, and this is a common misreading. The study of neuronal differentiation in human periodontal ligament stem cells (PMID 30791821) reported increased GAP43 and Nestin expression but attributed the effect to a compound of several peptides rather than to AEDG in isolation. Citing it as an AEDG-specific finding overstates what the paper shows."
      },
      {
        "question": "Why does solubility behaviour matter for this peptide?",
        "answer": "Two of the four residues, glutamic acid and aspartic acid, carry acidic side chains, so the peptide is strongly anionic at physiological pH. That affects solubility, buffer choice and how the material behaves in solution, and it is one reason the counter-ion in any given lot is worth knowing before a molar quantity is calculated."
      },
      {
        "question": "What is unverified about this specific material?",
        "answer": "Salt form and counter-ion content, peptide content against fill mass, and product-specific stability are all unverified, and no lot certificate is supplied with this listing, so no purity figure is stated. Beyond the product itself, the published record lacks thorough solid-state characterisation and any controlled human trial outcome."
      },
      {
        "question": "How should I confirm identity in the laboratory?",
        "answer": "Mass spectrometry is the direct route: at a molecular weight of 390.35 the expected mass is unambiguous and confirms the species present. Reverse-phase HPLC with UV detection gives a purity profile against the main peak. Neither method has been applied to this lot by Heramino; they are what a researcher would run to establish identity independently."
      },
      {
        "question": "Is Epitalon approved anywhere?",
        "answer": "No. It is not approved by any regulatory authority, for any indication, in any jurisdiction. There is no approved labelling, no established dosing and no post-marketing surveillance, and material supplied under this name sits entirely outside any medicinal regulatory framework. It is supplied here for laboratory research use only and is not for human or veterinary use."
      }
    ],
    "keywords": {
      "primary": "Epitalon",
      "secondary": [
        "Epithalon",
        "AEDG peptide",
        "Ala-Glu-Asp-Gly",
        "Epitalon molecular weight",
        "pineal tetrapeptide",
        "Epitalon telomerase"
      ],
      "longTail": [
        "what is Epitalon",
        "does Epitalon lengthen telomeres",
        "Epitalon vs Epithalamin",
        "Epitalon molecular formula C14H22N4O9",
        "Epitalon CAS 307297-39-8",
        "is Epitalon FDA approved",
        "Epitalon human studies",
        "Epitalon AEDG mechanism",
        "Epitalon 50mg",
        "Epitalon certificate of analysis"
      ],
      "intent": "Informational. The searcher wants to know what Epitalon is, whether the telomerase and anti-ageing claims are supported, and what the evidence actually shows."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Crystal structure and solid-state characterisation - the 2025 review states structural investigation of this peptide remains quite limited",
      "Any controlled human trial outcome - none identified in the indexed literature"
    ]
  },
  "ghk-cu": {
    "shortDescription": "GHK-Cu is the copper(II) coordination complex of the tripeptide glycyl-L-histidyl-L-lysine, catalogued by PubChem as CID 139035031 with the formula C14H21CuN6O4- and a molecular weight of 400.90, CAS 130120-56-8. It is the species referred to in cosmetic ingredient listings as Copper Tripeptide-1. Supplied as a solid for laboratory research use only; whether any given lot is the fully formed chelate or the uncomplexed tripeptide is not verified here.",
    "productDetailsTitle": "Identity, Copper Stoichiometry and What a Vial Label Does Not Tell You",
    "productDetailsDescription": "GHK-Cu is not a peptide in the ordinary sense. It is a coordination complex: the tripeptide glycyl-L-histidyl-L-lysine acting as a ligand around a single copper(II) centre. PubChem records it as CID 139035031, formula C14H21CuN6O4-, molecular weight 400.90, CAS 130120-56-8. The free tripeptide is a separate entity with its own identifiers and mass, yet both are routinely sold under one name.\n\nCopper(II) is bound through the N-terminal amine, the deprotonated backbone amide nitrogen and the histidine imidazole, giving the square-planar geometry typical of Cu(II); the lysine side chain stays free. A three-residue sequence is therefore acting as a chelator. Remove the copper and the molecule keeps its sequence but loses the property most of the literature is about.\n\nThat bears on any supplied material. A vial labelled GHK-Cu may hold the preformed complex, or the tripeptide with copper absent or present only in traces. Heramino does not verify copper loading or stoichiometry here, and no elemental analysis accompanies the material. Where copper content matters it should be measured rather than assumed: ICP-MS, atomic absorption or elemental analysis answer directly.\n\nThe material is supplied as a solid in a sealed glass vial, in nominal 50 mg and 100 mg quantities. That figure is a fill mass and nothing more; its relationship to the mass of the complex depends on salt form and residual water, neither characterised here. These complexes are hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.\n\nOne design point follows from the chemistry: copper is redox-active. An effect seen in a cell-containing system may derive from copper delivery, from the peptide, or from both, and one experimental arm cannot separate them.",
    "researchFocusTitle": "Reading the GHK Literature: Scope, Provenance and the Copper Confound",
    "researchFocusDescription": "The literature on GHK is unusually wide for a tripeptide, spanning dermal wound models, gene-expression profiling and age-related plasma concentration. It is also, in places, entangled with commercial interest.\n\nA 2015 review in BioMed Research International (PMID 26236730) presents GHK as a modulator of multiple cellular pathways in skin regeneration and is among the most-cited sources on the compound. Its authors are affiliated with a company selling GHK products, which is disclosed but remains a material conflict attached to the source most often invoked for the broadest claims. Assertions that GHK influences several thousand genes trace back through this work to transcriptomic signature analyses: hypothesis-generating observations about one cell line under particular conditions, not demonstrations of physiological consequence.\n\nA second strand concerns concentration and age. Work in Aging Pathobiology and Therapeutics (PMID 35083444) reports serum GHK near 200 ng/ml around age twenty, falling to roughly 80 ng/ml by sixty. That is an observational association. It does not establish that the decline causes anything, nor that restoring the concentration would reverse it.\n\nThe most mechanistically informative result compiled here is a rat dermal wound model (PMID 15803494), where biotinylated GHK in a collagen matrix was associated with an approximately ninefold increase in copper at the wound site. That is a result about copper delivery, from an animal study using a modified peptide.\n\nTogether these support a narrow statement: GHK binds copper(II) with appreciable affinity, serum GHK declines with age, and in one animal model it increased local copper. They do not support clinical efficacy in humans, and no controlled human trial appears among the references for this page.\n\nA problem specific to this compound affects every result above. Because copper-bound and copper-free forms are both called GHK, and papers do not always state which was used, it is often unclear whether an effect belongs to the peptide, the metal or the complex. A copper-only and a peptide-only control yield more here than almost any other design decision.\n\nHeramino has not conducted research on this compound, and none of these studies used material supplied by Heramino.",
    "qualityPurityTitle": "What Is Documented for This Material, and What Is Not",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it is published on the Certificates page, and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a number means no result is being claimed.\n\nFour properties are unverified here. Copper loading and stoichiometry: whether this is the formed Cu(II) chelate or the uncomplexed tripeptide is not established, and the two are materially different substances. Salt form and counter-ion content, without which a mass cannot be converted reliably into a molar quantity. Peptide content against fill mass. And stability, for which no study has been performed.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Methods named here are ones a researcher might apply, not ones applied to this lot: mass spectrometry confirms the species present, reverse-phase HPLC gives a purity profile, and ICP-MS or atomic absorption quantifies copper.",
    "complianceNoticeTitle": "Research Use Only: Terms on Which This Material Is Supplied",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nGHK-Cu is not an approved medicine in any jurisdiction. It appears in cosmetic ingredient listings as Copper Tripeptide-1, and in many jurisdictions may lawfully be used in finished cosmetic products placed on the market by a manufacturer who has assumed the applicable safety and labelling obligations. That position attaches to those finished products, not to this material, which is a research chemical: not formulated, not assessed for topical safety, and not offered for use on a person.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid chemical powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is GHK-Cu?",
        "answer": "It is the copper(II) coordination complex of the tripeptide glycyl-L-histidyl-L-lysine. PubChem records it as CID 139035031, formula C14H21CuN6O4-, molecular weight 400.90, CAS 130120-56-8. In cosmetic ingredient nomenclature the same species is listed as Copper Tripeptide-1. The defining feature is that the peptide acts as a chelating ligand around a single copper ion rather than as a conventional signalling peptide alone."
      },
      {
        "question": "How is GHK-Cu different from GHK?",
        "answer": "GHK is the free tripeptide; GHK-Cu is that tripeptide bound to copper(II). They are separate chemical entities with different formulas, different masses and different properties. Most of the literature describing effects on matrix remodelling concerns the copper-bound form or does not clearly distinguish the two. If copper content matters to your work, the distinction is not cosmetic and should be resolved analytically rather than assumed from a product name."
      },
      {
        "question": "Which part of the peptide binds the copper?",
        "answer": "Coordination involves the N-terminal amine, the deprotonated backbone amide nitrogen and the imidazole nitrogen of the histidine side chain, giving the square-planar geometry typical of Cu(II). The lysine side chain is not part of the coordination sphere and remains available. This is why histidine in the central position is structurally essential: substitute it and the chelation behaviour that defines the molecule is lost."
      },
      {
        "question": "Is the copper content of this material verified?",
        "answer": "No. Whether this lot is the fully formed Cu(II) chelate or the uncomplexed tripeptide is not verified, and it is recorded as an open question for this product. Because that difference changes what the material is, researchers for whom copper content is experimentally relevant should determine it directly — elemental analysis, atomic absorption or ICP-MS will quantify it, and UV-visible absorbance gives a rapid qualitative indication."
      },
      {
        "question": "Does GHK really decline with age?",
        "answer": "Published work summarised in Aging Pathobiology and Therapeutics (PMID 35083444) reports serum GHK of roughly 200 ng/ml around age twenty falling to approximately 80 ng/ml by age sixty. That is an observational association between concentration and age. It does not demonstrate that the decline causes any age-related process, nor that raising the concentration would alter one. Treating the association as a mechanism is a common overreach."
      },
      {
        "question": "What about the claim that GHK affects thousands of genes?",
        "answer": "That figure derives from transcriptomic signature analyses of the kind reported in the 2015 BioMed Research International review (PMID 26236730). A gene-expression signature records what changed in a particular cell line under particular conditions. It is hypothesis-generating, not a demonstration of physiological consequence, and the number of genes touched is not a measure of effect size or benefit. The review's authors are affiliated with a company selling GHK products, which is disclosed and worth weighing."
      },
      {
        "question": "What is the best-supported experimental finding?",
        "answer": "Among the sources compiled for this page, the clearest mechanistic result is from a rat dermal wound model (PMID 15803494), where biotinylated GHK in a collagen matrix was associated with an approximately ninefold increase in copper concentration at the wound site. It supports a copper-delivery interpretation of GHK's activity in that setting. It is an animal study using a modified peptide in a specific matrix, and those limits travel with the finding."
      },
      {
        "question": "Are there controlled human trials?",
        "answer": "No controlled human trial outcome is identified among the references compiled for this product. Statements about cosmetic performance in finished consumer formulations are a separate evidence category from controlled clinical research on the isolated compound, and should not be read across to it. Nothing here supports a claim of clinical efficacy in humans for any indication."
      },
      {
        "question": "How does GHK-Cu compare with AHK-Cu?",
        "answer": "Both are copper-binding tripeptides and both appear in cosmetic ingredient listings, but they are distinct molecules with different sequences, formulas and CAS numbers. The practical difference for a researcher is evidentiary rather than chemical: the GHK literature is considerably more developed, and much of what is asserted about AHK-Cu is extrapolated from GHK rather than demonstrated for AHK directly. Comparative claims between the two are not well supported."
      },
      {
        "question": "What should I verify before relying on a supplier purity figure?",
        "answer": "Check that a certificate exists for the specific lot you received rather than for the product in general, that the method and the integration basis are stated, and that identity was confirmed by mass spectrometry and not inferred from retention time alone. For this compound, add copper quantification: a purity figure describing the organic species says nothing about metal stoichiometry, and stoichiometry is what distinguishes GHK-Cu from GHK."
      }
    ],
    "keywords": {
      "primary": "GHK-Cu",
      "secondary": [
        "copper tripeptide-1",
        "GHK peptide",
        "glycyl-histidyl-lysine copper",
        "GHK-Cu molecular weight",
        "copper peptide"
      ],
      "longTail": [
        "what is GHK-Cu",
        "GHK vs GHK-Cu difference",
        "GHK-Cu molecular formula",
        "does GHK decline with age",
        "GHK-Cu 4000 genes claim",
        "GHK-Cu CAS 130120-56-8",
        "is GHK-Cu FDA approved",
        "copper tripeptide-1 cosmetic",
        "GHK-Cu copper content analysis",
        "GHK-Cu vs AHK-Cu"
      ],
      "intent": "Informational. The searcher wants to know what GHK-Cu is, how it differs from GHK, and how much the broad claims should be trusted."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Copper loading / stoichiometry of the supplied material - whether it is the fully formed Cu(II) chelate or the free tripeptide is NOT VERIFIED and materially changes what the material is"
    ]
  },
  glow: {
    "shortDescription": "Glow is a multi-component research blend supplied in a single 70 mg vial. The three-component composition commonly associated with this name is not verified for this product, and no component quantities are stated, so no molar calculation of any kind is possible. No component is approved in any jurisdiction, and TB-500 and thymosin beta-4 are prohibited in sport under WADA Prohibited List section S2. Supplied for laboratory research use only.",
    "productDetailsTitle": "A Blend Whose Composition Is Not Established",
    "productDetailsDescription": "This product is a blend, and almost everything a researcher would need to know about a blend is unverified for it. Setting that out plainly is more useful than describing an intended formulation as though it were a specification.\n\nThe composition commonly marketed under this name combines a copper tripeptide with two peptides associated with repair and recovery research. That three-component composition is the commonly marketed one and is not verified for this product. It is recorded as an unverified property rather than stated as fact.\n\nNo component quantities are given. The listing states a standard composition with no individual masses, against a total presentation of 70 mg. The consequence is absolute rather than approximate: no molar calculation of any kind is possible for any component. A researcher cannot determine the concentration of anything in a prepared solution, cannot match a published study's exposure, and cannot replicate their own previous preparation except by using the same vial.\n\nOne component carries the identity problem documented elsewhere in this catalogue. TB-500 is a name used for two substances. Full-length thymosin beta-4 is CID 16132341 via CAS 77591-33-4, formula C212H350N56O78S, molecular weight approximately 4963. The acetylated fragment Ac-LKKTETQ is CID 62707662 via CAS 885340-08-9, formula C38H68N10O14, molecular weight 889.0. Those lookups succeed by CAS number; name-based lookups fail entirely, with PubChem holding no record under TB-500, Ac-LKKTETQ or thymosin beta 4 (17-23). The arithmetic is self-confirming: unacetylated LKKTETQ is CID 10169788 at 847.0, and 889.0 minus 847.0 is exactly 42.0, one acetyl group. Which entity is present in this blend is unverified, and the two differ by roughly 5.6-fold in mass.\n\nTwo further gaps are specific to mixing these materials. Copper content and copper-to-peptide stoichiometry are not stated; copper is redox-active and its quantity is a specification in its own right, not an incidental detail. And the chemical compatibility of a copper(II) complex with oxidation-sensitive peptides sharing a vial over time has no stability study behind it. A redox-active metal held alongside peptides vulnerable to oxidation is a combination that warrants data, and none is supplied. The solid is hygroscopic; let a sealed vial reach room temperature before opening.",
    "researchFocusTitle": "No Evidence for the Combination, and Why That Is the Finding",
    "researchFocusDescription": "No study examining this three-component combination against its components was identified. That absence is the substantive research finding for this product, and it is worth explaining rather than noting.\n\nEvidence for the individual components is documented on their own pages in this catalogue, at the copper tripeptide, BPC-157 and TB-500 entries, and is not restated here. Keeping it there is deliberate: repeating component evidence on a blend page invites the inference that evidence for a part is evidence for the whole, which is precisely the error worth avoiding.\n\nThree distinct problems stand between component evidence and any conclusion about this product.\n\nThe first is combination pharmacology. Three compounds together may be additive, synergistic, antagonistic, or interacting in ways none of those terms captures. Which applies is an empirical question, answered by studying the combination against its components. No such study exists here.\n\nThe second is attribution, and it is the practical obstacle. An experiment using a fixed blend cannot say which component produced an observed effect. Establishing that requires single-agent arms alongside the combination, which requires each compound separately at known quantities. A blend at an unknown ratio forecloses the design entirely: whatever is observed, the experiment cannot apportion it.\n\nThe third is particular to this blend and is chemical rather than pharmacological. A copper(II) complex is a source of redox-active metal. Several peptides are oxidation-sensitive, with free thiols or disulfide bridges that can be driven to a different state. Holding both in one vial creates the possibility that the material changes composition over time, and a mixture that is not chemically stable is not a reproducible experimental input whatever its pharmacology. No stability study addresses this.\n\nTaken together: no combination evidence exists, the composition is unverified, no quantities are stated, one component's molecular identity is open by a factor of 5.6, and a plausible chemical interaction among the components is uncharacterised. A researcher wanting to study these compounds would be better served by the individual entries in this catalogue, where identity is better established and quantities are stated.\n\nHeramino has not conducted research on this product or on the combination.",
    "qualityPurityTitle": "Verification Status: Nearly Everything Material Is Open",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nTen properties are unverified. The actual composition, the three-component composition stated being the commonly marketed one and not verified for this product. All component quantities, the listing stating a standard composition with no masses, so that no molar calculation of any kind is possible. Which TB-500 entity is present, full-length thymosin beta-4 at approximately 4963 Da or the Ac-LKKTETQ fragment at approximately 889 Da. Copper content and copper-to-peptide stoichiometry, copper being redox-active and its quantity a specification in its own right. The chemical compatibility of a copper(II) complex with oxidation-sensitive peptides in a shared vial over time, with no stability study supplied. Any evidence for the combination as distinct from the components, none having been identified. Salt form and counter-ion content. Peptide content against fill mass. Product-specific stability, shelf life and reconstituted stability. And purity.\n\nA purity figure would carry little information here. For a deliberate mixture the main chromatographic peak is only one intended component, so a percentage quoted without identifying which peak it describes is uninterpretable, and with the composition itself unverified there is no reference against which to assess it. What this product would need is per-component identification and quantification by mass spectrometry and quantitative HPLC against reference standards, plus elemental analysis for copper.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this product beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "Research Use Only, and Prohibition in Sport",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nNo component is approved anywhere. No constituent of this blend is an approved medicine in any jurisdiction, for any indication, and the combination is not approved either. There is no approved labelling, no established dosing and no post-marketing surveillance for any part of it.\n\nTB-500 and thymosin beta-4 are prohibited in sport under section S2 of the WADA Prohibited List, as set out in the USADA athlete advisory. That prohibition applies at all times, in and out of competition, and covers both names and therefore both of the substances either could denote. Inclusion in a blend changes nothing: an athlete subject to anti-doping rules who uses this product is exposed to sanctions under the applicable code, and the fact that component quantities are unstated makes the exposure impossible to assess in advance.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes chemical identity and the limits of the available evidence; it is educational content, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream, with attention to local requirements for metal-bearing waste.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is in this blend?",
        "answer": "The composition commonly marketed under this name combines a copper tripeptide with two peptides associated with repair and recovery research. That composition is not verified for this product and is recorded as an unverified property rather than stated as fact. Component evidence is documented on the individual component pages in this catalogue."
      },
      {
        "question": "How much of each component is present?",
        "answer": "Not stated. The listing gives a standard composition with no individual masses against a 70 mg total. The consequence is absolute rather than approximate: no molar calculation of any kind is possible for any component, so a prepared solution's concentration cannot be determined."
      },
      {
        "question": "Can I match a published study's exposure with this product?",
        "answer": "No. Matching a published exposure requires knowing how much of the relevant compound you have, and that is unavailable here. You also could not replicate your own earlier preparation except by using the same vial, since nothing in the labelling fixes the quantity of any component."
      },
      {
        "question": "Which TB-500 entity is in the blend?",
        "answer": "Unverified. Full-length thymosin beta-4 is CID 16132341 via CAS 77591-33-4 at approximately 4963 Da; the acetylated fragment Ac-LKKTETQ is CID 62707662 via CAS 885340-08-9 at 889.0 Da. The two differ roughly 5.6-fold in mass, so the molar amount present differs by that factor depending on which is there."
      },
      {
        "question": "Why do name lookups fail for that component?",
        "answer": "Because PubChem holds no record under TB-500, Ac-LKKTETQ or thymosin beta 4 (17-23). CAS-based lookups succeed where name-based ones return nothing. The arithmetic is self-confirming: unacetylated LKKTETQ is CID 10169788 at 847.0, and 889.0 minus 847.0 is exactly 42.0, the mass of one acetyl group."
      },
      {
        "question": "Is the copper content specified?",
        "answer": "No. Copper content and copper-to-peptide stoichiometry are not stated, and copper is redox-active, which makes its quantity a specification in its own right rather than an incidental detail. Elemental analysis, ICP-MS or atomic absorption would determine it directly."
      },
      {
        "question": "Is it a problem to keep copper and peptides in one vial?",
        "answer": "It is a question that warrants data, and none is supplied. A copper(II) complex is a source of redox-active metal, and several peptides are oxidation-sensitive through free thiols or disulfide bridges. Whether the mixture changes composition over time is uncharacterised, and a mixture that is not chemically stable is not a reproducible experimental input."
      },
      {
        "question": "Is there evidence for the combination?",
        "answer": "No study examining this three-component combination against its components was identified. That absence is the substantive research position for this product. Evidence about individual components is not evidence about the mixture: three compounds together may be additive, synergistic, antagonistic, or interacting in ways none of those words captures."
      },
      {
        "question": "Why isn't the component evidence repeated on this page?",
        "answer": "Deliberately, to avoid inviting the inference that evidence for a part is evidence for the whole. It is documented on the individual component pages in this catalogue, where identity is better established and quantities are stated, and where a reader can weigh each compound's evidence on its own terms."
      },
      {
        "question": "Is this blend banned in sport?",
        "answer": "Components of it are. TB-500 and thymosin beta-4 are prohibited under section S2 of the WADA Prohibited List per the USADA advisory, at all times, in and out of competition. Inclusion in a blend changes nothing, and because component quantities are unstated the exposure cannot even be assessed in advance."
      }
    ],
    "keywords": {
      "primary": "Glow",
      "secondary": [
        "Glow peptide blend",
        "GHK-Cu BPC-157 TB-500 blend",
        "Glow stack",
        "Glow blend composition",
        "copper peptide blend"
      ],
      "longTail": [
        "what is in Glow peptide blend",
        "Glow blend GHK-Cu BPC-157 TB-500",
        "Glow vs Klow difference",
        "does Glow blend work",
        "Glow blend evidence",
        "Glow blend component quantities",
        "can copper peptides be mixed with other peptides",
        "Glow blend molecular weight",
        "is Glow blend banned WADA",
        "Glow blend certificate of analysis"
      ],
      "intent": "Informational. The searcher wants to know what is in Glow, whether the combination is justified, and what evidence exists."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "ACTUAL COMPOSITION - the three-component composition stated is the commonly marketed one and is NOT verified for this product",
      "ALL COMPONENT QUANTITIES - the listing states \"Standard\" with no masses; no molar calculation of any kind is possible",
      "WHICH TB-500 ENTITY IS PRESENT - full-length thymosin beta-4 (approx 4963 Da) or the Ac-LKKTETQ fragment (approx 889 Da)",
      "Copper content and copper-to-peptide stoichiometry - not stated; copper is redox-active and its quantity is a specification in its own right",
      "Chemical compatibility of a copper(II) complex with oxidation-sensitive peptides in a shared vial over time - no stability study supplied",
      "Any evidence for the COMBINATION as distinct from the components - none identified"
    ]
  },
  "glp-1trz": {
    "shortDescription": "Tirzepatide is a dual GIP and GLP-1 receptor co-agonist. PubChem records a molecular formula of C225H348N48O68 and molecular weight 4813, with CAS 2023788-19-2 and CIDs including 166567236 and 163285897. Approved tirzepatide medicines exist and are available on prescription; the material supplied here is research-grade and is not an approved product. Supplied for laboratory research use only.",
    "productDetailsTitle": "A Dual Agonist, and a Compound That Already Has an Approved Form",
    "productDetailsDescription": "Tirzepatide is a large modified peptide acting as a co-agonist at two incretin receptors. PubChem records a molecular formula of C225H348N48O68 and a molecular weight of 4813, with CAS 2023788-19-2 and CIDs including 166567236 and 163285897. At that mass it is among the largest compounds in this catalogue, and the formula contains no sulfur, so there is no disulfide bridge to reduce.\n\nIts defining pharmacological feature is dual receptor activity. GLP-1 receptor agonists were established before it; tirzepatide adds agonism at the receptor for glucose-dependent insulinotropic polypeptide, GIP. A review in Cardiovascular Diabetology (PMID 36050763) characterises it as a dual GIP and GLP-1 co-agonist and covers the SURPASS 1 to 5 programme, including a head-to-head comparison against semaglutide 1.0 mg.\n\nThat review also records something more interesting than the efficacy data, and it is the detail worth carrying away. The contribution of the GIP component remains an open mechanistic question. GIP receptor pharmacology has historically been ambiguous, with both agonism and antagonism argued to be metabolically favourable, and a compound that works well while engaging it does not by itself settle which account is right. So the most pharmacologically interesting question about this molecule is not whether it produces an effect but why, and that question is live.\n\nThis product differs from most of the catalogue in one crucial respect: approved tirzepatide medicines exist. That changes what research material means here. For an investigational compound, research-grade material is the only form there is. For this one, a regulator-reviewed product exists, manufactured under pharmaceutical quality systems with established labelling, and the material supplied here is not it. The compliance section sets out what follows from that.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 10, 20, 30, 40 and 60 mg quantities. Those are fill masses rather than statements of peptide content; salt form and counter-ion content are not characterised here. Sterility and endotoxin content are not established for research material and are not claimed. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "Phase 3 Evidence, and the Question of What Is Lost",
    "researchFocusDescription": "This compound has a stronger evidence base than almost anything else in this catalogue, which makes it a useful case for reading such evidence carefully rather than only citing its headline.\n\nThe Cardiovascular Diabetology review (PMID 36050763) covers the SURPASS 1 to 5 trials in type 2 diabetes and the head-to-head against semaglutide 1.0 mg. A review in the International Journal of Obesity (PMID 38302593) surveys the obesity development landscape and puts the phase 3 figure at as much as 22.5 per cent of body weight. Those are large, randomised, regulator-reviewed results, and they are why approved products exist.\n\nBroader mechanism for the class is set out in Molecular Metabolism (PMID 33068776), covering GLP-1 receptor agonist mechanisms: effects on insulin secretion, gastric emptying and central appetite regulation that account for both the glycaemic and the weight effects.\n\nThe reference that deserves the most attention is the one least often quoted. A paper in Diabetes Care (PMID 38687506) addresses incretin pharmacotherapy and lean mass loss. Across this class, substantial total weight reduction is accompanied by loss of lean tissue as well as fat. A figure of 22.5 per cent weight loss describes how much was lost, not what, and those are different questions with different implications. Lean mass contributes to resting metabolic rate, strength and physical function, and the composition of a given weight change matters for the outcome it produces.\n\nThat is not a criticism of the compound, which has been studied and approved on evidence this page is not disputing. It is an observation about how the evidence is summarised. Any account of this class built on a single weight percentage has left out a variable the published literature addresses explicitly.\n\nOn the open mechanistic question, the GIP contribution remains unresolved. A dual agonist producing better results than a single agonist is consistent with GIP agonism being beneficial, and also with other explanations including differences in potency, exposure and receptor coverage. Distinguishing them requires experiments designed for the purpose rather than inference from a comparative trial outcome.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Research Material Against an Approved Standard",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFive properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations, for which no data is provided. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. And sterility and endotoxin content, which are not established for research material.\n\nThose gaps carry a particular weight for this compound because a benchmark exists. An approved tirzepatide product is released against pharmaceutical specifications covering identity, assay, related substances, sterility and endotoxin, under a quality system subject to regulatory inspection. Research-grade material is not. The difference is not a matter of degree in how carefully the same thing was made; it is the difference between material with a documented specification and material without one. Nothing on this page asserts equivalence to an approved product.\n\nFor a modified peptide of 4813 daltons, related-substance control is also a substantial analytical undertaking, since truncations, deletions and incomplete modifications are numerous and some are chromatographically close to the main peak. Mass spectrometry confirms the species present and reverse-phase HPLC with UV detection gives a purity profile; both are methods a researcher might apply rather than methods applied to this lot. Heramino has not performed independent laboratory testing or manufacturing validation on this compound beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "An Approved Medicine Exists, and This Is Not It",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use, and it must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nThis compliance notice differs from most in this catalogue because the regulatory position differs. Tirzepatide is an approved human medicine. Approved products containing it are available on prescription, with regulator-reviewed labelling, established dosing, a characterised adverse-effect profile, contraindications, interaction information and ongoing post-marketing surveillance.\n\nThe material supplied here is not an approved product and is not a substitute for one. It has not been manufactured under pharmaceutical quality systems, has not been released against a compendial or regulatory specification, has not been tested for sterility or bacterial endotoxin, and carries no approved labelling. The existence of an approved medicine containing the same active compound does not transfer any of that product's assurances to this material. Someone who needs tirzepatide needs the approved product, obtained on prescription through a regulated supply chain, with the clinical oversight that comes with it.\n\nType 2 diabetes and obesity are serious conditions requiring clinical management, and approved treatments for both exist. Tirzepatide medicines have specific contraindications, warnings and monitoring requirements set out in their approved labelling. None of that information is reproduced here, and this page is not a source for it.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The milligram figures in the research descriptions above are reported trial parameters, and the vial quantities are fill masses; neither is a dose.\n\nSale is restricted to qualified researchers, laboratories and scientific institutions. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment, and standard practice for handling solid peptide powders applies.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician.",
    "faqs": [
      {
        "question": "What is tirzepatide?",
        "answer": "A large modified peptide acting as a co-agonist at the GIP and GLP-1 receptors. PubChem records a formula of C225H348N48O68 and molecular weight 4813, with CAS 2023788-19-2 and CIDs including 166567236 and 163285897. It is an approved human medicine, and the material supplied here is research-grade rather than an approved product."
      },
      {
        "question": "How does it differ from a GLP-1 agonist?",
        "answer": "By adding agonism at the receptor for glucose-dependent insulinotropic polypeptide. A review in Cardiovascular Diabetology (PMID 36050763) characterises it as a dual GIP and GLP-1 co-agonist and covers the SURPASS 1 to 5 programme, including a head-to-head comparison against semaglutide 1.0 mg."
      },
      {
        "question": "Is the GIP mechanism understood?",
        "answer": "Not fully, and that is the most interesting open question about the molecule. GIP receptor pharmacology has historically been ambiguous, with both agonism and antagonism argued to be metabolically favourable. A dual agonist performing well is consistent with GIP agonism helping and also with differences in potency, exposure and receptor coverage."
      },
      {
        "question": "What weight loss has been reported?",
        "answer": "A review in the International Journal of Obesity (PMID 38302593) records up to 22.5 per cent in phase 3 obesity trials. That is a large, randomised, regulator-reviewed result. It describes how much weight was lost rather than what tissue was lost, which is a separate question addressed elsewhere in the literature."
      },
      {
        "question": "What about lean mass?",
        "answer": "A paper in Diabetes Care (PMID 38687506) addresses incretin pharmacotherapy and lean mass loss. Across this class, substantial weight reduction is accompanied by loss of lean tissue as well as fat. Lean mass contributes to resting metabolic rate, strength and physical function, so composition matters to the outcome a weight figure produces."
      },
      {
        "question": "Is this the same as the approved medicine?",
        "answer": "No. Approved tirzepatide products are available on prescription with regulator-reviewed labelling, established dosing, a characterised adverse-effect profile and post-marketing surveillance. This material is research-grade: not made under pharmaceutical quality systems, not released against a regulatory specification, not tested for sterility or endotoxin, and carrying no approved labelling."
      },
      {
        "question": "Does the existence of an approved product say anything about this material?",
        "answer": "Nothing that transfers. The approved product's assurances attach to that product, which was manufactured, tested and labelled under a regulated quality system. Sharing an active compound does not carry any of that across. Someone who needs tirzepatide needs the approved product through a regulated supply chain with clinical oversight."
      },
      {
        "question": "Why does purity matter for a peptide this size?",
        "answer": "Because a 4813-dalton modified peptide admits many more closely related impurities than a short sequence: truncations, deletions and incomplete modifications, some of them chromatographically close to the main peak. Related-substance control is a substantial analytical undertaking, which is why an approved product's specification covers it and why its absence here matters."
      },
      {
        "question": "Does it have a disulfide bridge?",
        "answer": "No. The formula C225H348N48O68 contains no sulfur, so there are no cysteine residues and no disulfide bridge. That removes one common analytical complication: there is no reduced versus oxidised form to distinguish and no small mass shift to resolve against a large total mass."
      },
      {
        "question": "What do the vial quantities mean?",
        "answer": "They are fill masses, not statements of peptide content and not doses. Salt form and counter-ion content are unverified and both affect molar calculations, so a molar quantity should be derived from analysis of the lot. Sterility and endotoxin content are also not established and are not claimed."
      }
    ],
    "keywords": {
      "primary": "tirzepatide",
      "secondary": [
        "GLP-1TRZ",
        "tirzepatide research peptide",
        "GIP GLP-1 dual agonist",
        "tirzepatide molecular weight",
        "tirzepatide CAS number",
        "dual incretin agonist"
      ],
      "longTail": [
        "what is GLP-1TRZ",
        "is GLP-1TRZ the same as tirzepatide",
        "tirzepatide molecular formula C225H348N48O68",
        "tirzepatide vs semaglutide difference",
        "tirzepatide vs retatrutide",
        "is tirzepatide a GLP-1 analogue",
        "tirzepatide mechanism GIP receptor",
        "tirzepatide SURPASS trial results",
        "does tirzepatide cause muscle loss",
        "research grade tirzepatide verification"
      ],
      "intent": "Informational-commercial. The searcher wants to know what GLP-1TRZ actually is, confirm it is tirzepatide, and compare it against semaglutide and retatrutide."
    },
    "unverified": [
      "Salt form / counter-ion content for any Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for 10/20/30/60 mg presentations - no data supplied",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset",
      "Sterility and endotoxin content - not established for research material"
    ]
  },
  "glp-3rta": {
    "shortDescription": "Retatrutide, also designated LY3437943, is an investigational triple agonist at the GLP-1, GIP and glucagon receptors, CAS 2381089-83-2. PubChem holds no record for it, and FDA GSRS contains two conflicting formula entries, so the exact molecular formula is not independently verified. Published work documents composition and labelling inaccuracy in products sold under this name. Supplied for laboratory research use only. It is investigational and not approved in any jurisdiction.",
    "productDetailsTitle": "Three Receptors, Two Conflicting Formulas and No PubChem Record",
    "productDetailsDescription": "Retatrutide, development designation LY3437943, is an investigational peptide acting as an agonist at three receptors: GLP-1, GIP and glucagon. Its CAS number is 2381089-83-2.\n\nThe identity position is unusually poor for a compound at this stage of development, and it needs setting out carefully. PubChem holds no record for retatrutide, for LY3437943 or for the CAS number, so PubChem cannot be cited as a source for this compound at all. FDA GSRS and GINAS records do exist, but they contain two conflicting entries: C187H281N43O60 at approximately 4091.5, and C221H342N46O68 at 4731.36.\n\nThose are not two ways of describing one substance; they differ by more than 600 mass units. The first figure appears to be a software default for an unresolved protein rather than a measurement, which is a known artefact in substance registries and a trap for anyone reading such a record at face value. The second is the better supported of the two, and it has independent corroboration: a 2026 paper in Drug and Alcohol Review (PMID 42559975) on the composition and labelling accuracy of products sold as retatrutide in Australia cites an expected mass for authentic retatrutide of approximately 4730.477 Da. That figure agrees with C221H342N46O68 and not with the lower entry.\n\nThis page states the uncertainty rather than resolving it. The exact molecular formula is recorded as not independently verified, with C221H342N46O68 noted as better supported. Presenting one of two conflicting registry entries as settled fact would misrepresent the state of the record.\n\nThat same Australian paper carries a warning that bears directly on material sold under this name. Its subject is composition and labelling accuracy in such products, and the existence of that study is itself informative: the accuracy of retatrutide-labelled products was considered a question worth investigating in the peer-reviewed literature. A reader should treat identity confirmation on this compound as necessary rather than optional, and the expected mass of approximately 4730.477 Da is the figure to confirm against.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 10, 15, 20, 30, 40 and 60 mg quantities. Those are fill masses. Sterility and endotoxin content are not established for research material and are not claimed. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "Phase 3 Progress, the Class Lean Mass Figure, and Anti-Doping Detection",
    "researchFocusDescription": "This compound is investigational, and the published material compiled for it is review literature on the incretin class plus two analytically specific papers.\n\nA review in the International Journal of Obesity (PMID 38302593) places retatrutide in the obesity development pipeline as a GLP-1, GIP and glucagon triple agonist that progressed to phase 3. Reaching phase 3 means a compound has passed earlier-phase hurdles sufficiently for a sponsor to commit to large confirmatory trials. It does not mean it has been shown to be safe and effective, and it is not an approval.\n\nThe glucagon receptor component is what distinguishes this compound from the dual agonists, and it is worth noting that it adds a receptor whose metabolic role points in a different direction from the incretins: glucagon raises hepatic glucose output and also increases energy expenditure. Engaging it alongside GLP-1 and GIP agonism is a deliberate balancing act rather than simply more of the same, which is why a triple agonist is a genuinely different pharmacological object from a dual one.\n\nThe most quantitatively useful reference is in Diabetes Care (PMID 38687506), on incretin pharmacotherapy. Across the class it reports roughly 15 to 24 per cent weight loss, and approximately 10 per cent or around 6 kg of lean mass loss. Those figures belong together. A weight reduction in the twenties per cent accompanied by six kilograms of lean tissue loss is a different outcome from the same weight reduction without it, and a summary quoting only the first number has omitted information the literature supplies. For this compound specifically, that is class-level data rather than a retatrutide-specific trial result.\n\nComparator context for the class is available in Cardiovascular Diabetology (PMID 36050763).\n\nOne further reference is unusual enough to flag. Work catalogued as PMC13578828 reports detection and excretion profiling of retatrutide in human plasma and urine by LC-HRMS, with implications for antidoping analysis. The development of a detection method is a signal in itself: analytical chemists build assays for substances they expect to encounter in doping control samples. Anyone subject to anti-doping rules should note that a validated detection method for this compound exists in the published literature.\n\nNo retatrutide-specific trial outcome appears among the references compiled for this page. Heramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status: Identity First, and Mass Is the Measurement",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSix properties are unverified. The exact molecular formula, which is not independently verified: FDA GSRS holds two conflicting entries and PubChem has no record, with C221H342N46O68 the better supported of the two, and this page states the uncertainty rather than resolving it. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. And sterility and endotoxin content, which are not established for research material.\n\nIdentity confirmation deserves priority on this product for a documented reason rather than a generic one. The composition and labelling accuracy of products sold as retatrutide has been the subject of a peer-reviewed study (PMID 42559975), which cites an expected mass for the authentic compound of approximately 4730.477 Da. That figure is the practical benchmark: a mass measurement that agrees with it supports identity, and one that does not, or a document that names the compound without reporting a mass at all, has not established what is in the vial.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry is the measurement that carries the information here; reverse-phase HPLC with UV detection adds a purity profile.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nRetatrutide is investigational and not approved in any jurisdiction, for any indication. Investigational means under study, which is the opposite of established. There is no approved labelling, no established dosing, no characterised adverse-effect profile outside trial settings and no post-marketing surveillance. Reaching phase 3 means a sponsor committed to large confirmatory trials; it does not mean safety and effectiveness were demonstrated.\n\nTwo further points are specific to this compound. Its exact molecular formula is not independently verified, with two conflicting registry entries and no PubChem record, so a purchaser cannot fully confirm identity from public sources. And the composition and labelling accuracy of products sold under this name has been examined in the peer-reviewed literature, which is a reason to treat material labelled as retatrutide with particular care.\n\nA validated LC-HRMS method for detecting retatrutide in human plasma and urine has been published with explicit reference to antidoping analysis. Anyone subject to anti-doping rules should understand that detection capability for this compound exists in the published literature.\n\nObesity and metabolic disease are conditions requiring clinical care, and approved medicines for them exist. No dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes; the percentages and masses above are reported study figures, not instructions.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is retatrutide?",
        "answer": "An investigational peptide, development designation LY3437943, acting as an agonist at three receptors: GLP-1, GIP and glucagon. Its CAS number is 2381089-83-2. It is not approved in any jurisdiction and has progressed to phase 3 in obesity development."
      },
      {
        "question": "Why is no PubChem record cited?",
        "answer": "Because there is none. PubChem holds no record for retatrutide, for LY3437943 or for the CAS number, so it cannot be cited as a source for this compound at all. That is an unusually poor identity position for a compound at this stage of development."
      },
      {
        "question": "What are the two conflicting formulas?",
        "answer": "FDA GSRS and GINAS records contain C187H281N43O60 at approximately 4091.5 and C221H342N46O68 at 4731.36. They differ by more than 600 mass units, so they are not two descriptions of one substance. The lower figure appears to be a software default for an unresolved protein rather than a measurement."
      },
      {
        "question": "Which formula is better supported?",
        "answer": "C221H342N46O68. It has independent corroboration: a 2026 paper in Drug and Alcohol Review (PMID 42559975) cites an expected mass for authentic retatrutide of approximately 4730.477 Da, which agrees with that formula and not with the lower entry. This page states the uncertainty rather than resolving it."
      },
      {
        "question": "Has product labelling accuracy been studied?",
        "answer": "Yes, and the existence of the study is informative in itself. The 2026 Drug and Alcohol Review paper examined the composition and labelling accuracy of products sold as retatrutide in Australia. That the question was considered worth peer-reviewed investigation is a reason to treat identity confirmation on this compound as necessary rather than optional."
      },
      {
        "question": "How should I confirm identity?",
        "answer": "By mass, against approximately 4730.477 Da. A mass measurement agreeing with that figure supports identity; one that does not, or a document naming the compound without reporting a mass at all, has not established what is in the vial. Mass spectrometry is the measurement that carries the information for this product."
      },
      {
        "question": "What does adding the glucagon receptor change?",
        "answer": "It makes this a genuinely different pharmacological object from a dual agonist rather than more of the same. Glucagon raises hepatic glucose output and also increases energy expenditure, so its metabolic role points in a different direction from the incretins. Engaging it alongside GLP-1 and GIP agonism is a deliberate balancing act."
      },
      {
        "question": "What weight and lean mass figures are reported for the class?",
        "answer": "A paper in Diabetes Care (PMID 38687506) reports roughly 15 to 24 per cent weight loss and approximately 10 per cent or around 6 kg of lean mass loss across incretin pharmacotherapy. Those belong together: a summary quoting only the weight figure omits information the literature supplies. For this compound it is class-level data, not a retatrutide-specific result."
      },
      {
        "question": "Does phase 3 mean it works?",
        "answer": "No. Reaching phase 3 means a compound passed earlier-phase hurdles sufficiently for a sponsor to commit to large confirmatory trials. It is a development milestone, not a demonstration of safety and effectiveness, and it is not an approval. No retatrutide-specific trial outcome appears among the references compiled for this page."
      },
      {
        "question": "Can this compound be detected in doping control?",
        "answer": "Yes. A validated LC-HRMS method for detecting retatrutide in human plasma and urine, with explicit reference to antidoping analysis, has been published (PMC13578828). Analytical chemists develop such assays for substances they expect to encounter in doping control samples, so the method's existence is itself a signal."
      }
    ],
    "keywords": {
      "primary": "retatrutide",
      "secondary": [
        "GLP-3RTA",
        "LY3437943",
        "retatrutide research peptide",
        "triple agonist peptide",
        "retatrutide molecular weight",
        "GLP-1 GIP glucagon agonist"
      ],
      "longTail": [
        "what is GLP-3RTA",
        "is GLP-3RTA retatrutide",
        "retatrutide molecular weight 4731",
        "retatrutide CAS 2381089-83-2",
        "retatrutide vs tirzepatide",
        "what is a triple agonist peptide",
        "is retatrutide FDA approved",
        "retatrutide glucagon receptor energy expenditure",
        "are retatrutide products mislabelled",
        "retatrutide certificate of analysis mass spectrometry"
      ],
      "intent": "Informational-commercial. The searcher wants to establish what GLP-3RTA is, confirm it is retatrutide, and understand how provisional the evidence is."
    },
    "unverified": [
      "EXACT MOLECULAR FORMULA - NOT INDEPENDENTLY VERIFIED. FDA GSRS holds two conflicting entries and PubChem has no record. C221H342N46O68 is the better supported of the two; the page states the uncertainty rather than resolving it.",
      "Salt form / counter-ion content for any Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for 10/20/30/60 mg presentations - no data supplied",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset",
      "Sterility and endotoxin content - not established for research material"
    ]
  },
  glutathione: {
    "shortDescription": "Glutathione is an endogenous tripeptide of glutamate, cysteine and glycine, abbreviated GSH. PubChem records it as CID 124886, formula C10H17N3O6S, molecular weight 307.33, CAS 70-18-8. Its free thiol oxidises readily in air to the disulfide dimer GSSG, a distinct chemical entity. Supplied for laboratory research use only. No jurisdiction approves it as a drug, and a search for an FDA-approved injectable glutathione product returned nothing.",
    "productDetailsTitle": "A Free Thiol That Will Not Sit Still",
    "productDetailsDescription": "Glutathione is a tripeptide of glutamate, cysteine and glycine, abbreviated GSH, and it is among the most abundant small molecules in living cells. PubChem records it as CID 124886, formula C10H17N3O6S, molecular weight 307.33, CAS 70-18-8. Unlike most compounds in this catalogue it is not a designed or investigational substance: it is an endogenous metabolite, a standard laboratory biochemical reagent, and a widely sold oral dietary supplement.\n\nIts defining chemical feature is the cysteine thiol. A free sulfhydryl group is reactive, and in air it oxidises readily: two GSH molecules couple through their thiols to form the disulfide dimer, glutathione disulfide, GSSG. That is not a degradation product in the vague sense of the word. It is a different compound with a different mass, different chemistry and, in biological terms, the opposite redox meaning. The ratio of reduced to oxidised glutathione is itself a standard measure of a cell's redox state, which is precisely why the distinction cannot be treated casually.\n\nThe consequence for supplied material is specific. The oxidised content of any given lot is unverified here, and a purity figure reported without reference to GSSG does not address it. A chromatographic purity result that counts the disulfide as part of the main component, or that was obtained under conditions where oxidation occurred during sample handling, says nothing useful about the reduced content of what is actually in the vial. If the reduced form is what an experiment requires, it should be quantified as such, with a method that resolves GSH from GSSG.\n\nThat question propagates into the label. Whether the 600 mg and 1500 mg figures refer to reduced glutathione content or to as-is mass including oxidised material is not stated, and the two readings are not interchangeable. Where exact reduced-GSH quantity matters, it should be measured rather than inferred from the presentation size.\n\nThis product ships as a solid sealed into a glass vial. It should be kept sealed and allowed to reach room temperature before opening, and prepared solutions of a free thiol are best treated as short-lived; no product-specific stability or solution stability study exists, so neither is claimed.",
    "researchFocusTitle": "Bioavailability: One Good Trial, One Conflicted Comparison",
    "researchFocusDescription": "The interesting scientific question about supplemental glutathione is not what it does inside a cell, which is well established, but whether taking it raises the amount inside cells at all. The two trials compiled here come down on different sides of that, and the difference between them is instructive.\n\nThe stronger study is a six-month randomised, double-blinded, placebo-controlled trial from Penn State published in the European Journal of Nutrition (PMID 24791752). Fifty-four non-smoking adults received oral GSH at 250 or 1000 mg per day. At six months, the high-dose group showed mean increases of 30 to 35 per cent in erythrocytes, plasma and lymphocytes and 260 per cent in buccal cells, all with P below 0.05; the low-dose group showed 17 per cent in blood and 29 per cent in erythrocytes. Increases were dose- and time-dependent. The whole-blood oxidised-to-reduced ratio decreased at six months, and natural killer cell cytotoxicity increased more than two-fold versus placebo at three months in the high-dose group. The authors state this shows for the first time that daily oral GSH increased body compartment stores.\n\nTwo features of that trial deserve emphasis. Six months is a long duration for a supplement study, and the effects were dose- and time-dependent, which is the pattern a real pharmacological effect produces. But the increases returned to baseline after a one-month washout. Whatever was achieved was maintained only while supplementation continued, which is a meaningful qualification on any claim about replenishing stores.\n\nThe second study pulls the other way and must be read with its conflict in view. A three-week randomised crossover in Redox Biology (PMID 26262996) compared a sublingual GSH form against oral GSH and N-acetylcysteine in twenty volunteers with metabolic syndrome. It states at the outset that GSH's very low bioavailability limits the interest of a supplementation, and reports increased total and reduced plasma GSH and a higher GSH to GSSG ratio, P equals 0.003, for sublingual versus oral, plus increased plasma vitamin E only in the sublingual group. Two of the four authors list affiliation with Laboratoires Le Stum, the company behind the sublingual product the study favours.\n\nSo a trial with no stated commercial interest in the oral route found oral GSH raised tissue stores over six months, while a shorter study authored in part by a company selling a sublingual alternative opened by dismissing oral bioavailability and found its own product superior. That does not make the second study wrong, but a reader weighing the bioavailability question should see both the design difference and the disclosed interest.\n\nHeramino has not conducted research on this compound, and neither trial used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status, and Why a Purity Figure Is Not Enough Here",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFour properties are unverified. The oxidised GSSG content of any given lot: the free thiol oxidises readily in air, the disulfide dimer is a distinct chemical entity, and this is not addressed by a purity figure reported without reference to it. Purity. Product-specific stability and solution stability, for which no study exists. And whether the 600 mg and 1500 mg figures are reduced-GSH content or as-is mass including oxidised material, which is not stated.\n\nThe first of those is the one that makes a generic purity claim inadequate for this compound. A high purity figure is compatible with substantial oxidation if the method does not separate GSH from GSSG, or if oxidation occurred during sample preparation. Resolving the two requires a method chosen for the purpose, such as reverse-phase HPLC with conditions that separate them, or a thiol-specific assay for reduced content.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nGlutathione holds no drug approval anywhere, and a search for an FDA-approved injectable form of it returned nothing. That last point is worth stating directly because injectable glutathione is widely promoted. The absence of an approved injectable product means no regulator has reviewed any such preparation for safety, effectiveness, sterility or labelling.\n\nThe regulatory position of this substance is layered in a way that invites confusion. Glutathione is an endogenous metabolite, a standard laboratory biochemical reagent, and lawfully sold in many jurisdictions as an oral dietary supplement. None of that makes the material supplied here a supplement or a medicine. It is research-grade material sold for laboratory use, not formulated, not assessed for human consumption, and not offered for ingestion or injection.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The milligram-per-day figures appearing in the trial descriptions above are reported study parameters, not instructions.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid chemical powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is glutathione?",
        "answer": "An endogenous tripeptide of glutamate, cysteine and glycine, abbreviated GSH, and one of the most abundant small molecules in living cells. PubChem records it as CID 124886, formula C10H17N3O6S, molecular weight 307.33, CAS 70-18-8. It is also a standard laboratory reagent and a widely sold oral dietary supplement."
      },
      {
        "question": "What is GSSG, and why should I care about it?",
        "answer": "Glutathione disulfide, formed when two GSH molecules couple through their cysteine thiols on exposure to air. It is a distinct compound with a different mass and the opposite redox meaning, not a vague degradation product. The ratio of reduced to oxidised glutathione is itself a standard measure of cellular redox state, so the two cannot be conflated."
      },
      {
        "question": "Does a purity figure tell me the reduced content?",
        "answer": "Not reliably. A high purity result is compatible with substantial oxidation if the analytical method does not separate GSH from GSSG, or if oxidation occurred during sample handling. Resolving the two needs a method chosen for the purpose, such as HPLC conditions that separate them or a thiol-specific assay for reduced content."
      },
      {
        "question": "Do the 600 mg and 1500 mg figures refer to reduced glutathione?",
        "answer": "Not stated, and that is recorded as unverified. Whether those figures are reduced-GSH content or as-is mass including oxidised material is not established for this product, and the two readings are not interchangeable. Where exact reduced-GSH quantity matters, it should be measured rather than inferred from the presentation size."
      },
      {
        "question": "Does oral glutathione actually raise tissue levels?",
        "answer": "The best evidence available here says yes, over months. Across six months, a randomised, double-blinded, placebo-controlled trial in 54 adults (PMID 24791752) measured mean rises at the 1000 mg daily dose of 30 to 35 per cent through erythrocytes, plasma and lymphocytes, and of 260 per cent in buccal cells, at P below 0.05, with the response scaling to both dose and duration."
      },
      {
        "question": "Did those increases persist?",
        "answer": "No. They returned to baseline after a one-month washout. Whatever was achieved was maintained only while supplementation continued, which is an important qualification on claims about replenishing or restoring stores. The trial also reported a decreased whole-blood oxidised-to-reduced ratio at six months and more than doubled natural killer cell cytotoxicity versus placebo at three months."
      },
      {
        "question": "Why does another study say bioavailability is very low?",
        "answer": "A three-week crossover in Redox Biology (PMID 26262996) opens by stating that GSH's very low bioavailability limits the interest of a supplementation, and found a sublingual form superior to oral. Two of its four authors list affiliation with Laboratoires Le Stum, the company behind that sublingual product. The disclosed interest and the much shorter duration are both relevant to weighing it against the six-month trial."
      },
      {
        "question": "Is there an approved injectable glutathione product?",
        "answer": "None was identified. That is worth stating plainly because injectable glutathione is widely promoted. The absence of an approved product means no regulator has reviewed any such preparation for safety, effectiveness, sterility or labelling. This material is not supplied for injection and no sterility claim is made for it."
      },
      {
        "question": "If glutathione is sold as a supplement, why is this research use only?",
        "answer": "Because the regulatory position attaches to finished supplement products, not to this material. Glutathione is lawfully sold as an oral supplement in many jurisdictions by manufacturers who have taken on the applicable obligations. What is supplied here is research-grade material: not formulated, not assessed for human consumption, and not offered for ingestion."
      },
      {
        "question": "How should solutions of this compound be treated?",
        "answer": "As short-lived. A free thiol oxidises readily in air, so a prepared solution begins converting to the disulfide from the moment it is made. No product-specific stability or solution stability study exists for this material and neither is claimed, so where reduced content matters it should be verified at the point of use rather than assumed from preparation time."
      }
    ],
    "keywords": {
      "primary": "Glutathione",
      "secondary": [
        "GSH",
        "reduced glutathione",
        "glutathione molecular weight",
        "glutathione CAS 70-18-8",
        "GSH vs GSSG",
        "glutathione bioavailability"
      ],
      "longTail": [
        "what is glutathione",
        "does oral glutathione work",
        "glutathione molecular formula C10H17N3O6S",
        "GSH GSSG ratio oxidative stress",
        "why is glutathione a gamma peptide bond",
        "glutathione gamma-glutamyltransferase degradation",
        "is injectable glutathione FDA approved",
        "glutathione Ellman assay thiol",
        "glutathione vs N-acetylcysteine",
        "glutathione certificate of analysis"
      ],
      "intent": "Informational with a verification component. The searcher wants to know what glutathione is, whether supplementation works, and how GSH differs from GSSG."
    },
    "unverified": [
      "Oxidised (GSSG) content for any given lot - the free thiol oxidises readily in air and the disulfide dimer is a distinct chemical entity; not addressed by a purity figure reported without reference to it",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Product-specific stability and solution stability - no study supplied, none claimed",
      "Whether the 600 mg and 1500 mg figures are reduced-GSH content or as-is mass including oxidised material - not stated"
    ]
  },
  ipamorelin: {
    "shortDescription": "Ipamorelin is a synthetic pentapeptide that acts as an agonist at the ghrelin receptor, GHS-R1a. PubChem records it as CID 9831659, formula C38H49N9O5, molecular weight 711.9, CAS 170851-70-4. Supplied as a solid for laboratory research use only. It is not approved in any jurisdiction and is prohibited in sport.",
    "productDetailsTitle": "A Five-Residue Agonist at a Different Receptor From the GRF Analogues",
    "productDetailsDescription": "Ipamorelin is a small synthetic peptide of five residues. PubChem records it as CID 9831659, formula C38H49N9O5, molecular weight 711.9, CAS 170851-70-4. At under 712 daltons it is one of the smaller peptides in this catalogue, and the formula contains no sulfur, so there is no disulfide bridge and none of the oxidation-state ambiguity that complicates larger peptides.\n\nIts classification matters for understanding what it is and is not. Ipamorelin is a growth hormone secretagogue acting at the ghrelin receptor, GHS-R1a. That is a different pathway from the growth hormone releasing factor analogues, which act at the GHRH receptor. Both pathways converge on pituitary growth hormone release, which is why the two kinds of compound are often discussed together, but they are pharmacologically distinct: different receptors, different signalling, different regulation. Literature about one does not substitute for literature about the other, and a product name that pairs them does not make them one mechanism.\n\nIpamorelin is usually described as selective, meaning it stimulates growth hormone release with comparatively little effect on other pituitary hormones such as cortisol and prolactin, which earlier secretagogues affected more. Selectivity in receptor pharmacology is always a matter of degree established against specific comparators, and the sources compiled for this page concern the GHS-R1a system in general rather than a selectivity profile for this molecule specifically. The description is therefore reported here as the compound's characterisation rather than as a finding this page can cite.\n\nAs a pentapeptide, this compound is analytically simpler than most in this catalogue. A mass of 711.9 is unambiguous and easily confirmed, and a short synthetic sequence admits fewer closely related impurities than a long one. The gaps that remain are therefore the ordinary lot-level ones rather than questions about what the molecule is.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 5 mg and 10 mg quantities. That is a fill mass rather than a statement of peptide content; salt form and counter-ion content are not characterised here and both affect molar calculations. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "The Ghrelin Receptor System, and a Result That Belongs to Another Compound",
    "researchFocusDescription": "The references compiled for this product describe the receptor system ipamorelin acts on rather than the compound itself, and the distinction is worth keeping in view throughout.\n\nThe ghrelin and GHS-R1a system is broader than growth hormone. Work in Neuropeptides (PMID 33333485) surveys its involvement in endoplasmic reticulum stress, oxidative stress and autophagy, which places the receptor in cellular processes some distance from pituitary endocrinology. A review in Endocrine Development (PMID 28873385) addresses ghrelin and growth directly. Together they establish that GHS-R1a is a genuine and well-studied receptor with effects beyond the one it is best known for, which is a reason to expect that an agonist at it may do more than raise growth hormone.\n\nThe most frequently cited result in this area needs careful attribution. A paper in the Annals of the New York Academy of Sciences (PMID 18056963) examined GHS-R1a agonists in ageing and reported that MK-0677 restored episodic growth hormone amplitude in elderly subjects. That is a human finding, and it is the strongest evidence in these references that a GHS-R1a agonist can do something measurable in people.\n\nMK-0677 is not ipamorelin. It is a different compound, orally active and non-peptide, and the result belongs to it. Restoration of episodic amplitude is a particularly specific finding: it is about the pattern of release, not merely the amount, and restoring pulsatile amplitude in older subjects whose pulses have flattened is a different claim from raising a hormone level. Whether ipamorelin does the same has not been shown in the sources available here, and reasoning from the receptor they share to equivalent effects is extrapolation.\n\nThat pattern is common across this part of the catalogue and worth naming. Evidence exists for the receptor and for certain compounds that act on it, and gets applied to other compounds at the same receptor. Receptor sharing makes a hypothesis reasonable; it does not transfer a result. Agonists at one receptor routinely differ in potency, efficacy, bias and duration, and any of those can change an outcome.\n\nNo human trial result for ipamorelin specifically appears among the references compiled for this page. Heramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFour properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations, for which no data is provided. Product-specific stability, shelf life and reconstituted stability, for which no study exists. And purity.\n\nFor a small peptide with an established identity, salt form is proportionally the most consequential of those. A counter-ion contributing fifty or a hundred mass units against a peptide of 711.9 represents a much larger fractional correction than the same counter-ion against a peptide of four thousand. A molar calculation from a fill mass can therefore be meaningfully wrong on a compound this size if the salt form is assumed rather than determined.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present against the catalogued mass of 711.9, and reverse-phase HPLC with UV detection gives a purity profile. Both are methods a researcher might apply rather than methods applied to this lot.",
    "complianceNoticeTitle": "Research Use Only, and Prohibition in Sport",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nIpamorelin is not approved as a medicine in any jurisdiction, for any indication. There is no approved labelling, no established dosing and no post-marketing surveillance. No growth hormone secretagogue is approved for treating adult-onset or childhood-onset growth hormone deficiency.\n\nIt is also prohibited in sport. Athletes subject to anti-doping rules should treat growth hormone secretagogues as restricted substances, with sanctions available under the applicable anti-doping code independently of any other legal position.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published research on the ghrelin receptor system and on other compounds acting at it; it is educational content, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is ipamorelin?",
        "answer": "A synthetic pentapeptide that acts as an agonist at the ghrelin receptor, GHS-R1a. PubChem records it as CID 9831659, formula C38H49N9O5, molecular weight 711.9, CAS 170851-70-4. It is not approved in any jurisdiction and is prohibited in sport."
      },
      {
        "question": "How does it differ from CJC-1295 or sermorelin?",
        "answer": "By receptor. Ipamorelin acts at the ghrelin receptor GHS-R1a; the growth hormone releasing factor analogues act at the GHRH receptor. Both pathways converge on pituitary growth hormone release, which is why they are discussed together, but they are pharmacologically distinct in receptor, signalling and regulation."
      },
      {
        "question": "Is ipamorelin selective?",
        "answer": "It is usually characterised that way, meaning it stimulates growth hormone release with comparatively little effect on other pituitary hormones such as cortisol and prolactin. The sources compiled for this page concern the GHS-R1a system in general rather than a selectivity profile for this molecule, so that description is reported as its characterisation rather than as a result this page can cite."
      },
      {
        "question": "What did the MK-0677 study show?",
        "answer": "That MK-0677 restored episodic growth hormone amplitude in elderly subjects (PMID 18056963). That is a notably specific finding: it concerns the pattern of release rather than merely the amount, and restoring flattened pulsatile amplitude is a different claim from raising a hormone level."
      },
      {
        "question": "Does the MK-0677 result apply to ipamorelin?",
        "answer": "No. MK-0677 is a different compound, orally active and non-peptide, and the result belongs to it. Sharing a receptor makes a hypothesis about ipamorelin reasonable but does not transfer the finding. Agonists at one receptor routinely differ in potency, efficacy, signalling bias and duration, and any of those can change an outcome."
      },
      {
        "question": "Is there a human trial result for ipamorelin itself?",
        "answer": "None appears among the references compiled for this page. The available sources describe the ghrelin and GHS-R1a system and a result for a different agonist at that receptor. Claims about growth hormone elevation or body composition in humans attributable to ipamorelin specifically do not have a published trial behind them here."
      },
      {
        "question": "What else does the ghrelin receptor do?",
        "answer": "More than growth hormone release. Work in Neuropeptides (PMID 33333485) surveys GHS-R1a involvement in endoplasmic reticulum stress, oxidative stress and autophagy, and a review in Endocrine Development (PMID 28873385) addresses ghrelin and growth. An agonist at a receptor with that breadth should be expected to have effects beyond the one it is named for."
      },
      {
        "question": "Why does salt form matter more for a small peptide?",
        "answer": "Because the counter-ion is a larger fraction of the total mass. A counter-ion contributing fifty or a hundred mass units against a peptide of 711.9 is a much bigger proportional correction than the same counter-ion against a peptide of four thousand. A molar calculation from fill mass can be meaningfully wrong here if salt form is assumed rather than determined."
      },
      {
        "question": "Does this peptide have a disulfide bridge?",
        "answer": "No. The formula C38H49N9O5 contains no sulfur, so there are no cysteine residues and no disulfide bridge. Combined with its short sequence, that makes ipamorelin one of the analytically simpler compounds in this catalogue: the mass of 711.9 is unambiguous and few closely related impurities are possible."
      },
      {
        "question": "Is it banned in sport?",
        "answer": "Yes. Ipamorelin is prohibited in sport. Athletes subject to anti-doping rules should treat growth hormone secretagogues as restricted substances, with sanctions available under the applicable anti-doping code independently of any other legal position."
      }
    ],
    "keywords": {
      "primary": "ipamorelin",
      "secondary": [
        "ipamorelin peptide",
        "selective growth hormone secretagogue",
        "GHS-R1a agonist",
        "ipamorelin molecular weight",
        "pentapeptide secretagogue",
        "ghrelin receptor agonist"
      ],
      "longTail": [
        "what is ipamorelin",
        "is ipamorelin selective",
        "ipamorelin vs GHRP-6",
        "ipamorelin vs sermorelin",
        "ipamorelin molecular formula C38H49N9O5",
        "ipamorelin CAS 170851-70-4",
        "does selective mean safer peptide",
        "why use a secretagogue instead of growth hormone",
        "ipamorelin biased agonism",
        "ipamorelin acetate salt molar calculation"
      ],
      "intent": "Informational. The searcher wants to understand what ipamorelin is, what its selectivity actually means, and how it compares with other secretagogues."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim"
    ]
  },
  kisspeptin: {
    "shortDescription": "Kisspeptin-10 is a decapeptide agonist at GPR54, the kisspeptin receptor, which sits upstream of GnRH in the reproductive endocrine axis. PubChem records it as CID 25240297, formula C63H83N17O14, molecular weight 1302.4, CAS 374675-21-5. It has been studied in humans as an investigational diagnostic probe. Which kisspeptin length is supplied, the 10-residue or the 54-residue form, is not verified. Supplied for laboratory research use only and not approved in any jurisdiction.",
    "productDetailsTitle": "Which Kisspeptin? The 10-Residue and 54-Residue Forms Are Not Interchangeable",
    "productDetailsDescription": "Kisspeptin-10 is a decapeptide acting as an agonist at GPR54, also called KISS1R, the kisspeptin receptor. PubChem records it, matched on the name kisspeptin-10, as CID 25240297, formula C63H83N17O14, molecular weight 1302.4, CAS 374675-21-5.\n\nIts position in the endocrine hierarchy is what makes it interesting. Kisspeptin signalling sits upstream of gonadotropin-releasing hormone: kisspeptin neurons stimulate GnRH neurons, which drive pituitary release of LH and FSH, which in turn drive gonadal steroid production. A compound acting at that upstream node probes the axis one step higher than GnRH does, and as the research section shows, that turned out to matter.\n\nThe identity question specific to this product is chain length. Kisspeptin exists in forms of different lengths, and kisspeptin-10 and kisspeptin-54 are not interchangeable. They differ in mass substantially and in pharmacokinetics, and the human literature largely uses the 54-residue form. Which length is supplied here is unverified. That matters in two directions: a molar calculation from a fill mass requires the right molecular weight, and comparing results against published human work requires knowing whether the same species is in hand. The identifiers on this page belong to the 10-residue form, which is the name the product carries.\n\nA second, subtler gap concerns oxidation. The kisspeptin-10 sequence terminates in a phenylalanine amide and contains oxidation-sensitive residues. Oxidised species are mass-shifted and detectable only if sought: a methionine sulfoxide adds sixteen mass units, which a well-resolved instrument sees easily and a purity percentage does not report at all. Methionine oxidation status is unverified for this product.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 5 mg and 10 mg quantities. Those are fill masses rather than statements of peptide content; salt form and counter-ion content are not characterised here and both affect molar calculations. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "A Diagnostic Test That Outperformed Its Established Comparators",
    "researchFocusDescription": "The strongest result for this compound is not therapeutic. It is diagnostic, and it is unusually clean for anything in this catalogue.\n\nInvestigators at Boston Children's Hospital and Massachusetts General Hospital, reporting in the Journal of Clinical Endocrinology and Metabolism (PMID 32232399), tracked a cohort of sixteen children whose puberty was delayed or had stalled, thirteen boys and three girls, reviewing them at six-month intervals. Each received a kisspeptin stimulation test, and the LH response was compared against eventual pubertal outcome.\n\nThe separation was complete. All eight participants whose LH rose to 0.8 mIU/mL or more subsequently progressed through puberty. All eight whose LH response was 0.4 mIU/mL or below reached age eighteen without physical signs of puberty. P equals 0.0002.\n\nTwo things make that notable. First, there were no intermediate outcomes: the test sorted the cohort into two groups with no overlap, which is rare in clinical prediction. Second, and more significant, the kisspeptin stimulation test outperformed GnRH-stimulated LH, inhibin B and genetic testing. Beating one established comparator is interesting; beating the established hormonal, biochemical and genetic approaches together suggests the upstream position of the kisspeptin node is doing real diagnostic work, because a probe one step higher in the axis can distinguish a dormant-but-intact system from an absent one in a way a downstream probe cannot.\n\nThe cohort was sixteen children. That is small, and a perfect separation in a small sample will almost certainly soften in a larger one. The article type includes Clinical Trial, Phase I. This is a promising diagnostic result requiring confirmation, not an established test.\n\nThe second reference is a negative result, and it is included because negative results of this kind are more useful than they look. Work from Utrecht University in PLoS One (PMID 28650956) tested four putative kisspeptin antagonists, p234, p271, p354 and p356. None prevented or lowered the KP10-induced intracellular calcium response in CHEM1 cells stably expressing human GPR54, and in female dogs none lowered basal plasma LH or the KP10-induced LH response. The authors concluded these four compounds had no antagonistic effects in vitro or in vivo.\n\nThat is a tool-validation finding, and it matters to anyone designing experiments in this area: four compounds published and circulated as kisspeptin antagonists did not antagonise the receptor in either system tested. An experiment relying on one of them as a blocking control would produce an uninterpretable result.\n\nNo therapeutic outcome for kisspeptin appears among these references. Heramino has not conducted research on this compound, and neither study used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSix properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. Which kisspeptin length is supplied, kisspeptin-10 or kisspeptin-54, the two differing in mass and pharmacokinetics with the human literature largely using the 54-residue form. And methionine oxidation status, the sequence containing oxidation-sensitive residues whose oxidised forms are mass-shifted and detectable only if sought.\n\nThose last two are the ones that would change an experiment's interpretation rather than its arithmetic. Chain length determines whether published human data is comparable at all. Oxidation status is invisible to a purity figure: a sample can report well on a chromatographic purity method while containing a meaningful proportion of an oxidised species, because the measurement was not looking for it.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms chain length and resolves oxidation, a methionine sulfoxide adding sixteen mass units against 1302.4. Reverse-phase HPLC with UV detection gives a purity profile.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nKisspeptin is not approved as a medicine in any jurisdiction, for any indication. It has been studied in humans as an investigational diagnostic probe of the reproductive endocrine axis, under regulatory oversight with clinical monitoring, in a phase I setting. Being studied as an investigational diagnostic is not the same as being an approved diagnostic, and the promising result described on this page requires confirmation in a larger cohort before it could be one.\n\nThe diagnostic framing deserves one explicit caution. Delayed puberty and disorders of the reproductive endocrine axis are clinical conditions requiring specialist assessment. The stimulation test described above was performed in a hospital research setting with endocrine measurement and interpretation by clinicians. Nothing on this page is a basis for any assessment outside such a setting.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The LH threshold values quoted above are reported study measurements, not instructions. The scientific information here describes published research; it is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is kisspeptin-10?",
        "answer": "A decapeptide agonist at GPR54, also called KISS1R, the kisspeptin receptor. PubChem records it as CID 25240297, formula C63H83N17O14, molecular weight 1302.4, CAS 374675-21-5. It is not approved in any jurisdiction and has been studied in humans as an investigational diagnostic probe."
      },
      {
        "question": "Where does kisspeptin sit in the hormonal axis?",
        "answer": "Upstream of gonadotropin-releasing hormone. Kisspeptin neurons stimulate GnRH neurons, which drive pituitary release of LH and FSH, which drive gonadal steroid production. Acting at that node probes the axis one step higher than GnRH does, which turns out to matter diagnostically."
      },
      {
        "question": "Is this the 10-residue or the 54-residue form?",
        "answer": "Unverified, and the two are not interchangeable. They differ substantially in mass and in pharmacokinetics, and the human literature largely uses the 54-residue form. The identifiers on this page belong to the 10-residue form, which is the name the product carries, but the supplied length is not confirmed."
      },
      {
        "question": "Why does chain length matter?",
        "answer": "In two ways. A molar calculation from a fill mass needs the correct molecular weight, so the arithmetic depends on it. And comparing results against published human work requires knowing whether the same species is in hand, since most of that work used kisspeptin-54."
      },
      {
        "question": "What did the puberty study find?",
        "answer": "In sixteen children with delayed or stalled puberty followed every six months (PMID 32232399), all eight whose LH rose to 0.8 mIU/mL or more subsequently progressed through puberty, and all eight whose LH response was 0.4 mIU/mL or below reached age eighteen without physical signs of puberty. P equals 0.0002."
      },
      {
        "question": "How does that compare with existing tests?",
        "answer": "It outperformed GnRH-stimulated LH, inhibin B and genetic testing. Beating the established hormonal, biochemical and genetic approaches together suggests the upstream position of the kisspeptin node is doing real diagnostic work, distinguishing a dormant-but-intact axis from an absent one in a way a downstream probe cannot."
      },
      {
        "question": "How much weight should that result carry?",
        "answer": "It is promising rather than established. The cohort was sixteen children, which is small, and a perfect separation with no intermediate outcomes will almost certainly soften in a larger sample. The article type includes Clinical Trial, Phase I. Confirmation in a larger cohort would be needed before this is a clinical test."
      },
      {
        "question": "What was the negative antagonist finding?",
        "answer": "Four putative kisspeptin antagonists, p234, p271, p354 and p356, showed no antagonistic effects (PMID 28650956). None prevented or lowered the KP10-induced calcium response in CHEM1 cells expressing human GPR54, and in female dogs none lowered basal plasma LH or the KP10-induced LH response."
      },
      {
        "question": "Why does that negative result matter?",
        "answer": "Because it is a tool-validation finding with direct bearing on experimental design. Four compounds published and circulated as kisspeptin antagonists did not antagonise the receptor in either system tested. An experiment relying on one of them as a blocking control would produce an uninterpretable result."
      },
      {
        "question": "How would I check for oxidation?",
        "answer": "By mass. A methionine sulfoxide adds sixteen mass units against 1302.4, which a well-resolved instrument sees easily. A chromatographic purity percentage does not report it, so a sample can look good on purity while containing a meaningful proportion of an oxidised species, because the measurement was not looking for it."
      }
    ],
    "keywords": {
      "primary": "Kisspeptin",
      "secondary": [
        "kisspeptin-10",
        "KP10",
        "kisspeptin molecular weight",
        "kisspeptin-54",
        "GPR54 agonist",
        "metastin"
      ],
      "longTail": [
        "what is kisspeptin",
        "kisspeptin-10 vs kisspeptin-54",
        "kisspeptin molecular formula C63H83N17O14",
        "kisspeptin CAS 374675-21-5",
        "kisspeptin stimulation test delayed puberty",
        "does kisspeptin raise LH",
        "kisspeptin GPR54 KISS1R",
        "kisspeptin antagonist p234 does not work",
        "kisspeptin amidation activity",
        "kisspeptin certificate of analysis"
      ],
      "intent": "Informational. The searcher wants to know what kisspeptin is, how kisspeptin-10 differs from kisspeptin-54, and what the human evidence shows."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "WHICH KISSPEPTIN LENGTH IS SUPPLIED - kisspeptin-10 versus kisspeptin-54; different mass and pharmacokinetics, and the human literature largely uses the 54-residue form",
      "Methionine oxidation status - the kisspeptin-10 sequence terminates in a Phe-amide and contains oxidation-sensitive residues; oxidised species are mass-shifted and detectable only if sought"
    ]
  },
  klow: {
    "shortDescription": "Klow is a multi-component research blend supplied in a single 80 mg vial. The four-component composition commonly associated with this name is not verified for this product, and no component quantities are stated, so no molar calculation of any kind is possible. No component is approved in any jurisdiction, and TB-500 and thymosin beta-4 are prohibited in sport under WADA Prohibited List section S2. Supplied for laboratory research use only.",
    "productDetailsTitle": "Four Components, and the Verification Gaps Multiply",
    "productDetailsDescription": "This is a four-component blend, and the defensible thing to say about it is what is not established rather than what is intended.\n\nThe composition commonly marketed under this name combines a copper tripeptide with three peptides associated with repair, recovery and anti-inflammatory research. That four-component composition is the commonly marketed one and is not verified for this product. It is recorded as unverified rather than presented as a specification.\n\nNo component quantities are given. The listing states a standard composition with no individual masses, against a total presentation of 80 mg. The consequence is categorical: no molar calculation of any kind is possible for any component. A researcher cannot determine what concentration of anything a prepared solution contains, cannot match any published exposure, and cannot reproduce their own earlier preparation except by drawing from the same vial.\n\nTwo components carry documented identity hazards, both set out on their own pages in this catalogue and both relevant here.\n\nTB-500 names two substances. Full-length thymosin beta-4 is CID 16132341 via CAS 77591-33-4, formula C212H350N56O78S, molecular weight approximately 4963. The acetylated fragment Ac-LKKTETQ is CID 62707662 via CAS 885340-08-9, formula C38H68N10O14, molecular weight 889.0. Those lookups succeed by CAS; name-based lookups fail entirely, PubChem holding no record under TB-500, Ac-LKKTETQ or thymosin beta 4 (17-23). The arithmetic self-confirms: unacetylated LKKTETQ is CID 10169788 at 847.0, and 889.0 minus 847.0 is exactly 42.0, one acetyl group. Which entity is present here is unverified, and the two differ roughly 5.6-fold in mass.\n\nKPV carries a database name collision. The tripeptide Lys-Pro-Val is CID 125672, formula C16H30N4O4, molecular weight 342.43, verified through the explicit sequence name. A bulk lookup under the abbreviation KPV returns CID 13294447, formula C11H12O3, molecular weight 192.21, which is not a tripeptide at all; that result was rejected.\n\nTwo further gaps come from mixing these materials. Copper content and copper-to-peptide stoichiometry are not stated, and copper is redox-active, making its quantity a specification in its own right. And the chemical compatibility of a copper(II) complex with oxidation-sensitive peptides sharing a vial over time has no stability study behind it. The solid is hygroscopic; let a sealed vial reach room temperature before opening.",
    "researchFocusTitle": "No Combination Evidence, and Four Components Make It Worse",
    "researchFocusDescription": "No study examining this four-component combination against its components was identified. That absence is the research position for this product.\n\nComponent evidence is documented on the individual pages in this catalogue, at the copper tripeptide, BPC-157, TB-500 and KPV entries, and is not restated here. That separation is deliberate. Reprinting component evidence on a blend page encourages the inference that evidence for the parts is evidence for the whole, which is the specific error this page exists to avoid.\n\nMoving from a two-component blend to a four-component one does not add one problem; it multiplies several.\n\nCombination pharmacology becomes combinatorially harder. With two components there is one pairwise interaction to characterise. With four there are six pairwise interactions plus higher-order ones, and any of them could be additive, synergistic, antagonistic or something none of those words describes. Establishing the behaviour of a four-component mixture empirically is a substantial research programme, and none of it has been done here.\n\nAttribution becomes effectively impossible. An experiment using a fixed four-component blend cannot say which component, or which interaction, produced an observed effect. Resolving that would require single-agent arms for all four plus the combinations of interest, which requires each compound separately at known quantities. A blend at an unknown ratio forecloses the entire design.\n\nIdentity uncertainty compounds. One component's molecular identity is open by a factor of 5.6, another's name collides with an unrelated database entry, and the copper component's metal content is unstated. Each of those alone would warrant confirmation before quantitative work. Together, in one vial with no stated masses, they mean the material's composition is not characterised in any respect that would let a result be reproduced.\n\nThe chemical question is also sharper here. A copper(II) complex is a redox-active metal source, and this blend includes more oxidation-sensitive peptide material than a three-component one. Whether the mixture retains its composition over time is uncharacterised, and a mixture that is not chemically stable is not a reproducible experimental input whatever its pharmacology.\n\nA researcher wanting to study these compounds would be better served by the individual catalogue entries, where identity is better established and quantities are stated. Heramino has not conducted research on this product or on the combination.",
    "qualityPurityTitle": "Verification Status: Composition Itself Is Unverified",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nTen properties are unverified. The actual composition, the four-component composition stated being the commonly marketed one and not verified for this product. All component quantities, the listing stating a standard composition with no masses, so that no molar calculation of any kind is possible. Which TB-500 entity is present, full-length thymosin beta-4 at approximately 4963 Da or the Ac-LKKTETQ fragment at approximately 889 Da. Copper content and copper-to-peptide stoichiometry, copper being redox-active and its quantity a specification in its own right. The chemical compatibility of a copper(II) complex with oxidation-sensitive peptides in a shared vial over time, no stability study being supplied. Any evidence for the combination as distinct from the components, none having been identified. Salt form and counter-ion content. Peptide content against fill mass. Product-specific stability, shelf life and reconstituted stability. And purity.\n\nA purity figure is close to meaningless on this product. For a deliberate mixture the main chromatographic peak is only one intended component, so a percentage quoted without identifying which peak it describes cannot be interpreted; and with the composition itself unverified there is no reference against which to assess any figure. What this material would need is per-component identification and quantification by mass spectrometry and quantitative HPLC against reference standards for each compound, plus elemental analysis or ICP-MS for copper.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this product beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "Research Use Only, and Prohibition in Sport",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nNo component is approved anywhere. No constituent of this blend is an approved medicine in any jurisdiction, for any indication, and the combination is not approved either. There is no approved labelling, no established dosing and no post-marketing surveillance for any part of it.\n\nTB-500 and thymosin beta-4 are prohibited in sport under section S2 of the WADA Prohibited List, as set out in the USADA athlete advisory. That prohibition applies at all times, in and out of competition, and covers both names and therefore both substances either could denote. Inclusion in a blend changes nothing: an athlete subject to anti-doping rules who uses this product is exposed to sanctions under the applicable code, and because component quantities are unstated the exposure cannot be assessed in advance at all.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes chemical identity and the limits of the available evidence; it is educational content, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream, with attention to local requirements for metal-bearing waste.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is in this blend?",
        "answer": "The composition commonly marketed under this name combines a copper tripeptide with three peptides associated with repair, recovery and anti-inflammatory research. That composition is not verified for this product and is recorded as unverified rather than presented as a specification. Component evidence is documented on the individual component pages in this catalogue."
      },
      {
        "question": "How much of each component is present?",
        "answer": "Not stated. The listing gives a standard composition with no individual masses against an 80 mg total. The consequence is categorical rather than approximate: no molar calculation of any kind is possible for any component, so a prepared solution's concentration cannot be determined for anything in it."
      },
      {
        "question": "Why is a four-component blend harder than a two-component one?",
        "answer": "Because the interactions multiply. Two components give one pairwise interaction to characterise; four give six pairwise interactions plus higher-order ones, any of which could be additive, synergistic, antagonistic or something else. Establishing the behaviour of a four-component mixture empirically is a substantial research programme, and none of it has been done."
      },
      {
        "question": "Which TB-500 entity is present?",
        "answer": "Unverified. Full-length thymosin beta-4 is CID 16132341 via CAS 77591-33-4 at approximately 4963 Da; the acetylated fragment Ac-LKKTETQ is CID 62707662 via CAS 885340-08-9 at 889.0 Da. They differ roughly 5.6-fold in mass, so the molar amount present differs by that factor depending on which is there."
      },
      {
        "question": "What is the KPV name collision?",
        "answer": "A database trap. The tripeptide Lys-Pro-Val is CID 125672, formula C16H30N4O4, molecular weight 342.43, found by searching the explicit sequence name. A bulk lookup under the abbreviation KPV returns CID 13294447, formula C11H12O3, molecular weight 192.21, which is not a tripeptide at all. That result was rejected."
      },
      {
        "question": "Is the copper content specified?",
        "answer": "No. Copper content and copper-to-peptide stoichiometry are not stated, and copper is redox-active, which makes its quantity a specification in its own right rather than an incidental detail. Elemental analysis, ICP-MS or atomic absorption would determine it directly."
      },
      {
        "question": "Is keeping copper with these peptides a problem?",
        "answer": "It is a question that warrants data, and none is supplied. A copper(II) complex is a redox-active metal source and this blend includes substantial oxidation-sensitive peptide material. Whether the mixture retains its composition over time is uncharacterised, and a mixture that is not chemically stable is not a reproducible experimental input."
      },
      {
        "question": "Can an experiment attribute an effect to one component?",
        "answer": "Not with this material. Resolving attribution would require single-agent arms for all four components plus the combinations of interest, which needs each compound separately at known quantities. A fixed blend at an unknown ratio forecloses the design, so whatever is observed cannot be apportioned."
      },
      {
        "question": "Is there evidence for the combination?",
        "answer": "No study examining this four-component combination against its components was identified. Evidence about individual components is not evidence about the mixture, and this page deliberately does not restate component evidence, since reprinting it invites the inference that evidence for the parts is evidence for the whole."
      },
      {
        "question": "Is this blend banned in sport?",
        "answer": "Components of it are. TB-500 and thymosin beta-4 are prohibited under section S2 of the WADA Prohibited List per the USADA advisory, at all times, in and out of competition. Inclusion in a blend changes nothing, and because component quantities are unstated the exposure cannot be assessed in advance."
      }
    ],
    "keywords": {
      "primary": "Klow",
      "secondary": [
        "Klow peptide blend",
        "GHK-Cu BPC-157 TB-500 KPV blend",
        "Klow vs Glow",
        "Klow blend composition",
        "four peptide blend"
      ],
      "longTail": [
        "what is in Klow peptide blend",
        "Klow vs Glow difference",
        "Klow blend GHK-Cu BPC-157 TB-500 KPV",
        "does Klow blend work",
        "Klow blend evidence",
        "Klow blend component quantities",
        "how many trial arms for a four component blend",
        "Klow blend molecular weight",
        "is Klow blend banned WADA",
        "Klow blend certificate of analysis"
      ],
      "intent": "Informational. The searcher wants to know what is in Klow, how it differs from Glow, and whether the combination is justified."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "ACTUAL COMPOSITION - the four-component composition stated is the commonly marketed one and is NOT verified for this product",
      "ALL COMPONENT QUANTITIES - the listing states \"Standard\" with no masses; no molar calculation of any kind is possible",
      "WHICH TB-500 ENTITY IS PRESENT - full-length thymosin beta-4 (approx 4963 Da) or the Ac-LKKTETQ fragment (approx 889 Da)",
      "Copper content and copper-to-peptide stoichiometry - not stated; copper is redox-active and its quantity is a specification in its own right",
      "Chemical compatibility of a copper(II) complex with oxidation-sensitive peptides in a shared vial over time - no stability study supplied",
      "Any evidence for the COMBINATION as distinct from the components - none identified"
    ]
  },
  kpv: {
    "shortDescription": "KPV is the tripeptide lysyl-prolyl-valine, corresponding to the C-terminal three residues of alpha-melanocyte-stimulating hormone. PubChem records the sequence Lys-Pro-Val as CID 125672, formula C16H30N4O4, molecular weight 342.43. Supplied as a solid for laboratory research use only. Note that a database search on the bare abbreviation returns an unrelated compound, a collision described on this page.",
    "productDetailsTitle": "A Three-Residue Fragment, and a Database Trap Worth Knowing About",
    "productDetailsDescription": "KPV is the tripeptide lysine-proline-valine. It corresponds to the final three residues of alpha-melanocyte-stimulating hormone, which is why it is often described as the C-terminal fragment of alpha-MSH. PubChem records the explicit sequence Lys-Pro-Val as CID 125672, formula C16H30N4O4, molecular weight 342.43.\n\nBefore anything else, a verification hazard specific to this compound. Searching a chemical database on the bare abbreviation KPV does not reliably return the peptide. A bulk lookup under that name returns CID 13294447, formula C11H12O3, molecular weight 192.21, which is an entirely unrelated small molecule and not a peptide at all. The identifiers on this page were obtained by looking up the explicit sequence name rather than the abbreviation. Anyone verifying this compound independently should do the same, because a name collision of this kind produces a confident-looking but wrong answer, and the two masses differ by roughly 150 daltons.\n\nThe relationship to alpha-MSH frames most of the interest in the molecule. Alpha-MSH is a thirteen-residue peptide with roles in pigmentation and in inflammatory signalling, and the observation that its three C-terminal residues retain some activity in their own right is the reason this fragment was investigated at all. Whether that activity operates through the same receptor as the parent peptide is a question the published work addresses directly and, as set out in the research section, does not answer simply.\n\nThe material is supplied as a solid in a sealed glass vial in a nominal 10 mg quantity. That figure is a fill mass rather than a statement of peptide content; short peptides containing a basic lysine residue are typically isolated as salts, and the counter-ion contributes mass that is not characterised here. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "Colitis Models, a Receptor That Is Not Required, and What That Implies",
    "researchFocusDescription": "The most developed strand of KPV research concerns intestinal inflammation in rodent models, and it produced a mechanistic result more interesting than a simple efficacy readout.\n\nA study in Inflammatory Bowel Diseases (PMID 18092346) examined KPV in DSS-induced colitis and in CD45RBhi transfer colitis, reporting reduced inflammatory infiltrate and reduced myeloperoxidase activity. The finding that matters mechanistically is that the effects were at least partly independent of melanocortin 1 receptor signalling: the peptide rescued MC1R-deficient animals. For a fragment of alpha-MSH, whose canonical pigmentation signalling runs through MC1R, that is a substantive result. It indicates the tripeptide is not simply a weak mimic of the parent hormone acting at the parent hormone's receptor, and it leaves the actual route of action an open question rather than a settled one.\n\nA second study supports the same scepticism about a straightforward receptor story. Work in the Journal of Investigative Dermatology (PMID 15102092) compared signalling of alpha-MSH, KPV and ACTH in human keratinocytes and detected no cAMP elevation, while observing intracellular calcium responses, with MC1R-transfected CHO cells used alongside. Absence of the canonical cAMP response in that system is a meaningful negative result, and it sits awkwardly with descriptions of KPV as acting through classical melanocortin signalling.\n\nA later paper in Molecular Therapy (PMID 28143741) took a delivery-focused approach, using hyaluronic-acid-functionalised nanoparticles for orally targeted delivery of KPV in a mouse ulcerative colitis model, with downregulation of TNF-alpha reported. That study is as much about the delivery system as about the peptide, and the result should be read as belonging to the combination.\n\nTaken together, the available work supports a careful statement: in rodent colitis models KPV has been associated with reduced inflammatory markers, and that activity does not appear to require MC1R. It does not establish a mechanism, and it does not extend to humans; no controlled human trial appears among the references compiled for this page. The gap between a mouse colitis model and a human condition is wide, and nothing here closes it.\n\nHeramino has not conducted research on this compound, and none of the cited studies used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status, and Why Identity Confirmation Matters Here",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made.\n\nFour properties are unverified for this product: salt form and counter-ion content, peptide content against fill mass, product-specific stability, and purity, for which no lot certificate is supplied.\n\nIdentity confirmation deserves particular attention for this compound because of the database name collision described above. A supplier document, a certificate or a literature citation that identifies the material only by the abbreviation KPV has not actually pinned down which substance is meant. A document that states the sequence Lys-Pro-Val, or gives CID 125672, or reports an observed mass consistent with 342.43, has. When reviewing paperwork for this product, check which of those it does.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present and reverse-phase HPLC with UV detection gives a purity profile; both are methods a researcher might apply rather than methods applied to this lot.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nKPV is not approved as a medicine in any jurisdiction, for any indication. There is no regulator-reviewed labelling, no approved indication and no post-marketing surveillance. The rodent colitis research described on this page is preclinical work published by independent groups; it is not evidence of safety or effectiveness in humans, and inflammatory bowel disease is a serious condition requiring clinical care.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published research; it is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is KPV?",
        "answer": "The tripeptide lysine-proline-valine, corresponding to the three C-terminal residues of alpha-melanocyte-stimulating hormone. PubChem records the explicit sequence Lys-Pro-Val as CID 125672, formula C16H30N4O4, molecular weight 342.43. It is not an approved medicine in any jurisdiction."
      },
      {
        "question": "Why does searching \"KPV\" return the wrong compound?",
        "answer": "Because the abbreviation collides with an unrelated entry. A bulk database lookup under the name KPV returns CID 13294447, formula C11H12O3, molecular weight 192.21, which is a small molecule and not a peptide. Search the explicit sequence Lys-Pro-Val instead. The two masses differ by around 150 daltons, so an observed mass will also distinguish them."
      },
      {
        "question": "How is KPV related to alpha-MSH?",
        "answer": "It is the C-terminal fragment: the last three residues of the thirteen-residue parent hormone. The interest in the fragment arose from the observation that it retains activity in its own right. Whether it acts through the same receptor as alpha-MSH is a separate question, and the published evidence suggests not straightforwardly."
      },
      {
        "question": "Does KPV act through the MC1 receptor?",
        "answer": "Not necessarily. In DSS and CD45RBhi transfer colitis models (PMID 18092346) the anti-inflammatory effects were at least partly independent of MC1R, and the peptide rescued MC1R-deficient animals. Separately, work in human keratinocytes (PMID 15102092) detected no cAMP elevation with KPV while observing calcium responses. Both findings argue against a simple canonical melanocortin mechanism."
      },
      {
        "question": "What did the colitis studies actually measure?",
        "answer": "Reduced inflammatory infiltrate and reduced myeloperoxidase activity in mouse models of colitis (PMID 18092346). A later study using hyaluronic-acid-functionalised nanoparticles for oral delivery reported downregulation of TNF-alpha in a mouse ulcerative colitis model (PMID 28143741). These are preclinical markers in rodents, not clinical outcomes."
      },
      {
        "question": "Is there human evidence?",
        "answer": "No controlled human trial appears among the references compiled for this page. The published work is preclinical and largely in mouse colitis models. The distance between a rodent model of intestinal inflammation and a human inflammatory bowel condition is substantial, and nothing available here bridges it."
      },
      {
        "question": "Does the nanoparticle study show the peptide works orally?",
        "answer": "It shows that a delivery system was able to carry KPV to the intestine in a mouse model with a measured effect on TNF-alpha. The result belongs to the combination of peptide and carrier. It is not evidence that unformulated KPV is orally active, and the engineering of the carrier is a substantial part of what the study demonstrates."
      },
      {
        "question": "What does the 10 mg figure mean?",
        "answer": "The mass of material in the vial. It is not a statement of peptide content. A tripeptide containing a basic lysine residue is typically isolated as a salt, the counter-ion contributes to the mass weighed, and the counter-ion content of this lot is not characterised, so molar quantities should be derived from analysis rather than from the label."
      },
      {
        "question": "How should identity be confirmed for this compound?",
        "answer": "By mass rather than by name. An observed mass consistent with 342.43 distinguishes the tripeptide from the colliding database entry at 192.21. Mass spectrometry confirms the species present, and reverse-phase HPLC with UV detection gives a purity profile. Documentation that names only the abbreviation has not established which substance is in the vial."
      },
      {
        "question": "Is KPV approved for any use?",
        "answer": "No. It is not approved by the FDA or any other regulatory authority, for any indication, in any jurisdiction. There is no approved labelling, no established dosing and no post-marketing surveillance. It is supplied here for laboratory research use only and is not for human or veterinary use."
      }
    ],
    "keywords": {
      "primary": "KPV",
      "secondary": [
        "KPV peptide",
        "alpha-MSH 11-13",
        "lysine-proline-valine",
        "KPV molecular weight",
        "anti-inflammatory tripeptide",
        "melanocortin tripeptide"
      ],
      "longTail": [
        "what is KPV peptide",
        "KPV alpha-MSH fragment",
        "KPV molecular formula C16H30N4O4",
        "does KPV work through MC1R",
        "KPV colitis research",
        "KPV vs alpha-MSH",
        "what is KP-D-V",
        "KPV molecular weight 342",
        "KPV mechanism of action",
        "KPV certificate of analysis"
      ],
      "intent": "Informational. The searcher wants to know what KPV is, its relationship to alpha-MSH, and whether the anti-inflammatory claims hold up."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim"
    ]
  },
  "ll-37": {
    "shortDescription": "LL-37 is the mature antimicrobial peptide of human cathelicidin, derived from hCAP18. PubChem records it as CID 16198951, formula C205H340N60O53, molecular weight 4493, CAS 154947-66-7. It forms an amphipathic helix, oligomerises under physiological conditions, and has both antimicrobial and host-cell effects, including documented cytotoxicity. Supplied as a solid for laboratory research use only and not approved in any jurisdiction.",
    "productDetailsTitle": "A Membrane-Active Peptide, Which Is Not the Same as a Selective One",
    "productDetailsDescription": "LL-37 is the mature antimicrobial peptide released from human cathelicidin antimicrobial protein, hCAP18. PubChem records it as CID 16198951, formula C205H340N60O53, molecular weight 4493, CAS 154947-66-7. At thirty-seven residues it is a substantial peptide, and the formula contains no sulfur, so there is no disulfide bridge.\n\nIts mechanism is physical rather than enzymatic, and that is the key to understanding both its appeal and its limits. Work in Biochimica et Biophysica Acta (PMID 26556394) describes it as a pore-forming antibacterial peptide and host-cell modulator, folding into an amphipathic helix, with one face bearing hydrophobic residues and the other charged ones. Such a structure inserts into lipid bilayers and disrupts them. Because the target is the membrane itself rather than a specific protein, resistance is harder to acquire than it is against a conventional antibiotic, which is a large part of why antimicrobial peptides attract interest.\n\nThe same property is the problem. A molecule that disrupts lipid bilayers does not inherently distinguish a bacterial membrane from a host cell membrane; it distinguishes them only to the degree that their composition and charge differ. The same paper records cytotoxic as well as immunomodulatory effects on host cells. That is not an incidental safety note, it is a direct consequence of the mechanism, and it is the reason membrane-active peptides have proved difficult to develop into medicines despite decades of interest.\n\nThe paper also reports that LL-37 oligomerises under physiological conditions. That has a practical bearing on laboratory work: a peptide whose aggregation state depends on concentration, ionic strength and pH may behave differently at different working concentrations for reasons unrelated to its target, and an apparent dose response can reflect a change in self-association rather than in activity.\n\nOne point about this listing needs stating directly. The stated quantity for the standard presentation is not given in the source data, which provides no mass. The fill quantity should be confirmed before any quantitative work. Salt form and peptide content against fill mass are also unverified. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "Both Pro- and Anti-Inflammatory, and a Literature That Names Its Own Limits",
    "researchFocusDescription": "The published work on LL-37 is unusual in this catalogue for being candid about why the compound has not become a therapeutic.\n\nA review in Vaccines (PMID 30223448) on cathelicidins as immunomodulatory antimicrobials describes a function set that runs in both directions: both pro-inflammatory and anti-inflammatory activity, chemotaxis, and cell differentiation toward type 1 responses. Notably, it addresses the potential and the limitations of therapeutic use explicitly. A review that names its subject's limitations alongside its promise is a more reliable guide than one that does not, and the limitations are the part most often omitted when this peptide is discussed.\n\nBidirectional immune activity is worth pausing on, because it is often presented as versatility. A molecule that is pro-inflammatory in some contexts and anti-inflammatory in others is harder to use, not easier. Which direction predominates depends on concentration, cell type, tissue context and what else is happening immunologically, and none of those is under an experimenter's full control in a living system. A compound whose effect reverses sign depending on conditions is difficult to deploy for a defined purpose.\n\nThe third reference establishes the peptide's physiological context. Work in Peptides (PMID 20600427) on hCAP18 and LL-37 in mycobacterial infection records that it is expressed by neutrophils and epithelial cells. LL-37 is not a foreign compound; it is part of normal human innate immune defence, produced at barrier surfaces and by immune cells. That matters for interpretation in two ways. Endogenous expression means any experiment in a system containing human cells has a background of the same peptide present, which has to be accounted for. And it means the relevant question is rarely whether LL-37 has activity, which is established, but whether supplying more of it produces a useful effect in a defined setting.\n\nNo human trial outcome for LL-37 appears among the references compiled for this page. The available sources are mechanistic and review literature describing an endogenous peptide with established membrane activity, bidirectional immune effects, documented host-cell cytotoxicity and acknowledged therapeutic limitations.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status, Beginning With the Fill Quantity",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFive properties are unverified. The stated quantity for the standard presentation, the source data giving no mass, so the fill quantity should be confirmed before any quantitative work. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations. Product-specific stability, shelf life and reconstituted stability, for which no study exists. And purity.\n\nThe first of those is unusual enough to flag separately. On most products a fill mass is stated and the question is what fraction of it is peptide. Here the fill mass itself is not given in the source data, which means a researcher has nothing to calculate from at all until it is confirmed. Any quantitative use of this material should begin by establishing how much is in the vial.\n\nFor a thirty-seven-residue peptide, purity also carries real information where it exists. A sequence of that length admits many truncation and deletion products, some chromatographically close to the main peak, and for a membrane-active peptide a related-substance profile can matter because shorter fragments may have different membrane behaviour rather than simply less of it.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present against the catalogued mass of 4493 and reverse-phase HPLC with UV detection gives a purity profile.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nLL-37 is not approved as a medicine in any jurisdiction, for any indication. There is no approved labelling, no established dosing and no post-marketing surveillance, and no human trial outcome for it appears among the references compiled for this page.\n\nOne point in the published literature belongs in this section rather than only in the research discussion. The mechanism of this peptide is membrane disruption, and the literature documents cytotoxic effects on host cells alongside the antimicrobial ones. That is a consequence of how the molecule works rather than an incidental finding, and it is among the reasons membrane-active peptides have proved difficult to develop as medicines. Material with documented cytotoxicity toward human cells should be handled accordingly in the laboratory.\n\nInfection is a condition requiring clinical diagnosis and treatment, and approved antimicrobial medicines exist. Nothing on this page suggests this material is an alternative to them.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published research; it is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is LL-37?",
        "answer": "The mature antimicrobial peptide released from human cathelicidin antimicrobial protein, hCAP18. PubChem records it as CID 16198951, formula C205H340N60O53, molecular weight 4493, CAS 154947-66-7. At thirty-seven residues it contains no sulfur, so there is no disulfide bridge. It is not approved in any jurisdiction."
      },
      {
        "question": "How does it kill bacteria?",
        "answer": "Physically rather than enzymatically. It folds into an amphipathic helix with hydrophobic residues on one face and charged residues on the other, inserts into lipid bilayers and forms pores (PMID 26556394). Because the target is the membrane rather than a specific protein, resistance is harder to acquire than against a conventional antibiotic."
      },
      {
        "question": "Is it selective for bacteria?",
        "answer": "Only partially, and this is the central limitation. A molecule that disrupts lipid bilayers distinguishes bacterial from host membranes only to the degree their composition and charge differ. The literature documents cytotoxic as well as immunomodulatory effects on host cells, which follows directly from the mechanism rather than being an incidental finding."
      },
      {
        "question": "What does oligomerisation mean for laboratory work?",
        "answer": "That apparent dose responses need care. LL-37 oligomerises under physiological conditions, and a peptide whose aggregation state depends on concentration, ionic strength and pH can behave differently at different working concentrations for reasons unrelated to its target. A change in self-association can look like a change in activity."
      },
      {
        "question": "Is it pro-inflammatory or anti-inflammatory?",
        "answer": "Both, depending on context. A review in Vaccines (PMID 30223448) describes pro- and anti-inflammatory functions, chemotaxis and cell differentiation toward type 1 responses. That bidirectionality is often presented as versatility, but a compound whose effect reverses sign depending on conditions is harder to deploy for a defined purpose, not easier."
      },
      {
        "question": "Is LL-37 a foreign compound?",
        "answer": "No. It is part of normal human innate immune defence, expressed by neutrophils and epithelial cells (PMID 20600427). That means any experiment in a system containing human cells has a background of the same peptide present, and the useful question is rarely whether it has activity but whether supplying more produces a defined effect."
      },
      {
        "question": "How much material is in the vial?",
        "answer": "Not stated in the source data, which gives no mass for the standard presentation. That is unusual and it is recorded as unverified: the fill quantity should be confirmed before any quantitative work, because without it there is nothing to calculate from at all."
      },
      {
        "question": "Is there human trial evidence?",
        "answer": "No human trial outcome for LL-37 appears among the references compiled for this page. The available sources are mechanistic and review literature. Notably, the Vaccines review addresses the limitations of therapeutic use explicitly alongside the potential, which makes it a more reliable guide than accounts that omit the limitations."
      },
      {
        "question": "Why does purity matter for a peptide this length?",
        "answer": "Because a thirty-seven-residue sequence admits many truncation and deletion products, some chromatographically close to the main peak. For a membrane-active peptide that matters particularly: shorter fragments may have different membrane behaviour rather than simply less of it, so a related-substance profile can change how a result is interpreted."
      },
      {
        "question": "How should this material be handled?",
        "answer": "As material with documented cytotoxicity toward human cells, since that is what the literature reports. Standard practice for solid peptide powders applies, including protective equipment, dust control when weighing and disposal through an approved waste stream. It is supplied for laboratory research use only and is not for human or veterinary use."
      }
    ],
    "keywords": {
      "primary": "LL-37",
      "secondary": [
        "cathelicidin",
        "hCAP18",
        "antimicrobial peptide",
        "LL-37 molecular weight",
        "host defence peptide",
        "LL-37 CAS"
      ],
      "longTail": [
        "what is LL-37",
        "LL-37 mechanism of action membrane",
        "why is LL-37 not a drug",
        "LL-37 molecular formula C205H340N60O53",
        "LL-37 CAS 154947-66-7",
        "is LL-37 the only human cathelicidin",
        "LL-37 salt sensitivity antimicrobial",
        "LL-37 oligomerisation",
        "LL-37 inflammation both directions",
        "LL-37 certificate of analysis purity"
      ],
      "intent": "Informational. The searcher wants to understand what LL-37 is, how it works, and why it has not become a drug."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Stated quantity for the \"Standard\" presentation - the CSV gives no mass. Confirm the fill quantity before any quantitative work."
    ]
  },
  "melanotan-1": {
    "shortDescription": "Melanotan-1 is afamelanotide, an alpha-MSH analogue that activates eumelanogenesis through melanocortin-1 receptors. PubChem records it as CID 16197727, formula C78H111N21O19, molecular weight 1646.8, CAS 75921-69-6. The molecule is FDA-approved as SCENESSE for erythropoietic protoporphyria, but only as a 16 mg controlled-release implant placed by a clinician, not as an injectable vial. This research material is not that product. Supplied for laboratory research use only.",
    "productDetailsTitle": "An Approved Molecule in an Unapproved Form",
    "productDetailsDescription": "Melanotan-1 is afamelanotide, a synthetic analogue of alpha-melanocyte-stimulating hormone. PubChem records it, matched on the name afamelanotide, as CID 16197727, formula C78H111N21O19, molecular weight 1646.8, CAS 75921-69-6.\n\nThis compound occupies an unusual position. The molecule is approved: the FDA approved SCENESSE under NDA 210797 on 8 October 2019, to increase pain-free light exposure in adults with a history of phototoxic reactions from erythropoietic protoporphyria. The EU granted marketing authorisation in December 2014 and Australia approved it in October 2020. A review in Expert Review of Clinical Pharmacology (PMID 33507118) describes it as activating eumelanogenesis without exposure to UV radiation, acting on melanocortin-1 receptors.\n\nThe approved product is not a vial. It is a 16 mg controlled-release implant, placed subcutaneously above the anterior supra-iliac crest by a health professional every two months. That is a fundamentally different pharmaceutical object from a powder for reconstitution: the implant releases the peptide slowly over weeks under a defined release profile, which is a substantial part of what was reviewed and approved. Material supplied as a solid in a vial cannot reproduce that, whatever its chemical identity.\n\nOne structural feature deserves specific attention because it is invisible to routine testing. The molecule contains D-phenylalanine at position 7. Non-natural stereochemistry at that position is a defining design feature, and a D-amino acid has exactly the same mass as its L counterpart. Mass spectrometry therefore cannot detect a substitution there, and a routine purity figure does not address it either. A material could pass both a mass check and a purity check while having the wrong configuration at position 7, which would make it a different compound pharmacologically. Confirming stereochemistry requires chiral analysis, such as chiral chromatography or amino acid analysis after hydrolysis.\n\nWhether the supplied material meets the approved drug substance specification for afamelanotide is unverified and should not be assumed. Salt form, peptide content against fill mass, stability and purity are also unverified. The material is supplied as a solid in a sealed glass vial in a nominal 10 mg quantity; that is a fill mass. The solid is hygroscopic, so a sealed vial should reach room temperature before opening.",
    "researchFocusTitle": "What the Approval Rested On, and What Unregulated Use Has Produced",
    "researchFocusDescription": "This compound has genuine clinical evidence behind it, and a parallel literature documenting harm from use outside that setting. Both belong on the page.\n\nThree trials underpinned the approval, between them enrolling 244 adults aged from 18 to 74 who had erythropoietic protoporphyria. Over 180 days in the first of them, the drug arm accumulated roughly 64 pain-free hours in direct sunlight where placebo reached roughly 41. Reaction at the implant site topped the adverse-event tally, arising in 26 of 124 on drug, 21 per cent, and in 12 of 118 on vehicle, 10 per cent. The Expert Review of Clinical Pharmacology review records significantly increased sunlight exposure and quality of life, good tolerability, and common adverse events of headache, fatigue and nausea. It also notes that the 60-day dosing interval was not based on effectiveness studies, which is a candid detail worth knowing.\n\nThe condition treated is severe. A review in Molecular Genetics and Metabolism (PMID 30704898) describes erythropoietic protoporphyria as arising from partial ferrochelatase deficiency: erythrocyte protoporphyrin accumulates and is activated by sunlight, generating singlet oxygen reactions that cause tissue damage and excruciating pain, with acute non-blistering phototoxicity within minutes of sun exposure. Two to five per cent develop clinically significant liver dysfunction, around 47 per cent have anaemia and around 27 per cent abnormal serum aminotransferases. An approval for a condition of that severity reflects a specific risk-benefit judgement for that population.\n\nThe other literature concerns use outside it. A review in the International Journal of Dermatology (PMID 28266027) addresses the risks of unregulated use of alpha-MSH analogues. It states that afamelanotide is the only approved alpha-MSH analogue and has been thoroughly tested and deemed safe, whereas illegal melanotans are likely risky. It records increasing case reports of cutaneous complications from unregulated use of both melanotan I and II, particularly melanocytic changes in existing moles and newly emerging dysplastic nevi. Four case reports describe melanomas emerging from existing moles during or shortly after melanotan use, with the reviewers noting that conclusive causal evidence is lacking. Multiple national health organisations have issued safety warnings about melanotan I and II.\n\nThose findings sit together coherently. A molecule reviewed and approved for a rare, severe photosensitivity disorder, delivered as a clinician-placed controlled-release implant with monitoring, is not the same proposition as the same molecule obtained unregulated and used for cosmetic tanning. The distinction is the delivery system, the oversight, the indication and the population, and the case literature concerns the second situation.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status, Including What Testing Cannot See",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSix properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. Whether the supplied material meets the approved drug substance specification for afamelanotide, which should not be assumed. And the D-phenylalanine configuration at position 7, a defining structural feature that is invisible to mass spectrometry and not addressed by a routine purity figure.\n\nThat last entry is the most instructive gap on this page. A D-amino acid has the same mass as its L counterpart, so mass spectrometry cannot distinguish them, and a chromatographic purity method is not designed to. A material can satisfy both a mass check and a purity check while carrying the wrong configuration at position 7, which would make it a different compound pharmacologically. Establishing stereochemistry requires chiral analysis: chiral chromatography, or amino acid analysis following hydrolysis.\n\nThe comparison with the approved drug substance is worth being explicit about. An approved product's active ingredient is released against a specification covering identity, assay, related substances and stereochemical purity, under a quality system subject to regulatory inspection. Research-grade material is not, and sharing a chemical name carries none of those assurances across.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "An Approved Implant Exists, and This Is Not It",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use, and it must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nThe regulatory position here requires care because the molecule is approved while this material is not an approved product. Afamelanotide is approved as SCENESSE under FDA NDA 210797, approved 8 October 2019, with an EU marketing authorisation from December 2014 and Australian approval in October 2020. Its approved indication is to increase pain-free light exposure in adults with a history of phototoxic reactions from erythropoietic protoporphyria.\n\nThe approved product is a 16 mg controlled-release implant, inserted subcutaneously above the anterior supra-iliac crest by a health professional every two months. It is not an injectable vial and not a powder for reconstitution. The controlled-release delivery, the clinician placement and the clinical setting are part of what was reviewed and approved. Material in a vial cannot reproduce any of that, and the approval does not extend to it.\n\nThis material has not been manufactured under pharmaceutical quality systems, has not been released against the approved drug substance specification, has not been tested for sterility or endotoxin, and carries no approved labelling. Its stereochemistry at position 7 is unverified and cannot be checked by routine testing.\n\nThe published literature on unregulated use of alpha-MSH analogues records case reports of melanocytic changes in existing moles, newly emerging dysplastic nevi, and four reports of melanomas emerging from existing moles during or shortly after melanotan use, though conclusive causal evidence is lacking. Multiple national health organisations have issued safety warnings about melanotan I and II. Anyone with erythropoietic protoporphyria needs the approved product through a clinician, and anyone concerned about moles or skin changes should see a doctor.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The 16 mg and interval figures above describe the approved implant, not this material, and are not instructions. Sale is restricted to qualified researchers, laboratories and scientific institutions, and researchers remain responsible for compliance, approvals and risk assessment in their jurisdiction.\n\nNothing here constitutes medical advice.",
    "faqs": [
      {
        "question": "What is Melanotan-1?",
        "answer": "It is afamelanotide, a synthetic alpha-MSH analogue that activates eumelanogenesis through melanocortin-1 receptors without UV exposure. PubChem records it as CID 16197727, formula C78H111N21O19, molecular weight 1646.8, CAS 75921-69-6."
      },
      {
        "question": "Is this molecule approved?",
        "answer": "Yes, but in a specific form for a specific condition. The FDA approved SCENESSE under NDA 210797 on 8 October 2019 to increase pain-free light exposure in adults with a history of phototoxic reactions from erythropoietic protoporphyria. The EU authorised it in December 2014 and Australia in October 2020."
      },
      {
        "question": "Is the approved product an injection?",
        "answer": "No, and this is the central distinction. It is a 16 mg controlled-release implant placed subcutaneously above the anterior supra-iliac crest by a health professional every two months. The implant releases the peptide slowly under a defined release profile, which is part of what was reviewed and approved. A vial of powder cannot reproduce that."
      },
      {
        "question": "What did the approval rest on?",
        "answer": "Three trials in 244 adults aged 18 to 74 with erythropoietic protoporphyria. In the first, drug-arm patients spent approximately 64 hours in direct sunlight without pain over 180 days against approximately 41 hours on placebo. Implant site reaction was the most common adverse event, 21 per cent on drug against 10 per cent on vehicle."
      },
      {
        "question": "How serious is the approved indication?",
        "answer": "Severe. Erythropoietic protoporphyria arises from partial ferrochelatase deficiency; accumulated erythrocyte protoporphyrin is activated by sunlight, generating singlet oxygen reactions causing tissue damage and excruciating pain within minutes of exposure (PMID 30704898). Two to five per cent develop significant liver dysfunction and about 47 per cent have anaemia."
      },
      {
        "question": "Why does the D-phenylalanine at position 7 matter?",
        "answer": "Because it is a defining structural feature that routine testing cannot see. A D-amino acid has exactly the same mass as its L counterpart, so mass spectrometry cannot distinguish them, and a purity figure does not address configuration. A material could pass both checks while being a different compound pharmacologically."
      },
      {
        "question": "How would stereochemistry be confirmed?",
        "answer": "By chiral analysis rather than by mass. Chiral chromatography, or amino acid analysis following hydrolysis, can establish configuration. Neither is a routine identity test and neither has been applied to this lot by Heramino, so the configuration at position 7 is recorded as unverified."
      },
      {
        "question": "Does this material meet the approved drug substance specification?",
        "answer": "Unverified, and it should not be assumed to. An approved product's active ingredient is released against a specification covering identity, assay, related substances and stereochemical purity under an inspected quality system. Research-grade material is not, and sharing a chemical name carries none of those assurances across."
      },
      {
        "question": "What has been reported from unregulated use?",
        "answer": "A review in the International Journal of Dermatology (PMID 28266027) records increasing case reports of cutaneous complications from unregulated use of both melanotan I and II, particularly melanocytic changes in existing moles and newly emerging dysplastic nevi. Four case reports describe melanomas emerging from existing moles during or shortly after use, though conclusive causal evidence is lacking."
      },
      {
        "question": "Was the two-month dosing interval based on effectiveness data?",
        "answer": "No, and the review that notes this (PMID 33507118) deserves credit for saying so. It records that the 60-day interval was not based on effectiveness studies. That is a candid detail about an approved product, and the kind of thing worth knowing when reading any dosing interval as though it were optimised."
      }
    ],
    "keywords": {
      "primary": "Melanotan-1",
      "secondary": [
        "afamelanotide",
        "Melanotan 1 peptide",
        "SCENESSE",
        "Melanotan-1 molecular weight",
        "alpha-MSH analogue",
        "Melanotan 1 vs 2"
      ],
      "longTail": [
        "what is Melanotan-1",
        "is Melanotan-1 afamelanotide",
        "is Melanotan-1 FDA approved",
        "Melanotan-1 molecular formula C78H111N21O19",
        "Melanotan-1 CAS 75921-69-6",
        "SCENESSE implant 16 mg",
        "Melanotan-1 vs Melanotan-2 difference",
        "melanotan melanoma case reports",
        "afamelanotide erythropoietic protoporphyria",
        "Melanotan-1 certificate of analysis"
      ],
      "intent": "Informational with a regulatory component. The searcher wants to know what Melanotan-1 is, that it is afamelanotide, whether it is approved, and how it differs from Melanotan-2."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Whether the supplied material meets the approved drug substance specification for afamelanotide - it should not be assumed to",
      "D-phenylalanine configuration at position 7 - a defining structural feature, invisible to mass spectrometry, and not addressed by a routine purity figure"
    ]
  },
  "melanotan-2": {
    "shortDescription": "Melanotan-2 is a cyclic lactam analogue of alpha-melanocyte-stimulating hormone. PubChem records it as CID 92432, formula C50H69N15O9, molecular weight 1024.2, CAS 121062-08-6. It is within about 1 g/mol of bremelanotide, which low-resolution mass spectrometry cannot separate. No jurisdiction has approved it, and several national health bodies have put out safety warnings covering melanotan I and II. Supplied for laboratory research use only.",
    "productDetailsTitle": "A Cyclic Peptide That Is Nearly Isobaric With a Different Drug",
    "productDetailsDescription": "Melanotan-2 is a synthetic analogue of alpha-melanocyte-stimulating hormone. PubChem records it as CID 92432, formula C50H69N15O9, molecular weight 1024.2, CAS 121062-08-6.\n\nThree structural features define it, and all three create analytical problems that a routine certificate does not address.\n\nFirst, it is cyclic. The molecule contains a lactam ring, and the linear form is a distinct compound differing by only 18 mass units, the mass of a water molecule lost on ring closure. Eighteen units against 1024.2 is under two per cent, resolvable by a good instrument and easy to miss on a poor one. Cyclic ring integrity is unverified for this product, and a linear analogue is pharmacologically different from a cyclised one because the ring constrains the conformation that binds the receptor.\n\nSecond, and more consequential, is the relationship with bremelanotide. PubChem records bremelanotide as CID 9941379, formula C50H68N14O10, molecular weight 1025.2. That is roughly one mass unit from Melanotan-2. These are different compounds with different pharmacology and different regulatory status, and intact low-resolution mass spectrometry cannot separate them. A certificate reporting an observed mass of about 1025 with modest resolution has not distinguished the two. Discriminating them requires high-resolution mass spectrometry, where the exact masses differ measurably, or fragmentation analysis, or orthogonal separation against reference standards.\n\nThird, the molecule contains D-amino acids. Non-natural stereochemistry is part of the design, and it is invisible to mass spectrometry because a D residue has the same mass as its L counterpart. A purity figure does not address configuration either. Establishing it requires chiral analysis.\n\nTaken together, these three features mean that the two tests most commonly supplied for a peptide, a mass and a purity percentage, can both come back satisfactory on material that is linear rather than cyclic, has the wrong stereochemistry, or is a different compound entirely. That is unusual, and it is why identity work on this product needs to be specified rather than assumed.\n\nThe material is supplied as a solid in a sealed glass vial in a nominal 10 mg quantity; that is a fill mass. Salt form, peptide content against fill mass, stability and purity are unverified. The solid is hygroscopic, so a sealed vial should reach room temperature before opening.",
    "researchFocusTitle": "The Case Literature: Dysplastic Nevi, Melanoma Reports and What They Can Establish",
    "researchFocusDescription": "The published literature on Melanotan-2 is dominated not by efficacy research but by reports of harm, and the methodological limits of that literature matter as much as its content.\n\nA review in the International Journal of Dermatology (PMID 28266027) addresses the risks of unregulated use of alpha-MSH analogues. It records increasing case reports of cutaneous complications from both melanotan I and II, particularly melanocytic changes in existing moles and newly emerging dysplastic nevi. Four case reports describe melanomas emerging from existing moles during or shortly after melanotan use. The reviewers state explicitly that conclusive causal evidence is lacking. Safety warnings have come from several national health bodies. The reviewers also note questions regarding preparation, administration and dosage of these substances, and describe melanotan as part of a tanning culture in certain subpopulations.\n\nThe largest dataset is a systematic review in the American Journal of Clinical Dermatology (PMID 31119650) on eruptive melanocytic nevi, covering 93 articles and 179 patients. Suspected causes were skin and other diseases in 50 per cent; immunosuppressive agents, chemotherapy or melanotan in 41 per cent; and miscellaneous including idiopathic in 9 per cent. Sixteen per cent of cases had at least one histologically confirmed dysplastic nevus, and there were five cases of associated melanoma. Their data, the authors state, was of a kind that ruled out any assessment of how far malignant transformation risk extended.\n\nA case report in Actas Dermo-Sifiliográficas (PMID 22425244) describes eruptive dysplastic nevi following melanotan use.\n\nWhat this body of evidence can and cannot establish should be stated carefully in both directions. Case reports and case series cannot establish causation: there is no comparison group, no denominator, and reporting is driven by whoever chose to publish. Both review papers say so, one noting that conclusive causal evidence is lacking and the other that the data precluded risk assessment. Anyone citing these papers as proof that Melanotan-2 causes melanoma is overstating them.\n\nBut the converse overstatement is worse. A consistent pattern of reports describing new and dysplastic melanocytic lesions after use of a compound that acts directly on melanocytes is a coherent safety signal, not noise. The mechanism is plausible on its face, since the drug's intended action is melanocyte stimulation. Multiple national health organisations have judged the signal sufficient to warrant public warnings. Absence of proof of causation is not evidence of safety, particularly where the proof would require a study nobody will ethically run.\n\nNo efficacy trial for Melanotan-2 appears among these references. Heramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status: Three Things Routine Testing Will Miss",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSeven properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. Cyclic lactam ring integrity, the linear form being a distinct compound differing by only 18 mass units. Discrimination from PT-141 and bremelanotide, the two differing by roughly 1 g/mol so that intact low-resolution mass spectrometry cannot separate them. And D-amino acid configuration, non-natural stereochemistry being part of the design and invisible to mass spectrometry.\n\nThe last three are the ones worth dwelling on, because they are not ordinary lot-level gaps. Each describes something a standard certificate of analysis cannot detect. A mass measurement at modest resolution will not distinguish Melanotan-2 from bremelanotide at about one unit apart; may not resolve the linear form at eighteen units; and cannot see stereochemistry at all. A chromatographic purity percentage addresses none of the three.\n\nSo on this product the usual pair of tests is not sufficient to establish identity. What would be required is high-resolution mass spectrometry, where the exact masses of the two near-isobaric compounds differ measurably, together with fragmentation analysis or orthogonal separation against authentic reference standards, plus chiral analysis for configuration.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "Research Use Only, and Documented Safety Warnings",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nMelanotan-2 is not approved as a medicine in any jurisdiction, for any indication. There is no approved labelling, no established dosing, no characterised adverse-effect profile and no post-marketing surveillance, and no efficacy trial for it appears among the references compiled for this page.\n\nMultiple national health organisations have issued safety warnings regarding melanotan I and II. The published literature records increasing case reports of cutaneous complications from unregulated use, particularly melanocytic changes in existing moles and newly emerging dysplastic nevi, and four case reports of melanomas emerging from existing moles during or shortly after melanotan use. A systematic review of eruptive melanocytic nevi attributed 41 per cent of 179 cases to immunosuppressive agents, chemotherapy or melanotan, with 16 per cent having at least one histologically confirmed dysplastic nevus and five cases of associated melanoma. Both reviews state that the data cannot establish causation. That is a limitation of the evidence, not a reassurance: the absence of proof of causation is not evidence of safety, and the signal concerns a compound whose intended action is melanocyte stimulation.\n\nThis information is reproduced because it is the substance of the published record on this compound, not because the material is offered for any use in a person. Anyone concerned about a mole or a change in their skin should see a doctor; melanoma is a serious condition and early assessment matters.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies.\n\nNothing here constitutes medical advice.",
    "faqs": [
      {
        "question": "What is Melanotan-2?",
        "answer": "A cyclic lactam analogue of alpha-melanocyte-stimulating hormone. PubChem records it as CID 92432, formula C50H69N15O9, molecular weight 1024.2, CAS 121062-08-6. No jurisdiction has approved it, and several national health bodies have put out safety warnings covering melanotan I and II."
      },
      {
        "question": "Why is it hard to distinguish from bremelanotide?",
        "answer": "Because they are nearly isobaric. PubChem records bremelanotide as CID 9941379, molecular weight 1025.2, roughly one mass unit from Melanotan-2's 1024.2. They are different compounds with different pharmacology and regulatory status, and intact low-resolution mass spectrometry cannot separate them."
      },
      {
        "question": "How would the two be distinguished?",
        "answer": "By high-resolution mass spectrometry, where their exact masses differ measurably, together with fragmentation analysis or orthogonal separation against authentic reference standards. A certificate reporting an observed mass of about 1025 at modest resolution has not distinguished them."
      },
      {
        "question": "What does cyclic mean here and why does it matter?",
        "answer": "The molecule contains a lactam ring, and the linear form is a distinct compound differing by only 18 mass units, the water lost on ring closure. The ring constrains the conformation that binds the receptor, so a linear analogue is pharmacologically different. Ring integrity is unverified for this product."
      },
      {
        "question": "Can testing detect the D-amino acids?",
        "answer": "Not by the usual methods. A D residue has the same mass as its L counterpart, so mass spectrometry cannot distinguish them, and a purity percentage does not address configuration. Establishing stereochemistry requires chiral analysis, which is not a routine identity test and has not been applied to this lot."
      },
      {
        "question": "So what can a standard certificate establish for this compound?",
        "answer": "Less than for most. A mass plus a purity percentage will not distinguish Melanotan-2 from bremelanotide at about one unit apart, may not resolve the linear form at eighteen units, and cannot see stereochemistry at all. On this product the usual pair of tests is not sufficient to establish identity."
      },
      {
        "question": "What do the case reports describe?",
        "answer": "Melanocytic changes in existing moles and newly emerging dysplastic nevi following unregulated use of melanotan I and II, with four case reports of melanomas emerging from existing moles during or shortly after use (PMID 28266027). A case report in Actas Dermo-Sifiliográficas (PMID 22425244) describes eruptive dysplastic nevi after melanotan use."
      },
      {
        "question": "What did the systematic review find?",
        "answer": "Across 93 articles and 179 patients with eruptive melanocytic nevi (PMID 31119650), suspected causes were skin and other diseases in 50 per cent, immunosuppressive agents, chemotherapy or melanotan in 41 per cent, and miscellaneous including idiopathic in 9 per cent. In 16 per cent of cases at least one dysplastic nevus was confirmed histologically, and melanoma accompanied five of them."
      },
      {
        "question": "Does that prove Melanotan-2 causes melanoma?",
        "answer": "No, and each review concedes as much: the first notes that conclusive causal evidence is absent, while the second states its data could support no assessment of malignant transformation risk. Case reports have no comparison group and no denominator. Citing them as proof of causation overstates them."
      },
      {
        "question": "Does that mean it is safe?",
        "answer": "No, and that is the more serious misreading. A consistent pattern of reports of new and dysplastic melanocytic lesions after use of a compound whose intended action is melanocyte stimulation is a coherent safety signal with a plausible mechanism. Multiple national health organisations judged it sufficient to warrant public warnings. Absence of proof of causation is not evidence of safety."
      }
    ],
    "keywords": {
      "primary": "Melanotan-2",
      "secondary": [
        "Melanotan II",
        "MT-2 peptide",
        "Melanotan-2 molecular weight",
        "melanocortin agonist",
        "Melanotan 2 vs PT-141",
        "melanotan safety"
      ],
      "longTail": [
        "what is Melanotan-2",
        "is Melanotan-2 safe",
        "Melanotan-2 molecular formula C50H69N15O9",
        "Melanotan-2 CAS 121062-08-6",
        "Melanotan-2 vs PT-141 difference",
        "melanotan melanoma case reports",
        "melanotan dysplastic nevi",
        "is Melanotan-2 approved anywhere",
        "Melanotan-2 MC4R",
        "Melanotan-2 certificate of analysis"
      ],
      "intent": "Informational with safety and verification components. The searcher wants to know what Melanotan-2 is, whether it is risky, and how it differs from Melanotan-1 and PT-141."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Cyclic (lactam) ring integrity - Melanotan-II is cyclic and the linear form is a distinct compound differing by only 18 mass units",
      "Discrimination from PT-141 / bremelanotide - the two differ by roughly 1 g/mol and intact low-resolution MS cannot separate them",
      "D-amino acid configuration - non-natural stereochemistry is part of the design and is invisible to mass spectrometry"
    ]
  },
  "mots-c": {
    "shortDescription": "MOTS-c is a sixteen-residue peptide encoded by a short open reading frame within mitochondrial 12S ribosomal RNA. PubChem records it as CID 146675088, formula C101H152N28O22S2, molecular weight 2174.6, CAS 1627580-64-6. It is associated with folate cycle interference, AMPK activation and translocation to the nucleus under metabolic stress. Supplied as a solid for laboratory research use only. It is investigational and not approved in any jurisdiction.",
    "productDetailsTitle": "A Peptide Encoded Where Peptides Were Not Expected",
    "productDetailsDescription": "MOTS-c is a sixteen-residue peptide, and its origin is the most interesting thing about it. PubChem records it as CID 146675088, formula C101H152N28O22S2, molecular weight 2174.6, CAS 1627580-64-6. The formula carries two sulfur atoms, from a pair of sulfur-containing residues.\n\nThe peptide is encoded by a short open reading frame inside the gene for mitochondrial 12S ribosomal RNA. That is a genuinely unusual arrangement. Ribosomal RNA genes encode structural RNA, not protein, and the discovery that a functional peptide is encoded within one was the substance of the original report in Cell Metabolism (PMID 25738459). The mitochondrial genome is small, with a well-mapped set of thirteen protein-coding genes, so finding an additional peptide hidden inside an rRNA gene expanded what that genome was understood to encode.\n\nThat origin is also why the compound is described as mitochondrial-derived. It is an endogenous human peptide, not a designed molecule: a product of normal mitochondrial gene expression. For interpretation that cuts both ways. An endogenous peptide is present in any system containing human cells, so any experiment has a background of the same molecule, and the question is usually whether supplying more produces a defined effect rather than whether the peptide has activity at all.\n\nThe two sulfur atoms warrant attention. Where sulfur-containing residues are present, both a disulfide bridge and free thiols are possible, and the oxidation state matters: a disulfide reduction shifts mass by two units out of 2174.6, which a well-calibrated instrument resolves and a purity figure does not report. The configuration present in any given lot is not characterised here.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 10, 20 and 40 mg quantities. Those are fill masses rather than statements of peptide content; salt form and counter-ion content are not characterised here and both affect molar calculations. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "Folate Cycle Interference, AMPK and a Peptide That Goes to the Nucleus",
    "researchFocusDescription": "The mechanistic account of MOTS-c is more specific than most peptides in this catalogue manage, and the two primary papers are worth reading in sequence because the second changed how the first was understood.\n\nThe original identification by Lee and colleagues in Cell Metabolism (PMID 25738459) reported a sixteen-amino-acid peptide from a 12S rRNA short open reading frame, with interference in the folate cycle and de novo purine biosynthesis, activation of AMPK, and skeletal muscle as the primary target. That is an unusually concrete mechanism: a named metabolic pathway, a named energy-sensing kinase, and an identified target tissue. As the cell's best-established energy sensor, AMPK switches on as energy charge drops, which makes a peptide that interferes with purine biosynthesis a plausible trigger for it.\n\nThe second paper, by Kim and colleagues in Cell Metabolism (PMID 29983246), reported something less expected: under metabolic stress the peptide translocates to the nucleus, in an AMPK-dependent manner, where it is associated with antioxidant response element genes and interaction with NRF2. A mitochondrially encoded peptide that moves into the nucleus and participates in transcriptional regulation is a form of retrograde signalling, mitochondrion to nucleus, and it reframes the molecule as a stress-responsive signal rather than only a metabolic effector. Note that the translocation itself is AMPK-dependent, which makes AMPK both a downstream consequence and an upstream requirement in the published account.\n\nA review in the International Journal of Molecular Sciences (PMID 36233287) covers MOTS-c in ageing and age-related disease, and records that plasma levels decline with age. That association should be read for exactly what it is: an observed correlation between a peptide concentration and age. It does not establish that the decline causes anything, and it does not establish that restoring the concentration would reverse anything. This pattern, an endogenous molecule whose level falls with age, recurs across this catalogue and is persistently over-interpreted; a declining concentration is a reasonable prompt for a hypothesis and is not itself evidence for an intervention.\n\nNo human trial outcome for MOTS-c appears among the references compiled for this page. The available work is cell and animal biology plus review literature, and the compound is investigational.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFour properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations, for which no data is provided. Product-specific stability, shelf life and reconstituted stability, for which no study exists. And purity.\n\nFor a peptide with two sulfur-containing residues, the oxidation state is worth establishing even though it is not itself among the recorded gaps. A disulfide reduction shifts mass by two units against 2174.6, and free thiols are liable to oxidise in air, so the state of a solid that has been stored or a solution that has stood is not necessarily the state it was prepared in. Where conformation or thiol reactivity bears on an experiment, measure it rather than assume it.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present against the catalogued mass of 2174.6 and, at sufficient resolution, the sulfur oxidation state. Reverse-phase HPLC with UV detection gives a purity profile.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nMOTS-c is investigational and not approved in any jurisdiction, for any indication. There is no approved labelling, no established dosing, no characterised adverse-effect profile and no post-marketing surveillance, and no human trial outcome appears among the references compiled for this page.\n\nThat the peptide is endogenous deserves a specific caution rather than reassurance. A molecule being naturally present in the body says nothing about the safety of administering additional quantities of it from outside. Endogenous signalling molecules are produced in regulated amounts, in particular tissues, at particular times, and bypassing that regulation is an intervention whose consequences are not predictable from the fact of natural occurrence. The published work on this compound is in cells and animals.\n\nMetabolic disease and age-related conditions require clinical assessment, and approved treatments for many of them exist.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published research; it is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is MOTS-c?",
        "answer": "A sixteen-residue peptide encoded by a short open reading frame within the gene for mitochondrial 12S ribosomal RNA. PubChem records it as CID 146675088, formula C101H152N28O22S2, molecular weight 2174.6, CAS 1627580-64-6. It is investigational and not approved in any jurisdiction."
      },
      {
        "question": "Why is its origin unusual?",
        "answer": "Because ribosomal RNA genes encode structural RNA, not protein. Finding a functional peptide encoded inside one expanded what the mitochondrial genome was understood to encode beyond its well-mapped thirteen protein-coding genes, and that discovery was the substance of the original report (PMID 25738459)."
      },
      {
        "question": "What mechanism was originally reported?",
        "answer": "Interference with the folate cycle and de novo purine biosynthesis, activation of AMPK, and skeletal muscle as the primary target (PMID 25738459). That is an unusually concrete account: a named metabolic pathway, a named energy-sensing kinase and an identified target tissue."
      },
      {
        "question": "What does the nuclear translocation finding add?",
        "answer": "A different role. Under metabolic stress the peptide translocates to the nucleus in an AMPK-dependent manner, associated with antioxidant response element genes and interaction with NRF2 (PMID 29983246). A mitochondrially encoded peptide entering the nucleus to participate in transcription is retrograde signalling, which reframes it as a stress-responsive signal."
      },
      {
        "question": "Is AMPK upstream or downstream?",
        "answer": "Both, in the published account. The original paper reports AMPK activation as a consequence of the peptide's metabolic effects, while the nuclear translocation study reports that the translocation itself is AMPK-dependent. So AMPK appears as both a downstream consequence and an upstream requirement."
      },
      {
        "question": "Do MOTS-c levels fall with age?",
        "answer": "A review in the International Journal of Molecular Sciences (PMID 36233287) records that plasma levels decline with age. That is an observed correlation. It does not establish that the decline causes anything, nor that restoring the concentration would reverse anything, and this pattern is persistently over-interpreted."
      },
      {
        "question": "Is there human trial evidence?",
        "answer": "No human trial outcome appears among the references compiled for this page. The available work is cell and animal biology plus review literature. The compound is investigational, which means under study rather than established."
      },
      {
        "question": "Does being endogenous make it safe?",
        "answer": "No, and that inference is worth resisting. Endogenous signalling molecules are produced in regulated amounts, in particular tissues, at particular times. Supplying additional quantities from outside bypasses that regulation, and the consequences are not predictable from the fact of natural occurrence."
      },
      {
        "question": "What do the two sulfur atoms mean?",
        "answer": "That two sulfur-containing residues are present, which allows for either a disulfide bridge or free thiols. The oxidation state matters: a disulfide reduction shifts mass by two units out of 2174.6, which a well-calibrated instrument resolves and a purity figure does not report. The state in any given lot is not characterised here."
      },
      {
        "question": "What do the vial quantities refer to?",
        "answer": "Fill masses, not statements of peptide content. Salt form and counter-ion content are unverified and both affect molar calculations, so a molar quantity should be derived from analysis of the lot rather than calculated from the 10, 20 or 40 mg figure on the label."
      }
    ],
    "keywords": {
      "primary": "MOTS-c",
      "secondary": [
        "mitochondrial derived peptide",
        "MOTS-c peptide",
        "MOTS-c molecular weight",
        "MOTS-c AMPK",
        "mitochondrial open reading frame 12S rRNA",
        "MOTS-c research peptide"
      ],
      "longTail": [
        "what is MOTS-c",
        "MOTS-c mechanism of action AMPK",
        "MOTS-c molecular formula C101H152N28O22S2",
        "MOTS-c CAS 1627580-64-6",
        "what are mitochondrial derived peptides",
        "does MOTS-c decline with age",
        "MOTS-c nuclear translocation NRF2",
        "MOTS-c vs humanin",
        "is MOTS-c the same as MOTC",
        "MOTS-c folate cycle purine biosynthesis"
      ],
      "intent": "Informational. The searcher wants to understand what a mitochondrial-derived peptide is, what MOTS-c does mechanistically, and how strong the evidence is."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim"
    ]
  },
  nad: {
    "shortDescription": "NAD+ is nicotinamide adenine dinucleotide, an endogenous coenzyme present in all living cells and a standard laboratory biochemical reagent. PubChem records it as CID 5892, formula C21H27N7O14P2, molecular weight 663.4, CAS 53-84-9. Whether a lot is the free acid or the disodium salt is unverified and materially changes every molar calculation. It is not approved as a drug in any jurisdiction. Supplied for laboratory research use only.",
    "productDetailsTitle": "Free Acid or Disodium Salt: Not a Detail",
    "productDetailsDescription": "NAD+, nicotinamide adenine dinucleotide, is not a designed compound or an investigational candidate. It is a coenzyme present in all living cells, central to redox biochemistry, and a standard laboratory reagent. PubChem records it as CID 5892, formula C21H27N7O14P2, molecular weight 663.4, CAS 53-84-9.\n\nThe gap that matters most for this product is the salt form, and it is more consequential here than the same gap on most peptides. NAD+ is supplied commercially as either the free acid or the disodium salt, and the two differ in formula weight. Every molar calculation depends on which is in hand, because the quantity weighed out includes the counter-ions. The salt form for any given lot is unverified, and this is not a refinement; it is the difference between a correct and an incorrect concentration in every experiment using the material.\n\nThe label figure compounds it. Whether the stated 500 mg and 1000 mg quantities are free-acid equivalent or as-is salt mass is not stated. Those are two different readings of the same number, and without knowing which applies a researcher cannot convert the label into either a mass of NAD+ or a molar amount with confidence.\n\nStability is the second distinctive feature. This coenzyme is known to be considerably less stable in solution than as a dry solid. That is a property of the molecule rather than a shortcoming of any particular lot: the dinucleotide is susceptible to hydrolysis and to reduction, and prepared solutions degrade on a timescale that matters. No product-specific stability or solution stability study is supplied and none is claimed, so the practical consequence is that solutions should be treated as short-lived and concentration verified at point of use rather than assumed from preparation.\n\nA third analytical point follows. Residual nicotinamide and NADH content are unverified alongside purity. Nicotinamide is a degradation product and a precursor; NADH is the reduced form and a distinct chemical species with different absorbance and different biochemical meaning. A purity figure that does not state how those were handled has not addressed either. For a coenzyme whose whole function concerns its oxidation state, the reduced-to-oxidised ratio is as relevant as the purity percentage.\n\nThe material is supplied as a solid in a sealed glass vial. It should reach room temperature before opening to limit moisture uptake.",
    "researchFocusTitle": "The Salvage Pathway Result, and Why Precursors Outperformed",
    "researchFocusDescription": "The most useful study available for this product concerns precursors rather than NAD+ itself, and its finding is directly relevant to anyone assuming that supplying the coenzyme is the way to raise it.\n\nA one-day double-blinded, placebo-controlled human study in Free Radical Biology and Medicine (PMID 37271226) compared six Combined Metabolic Activator formulations, each containing 1 g of a different NAD+ precursor. Its central conclusion is that the NAD+ salvage pathway is the main source for boosting NAD levels. Nicotinamide produced the largest rise in NAD products. Niacin came next, with nicotinamide riboside behind it and nicotinamide mononucleotide last among those that worked at all. Flush-free niacin produced no rise. Niacin caused a flushing reaction with decreased phospholipids and increased bilirubin, which the authors describe as potentially risky.\n\nTwo things in that result deserve emphasis. First, the salvage pathway finding has a mechanistic implication: cells largely rebuild NAD+ from small precursors rather than importing the intact dinucleotide, which is a large, charged molecule that does not cross membranes readily. A study showing that precursors raise NAD products is not incidental to the question of supplying NAD+ directly; it bears on it. Second, the ranking did not follow fashion. Nicotinamide, the simplest and cheapest precursor, outperformed nicotinamide riboside and nicotinamide mononucleotide, both of which are marketed as superior. And one marketed form, flush-free niacin, did not work at all.\n\nSupporting mechanistic work is available. Metabolomic profiling of replicatively senescent human fibroblasts, reported in Scientific Reports (PMID 27924925), turned up three things at once. The amidated salvage pathway had built up nicotinamide mononucleotide and nicotinamide riboside to a marked degree. CD73 emerged as the transport protein handling nicotinamide riboside. And intracellular NAD+ along with nicotinamide held steady regardless, even as sirtuin 1 fell. That last detail is worth noting: in senescent cells the coenzyme level held while the enzyme consuming it was downregulated, which complicates a simple account in which ageing is NAD+ depletion.\n\nAnother Scientific Reports paper (PMID 29215048) found that pharmacological ascorbate depleted cellular NAD+ preferentially in cancer versus normal cells, leading to ATP depletion. That establishes NAD+ as a measurable and manipulable intracellular target, which is useful context for experimental design.\n\nOne reference is frequently miscited and should be read precisely. Trials of Combined Metabolic Activators in mild-to-moderate COVID-19, placebo-controlled at phase 2 and double-blinded at phase 3, appeared in Advanced Science (PMID 34180141). Complete recovery arrived at 6.6 days against 9.3 in the phase 2 study, and at 5.7 days against 9.2 in the phase 3 study. Those formulations contained nicotinamide riboside, not NAD+ itself, and were multi-component activators rather than a single agent. The result belongs to the formulation.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status, Beginning With the Salt Form",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFour properties are unverified. The salt form for any given lot: free acid versus disodium salt materially changes the formula weight and therefore every molar calculation. Purity, residual nicotinamide and NADH content. Product-specific stability and solution stability, for which no study is supplied, noting that this coenzyme is known to be considerably less stable in solution than as a dry solid. And whether the stated 500 mg and 1000 mg figures are free-acid equivalent or as-is salt mass, which is not stated.\n\nThe salt form belongs first because it is upstream of everything else. A purity percentage, a mass check and a concentration calculation all depend on knowing what formula weight applies, and an assumption there propagates into every number downstream.\n\nThe nicotinamide and NADH question is the one most likely to be overlooked. Nicotinamide is both a precursor and a degradation product; NADH is the reduced form, a distinct species with different absorbance and different biochemical meaning. For a coenzyme whose function is defined by its oxidation state, the reduced-to-oxidised ratio carries as much information as the purity figure. Both can be resolved by HPLC with UV detection using conditions chosen to separate them, with the characteristic NADH absorbance at 340 nm providing a direct handle.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nNAD+ is not approved as a drug in any jurisdiction, for any indication. There is no approved labelling and no established dosing. No sterility or endotoxin claim is made for this material, and it is not supplied for injection or infusion.\n\nThe regulatory position is layered in a way that invites confusion, so it is worth separating. NAD+ is an endogenous coenzyme present in all living cells. It is a standard laboratory biochemical reagent. Certain NAD+ precursors are sold as dietary supplements in various jurisdictions by manufacturers who have assumed the applicable obligations. None of that makes the material supplied here a supplement or a medicine: it is research-grade material for laboratory use, not formulated, not assessed for human consumption, and not offered for ingestion, injection or infusion.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The 1 g precursor quantities and recovery-time figures in the research descriptions above are reported study parameters for different substances in different formulations, not instructions for this material.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid chemical powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is NAD+?",
        "answer": "Nicotinamide adenine dinucleotide, an endogenous coenzyme present in all living cells and central to redox biochemistry. It is also a standard laboratory reagent. PubChem records it as CID 5892, formula C21H27N7O14P2, molecular weight 663.4, CAS 53-84-9. It is not approved as a drug in any jurisdiction."
      },
      {
        "question": "Why does the salt form matter so much?",
        "answer": "Because it changes the formula weight and therefore every molar calculation. NAD+ is supplied as either the free acid or the disodium salt, and the mass weighed out includes the counter-ions. The salt form for any given lot is unverified, which puts an assumption upstream of every concentration derived from it."
      },
      {
        "question": "Do the 500 mg and 1000 mg figures refer to NAD+ content?",
        "answer": "Not stated, and that is recorded as unverified. Whether those are free-acid equivalent or as-is salt mass is not established, and they are two different readings of the same number. Without knowing which applies, the label cannot be converted reliably into either a mass of NAD+ or a molar amount."
      },
      {
        "question": "How stable is it in solution?",
        "answer": "Considerably less stable than as a dry solid, which is a known property of the molecule rather than a shortcoming of a particular lot. The dinucleotide is susceptible to hydrolysis and reduction. No product-specific stability study is supplied, so solutions should be treated as short-lived and concentration verified at point of use."
      },
      {
        "question": "What is the salvage pathway finding?",
        "answer": "A one-day double-blinded, placebo-controlled human study (PMID 37271226) concluded that the NAD+ salvage pathway is the main source for boosting NAD levels. Cells largely rebuild NAD+ from small precursors rather than importing the intact dinucleotide, which is a large charged molecule that does not cross membranes readily."
      },
      {
        "question": "Which precursor raised NAD most?",
        "answer": "Nicotinamide led, with niacin second, nicotinamide riboside third and nicotinamide mononucleotide fourth. Flush-free niacin achieved nothing. That ranking did not follow fashion: the simplest and cheapest precursor outperformed two forms marketed as superior, and one marketed form was ineffective."
      },
      {
        "question": "Were there safety findings among the precursors?",
        "answer": "Yes. Niacin caused a flushing reaction with decreased phospholipids and increased bilirubin, which the study's authors describe as potentially risky. That is a finding about niacin in that study rather than about this material, but it is part of the published record on raising NAD levels."
      },
      {
        "question": "Does ageing simply deplete NAD+?",
        "answer": "The picture is more complicated. A metabolomics study of replicatively senescent human fibroblasts (PMID 27924925) found intracellular NAD+ and nicotinamide maintained while sirtuin 1 was downregulated, alongside striking accumulation of nicotinamide mononucleotide and nicotinamide riboside. The coenzyme level held while the enzyme consuming it fell, which complicates a simple depletion account."
      },
      {
        "question": "Did the COVID-19 trials test NAD+?",
        "answer": "No. The phase 2 and phase 3 trials in Advanced Science (PMID 34180141) used Combined Metabolic Activators containing nicotinamide riboside, not NAD+ itself, and they were multi-component formulations rather than single agents. Recovery times were 6.6 against 9.3 days and 5.7 against 9.2 days. The result belongs to the formulation."
      },
      {
        "question": "How should residual nicotinamide and NADH be checked?",
        "answer": "By HPLC with UV detection under conditions chosen to separate them, with NADH's characteristic absorbance at 340 nm providing a direct handle. Nicotinamide is both precursor and degradation product; NADH is the reduced form with different biochemical meaning. A purity figure that does not state how they were handled has addressed neither."
      }
    ],
    "keywords": {
      "primary": "NAD+",
      "secondary": [
        "nicotinamide adenine dinucleotide",
        "NAD+ 500mg",
        "NAD+ molecular weight",
        "NAD+ CAS 53-84-9",
        "NAD+ vs NMN",
        "NAD+ disodium salt"
      ],
      "longTail": [
        "what is NAD+",
        "does NAD+ enter cells",
        "NAD+ vs NMN vs NR",
        "NAD+ molecular formula C21H27N7O14P2",
        "NAD+ free acid vs disodium salt molecular weight",
        "is NAD+ FDA approved",
        "NAD+ salvage pathway",
        "NAD+ enzyme assay reagent",
        "NAD+ 340 nm absorbance check",
        "NAD+ certificate of analysis"
      ],
      "intent": "Informational, with a strong verification component. The searcher wants to know what NAD+ is, whether taking it works, and how it differs from NMN and NR."
    },
    "unverified": [
      "Salt form for any given Heramino lot - free acid versus disodium salt materially changes the formula weight and therefore every molar calculation",
      "Purity, residual nicotinamide and NADH content - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Product-specific stability and solution stability - no study supplied, none claimed; this coenzyme is known to be considerably less stable in solution than as a dry solid",
      "Whether the stated 500 mg / 1000 mg figures are free-acid equivalent or as-is salt mass - not stated"
    ]
  },
  oxytocin: {
    "shortDescription": "Oxytocin is a cyclic nonapeptide closed by a disulfide bridge. PubChem records it as CID 439302, formula C43H66N12O12S2, molecular weight 1007.2, CAS 50-56-6. As a medicine the molecule is approved for obstetric use, administered intravenously or intramuscularly with clinical supervision. There is no approved intranasal oxytocin product in the United States, although the behavioural research literature overwhelmingly concerns intranasal administration. Supplied for laboratory research use only.",
    "productDetailsTitle": "A Disulfide-Closed Ring Where Reduction Costs Only Two Mass Units",
    "productDetailsDescription": "Oxytocin is a nonapeptide, cyclised by a disulfide bond between two cysteine residues. PubChem records it as CID 439302, formula C43H66N12O12S2, molecular weight 1007.2, CAS 50-56-6. The two sulfur atoms in that formula are the cysteine pair forming the ring.\n\nThat ring is the analytical crux of this product. The reduced linear form is mass-shifted by only two units out of 1007.2, roughly two parts in a thousand, and it is inactive. A measurement that cannot resolve two units at that mass cannot tell an active cyclic peptide from an inactive linear one, and no chromatographic purity percentage reports the distinction at all. Disulfide bridge integrity is unverified for this product, and for a molecule whose activity depends on the ring this is the first thing worth establishing rather than a footnote.\n\nA second consequence of disulfide chemistry is less widely appreciated. Disulfide-bonded peptides readily form intermolecular dimers: instead of the two cysteines in one molecule pairing with each other, cysteines in different molecules pair across. The result is a covalent dimer, roughly twice the mass, which is a distinct species and not detected by a routine purity figure alone. Dimer and oligomer content is unverified here. A sample can be chemically homogeneous by one measure while containing a substantial proportion of dimerised material, and size-exclusion chromatography or a mass measurement across the appropriate range is what would reveal it.\n\nThis compound also differs from most of the catalogue in that an approved drug substance specification exists. Oxytocin injection, USP is an approved product, so there is a compendial standard for the active ingredient covering identity, assay and related substances. Whether the supplied material meets that specification is unverified and should not be assumed; sharing a chemical name carries none of a monograph's assurances across.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 5 mg and 10 mg quantities. Those are fill masses rather than statements of peptide content; salt form and counter-ion content are not characterised. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "The Behavioural Literature: A Small Effect, One Positive Indication, Heavy Moderation",
    "researchFocusDescription": "Oxytocin has a large behavioural research literature and a popular reputation that runs well ahead of it. The two meta-analyses available here are a good corrective, and they are specific enough to quote properly.\n\nA review with meta-analyses in Translational Psychiatry (PMID 23695233) reports that in healthy participants intranasal oxytocin leads to better emotion recognition and more trust, but that the effects are moderated by context, personality and childhood experiences. Specifically, perceived out-group threat moderates them, and in individuals with untoward childhood experiences the positive effects seem lowered or absent. That is a substantial qualification: the effect is not a property of the molecule alone but of the molecule in a particular person in a particular situation.\n\nIts clinical findings are more sobering. Across nineteen clinical trials spanning autism, social anxiety, postnatal depression, obsessive-compulsive disorder, schizophrenia, borderline personality disorder and PTSD, with doses ranging from 15 IU to more than 7,000 IU, the combined effect size was d equals 0.32, N equals 304, with a confidence interval of 0.18 to 0.47 and P below 0.01. An effect size of 0.32 is small. And of all those disorders, only autism spectrum disorder showed a significant combined effect size, d equals 0.57, N equals 68, interval 0.15 to 0.99, P below 0.01, on sixty-eight participants.\n\nThe dose range in that analysis is worth pausing on. From 15 IU to more than 7,000 IU is a span of over four hundred-fold across trials pooled into one estimate. A meta-analysis combining interventions that differ that much is summarising a heterogeneous set of experiments, which is a reason to treat the pooled figure as approximate.\n\nThe second meta-analysis, in Psychoneuroendocrinology (PMID 21802859), confirms two specific effects and refutes a third. Intranasal oxytocin enhances recognition of facial expressions of emotion across thirteen effect sizes in 408 participants, and elevates in-group trust across eight effect sizes in 317. The hypothesis that out-group trust is significantly decreased was not supported, across ten effect sizes in 505 participants. That last point is useful: the idea that oxytocin promotes in-group favouritism at the cost of out-group trust is widely repeated and was not borne out.\n\nThe regulatory mismatch underlying all of this should be stated plainly. The behavioural literature overwhelmingly concerns intranasal administration, and there is no approved intranasal oxytocin product in the United States. The approved product is an injectable for obstetric use. So the research route and the approved route are different, and the effects described above were produced by a route for which no approved product exists.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status: The Ring, the Dimers and the Monograph",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSeven properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. Disulfide bridge integrity: oxytocin is cyclised by a disulfide bond, and the reduced linear form is mass-shifted by only two units and is inactive. Dimer and oligomer content: disulfide-bonded peptides readily form intermolecular dimers, which are not detected by a routine purity figure alone. And whether the supplied material meets the approved drug substance specification for oxytocin injection USP, which should not be assumed.\n\nThe middle two are where a standard certificate falls short. A two-unit shift against 1007.2 separates an active molecule from an inactive one, and a purity percentage does not report it. A covalent dimer at roughly twice the mass is a different species that a single-range purity method may not see. Establishing both requires a mass measurement of adequate resolution across an adequate range, and size-exclusion chromatography for the dimer question.\n\nThe monograph comparison matters because a benchmark genuinely exists for this molecule, unlike most in this catalogue. An approved product's active ingredient is released against a compendial specification under an inspected quality system. Research-grade material is not.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "An Approved Injectable Exists; No Approved Nasal Product Does",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use, and it must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nThe regulatory position needs stating in two parts because they point in different directions.\n\nThe molecule is an approved drug. Oxytocin injection, USP, marketed under names including Pitocin, is approved for obstetric indications and is administered intravenously or intramuscularly under clinical supervision. Obstetric use of oxytocin is a hospital intervention with monitoring, because the effects on uterine activity are potent and require it. The material supplied here is not that product: it has not been manufactured under pharmaceutical quality systems, has not been released against the compendial drug substance specification, has not been tested for sterility or endotoxin, and carries no approved labelling.\n\nAt the same time, there is no approved intranasal oxytocin product in the United States, and the behavioural research literature overwhelmingly concerns intranasal administration. So the route that produced the findings about emotion recognition and trust has no approved product behind it anywhere in that jurisdiction. Anyone encountering oxytocin discussed as a social or bonding agent should understand that this is an unapproved use by an unapproved route, studied in controlled research settings with small pooled effect sizes.\n\nThose research findings were obtained under ethical approval with screened participants and clinical oversight. The strongest clinical signal in the pooled analysis concerned autism spectrum disorder on sixty-eight participants, which is a preliminary result in a small sample, not a treatment.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The IU figures above are reported study parameters spanning more than a four-hundred-fold range across trials; they are not instructions. Sale is restricted to qualified researchers, laboratories and scientific institutions, and researchers remain responsible for compliance, approvals and risk assessment in their jurisdiction.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician.",
    "faqs": [
      {
        "question": "What is oxytocin?",
        "answer": "A cyclic nonapeptide closed by a disulfide bridge between two cysteine residues. PubChem records it as CID 439302, formula C43H66N12O12S2, molecular weight 1007.2, CAS 50-56-6. As a medicine the molecule is approved for obstetric use, administered intravenously or intramuscularly with clinical supervision."
      },
      {
        "question": "Why does the disulfide bridge matter?",
        "answer": "Because the reduced linear form is inactive and is mass-shifted by only two units out of 1007.2, about two parts in a thousand. A measurement that cannot resolve that cannot distinguish an active cyclic peptide from an inactive linear one, and a chromatographic purity percentage does not report the distinction at all."
      },
      {
        "question": "What is the dimer problem?",
        "answer": "Disulfide-bonded peptides readily form intermolecular dimers, where cysteines in different molecules pair across instead of within. The result is a covalent dimer at roughly twice the mass, a distinct species not detected by a routine purity figure alone. Size-exclusion chromatography or a mass measurement across an adequate range would reveal it."
      },
      {
        "question": "Is there an approved intranasal oxytocin product?",
        "answer": "Not in the United States, and this is the central mismatch. The behavioural research literature overwhelmingly concerns intranasal administration, while the approved product is an injectable for obstetric use. The route that produced the social and emotional findings has no approved product behind it in that jurisdiction."
      },
      {
        "question": "How large are the behavioural effects?",
        "answer": "Small. Across nineteen clinical trials in seven conditions, the combined effect size was d equals 0.32, N equals 304, interval 0.18 to 0.47, P below 0.01 (PMID 23695233). Of all those disorders only autism spectrum disorder showed a significant combined effect, d equals 0.57 on sixty-eight participants."
      },
      {
        "question": "Why is the pooled dose range a concern?",
        "answer": "Because it spans from 15 IU to more than 7,000 IU, over four hundred-fold, across trials combined into one estimate. A meta-analysis pooling interventions that differ that much is summarising a heterogeneous set of experiments, which is a reason to treat the pooled figure as approximate rather than precise."
      },
      {
        "question": "What moderates the effects in healthy participants?",
        "answer": "Context, personality and childhood experiences. Perceived out-group threat moderates them, and in individuals with untoward childhood experiences the positive effects seem lowered or absent. The effect is therefore not a property of the molecule alone but of the molecule in a particular person in a particular situation."
      },
      {
        "question": "Does oxytocin reduce out-group trust?",
        "answer": "The evidence does not support it. A meta-analysis in Psychoneuroendocrinology (PMID 21802859) confirmed enhanced recognition of facial emotion across thirteen effect sizes in 408 participants and elevated in-group trust across eight in 317, but the hypothesis that out-group trust is significantly decreased was not supported across ten effect sizes in 505 participants."
      },
      {
        "question": "Is this material the same as the approved drug?",
        "answer": "No. It has not been manufactured under pharmaceutical quality systems, has not been released against the compendial drug substance specification for oxytocin injection USP, has not been tested for sterility or endotoxin, and carries no approved labelling. Whether it meets that specification is unverified and should not be assumed."
      },
      {
        "question": "What do the 5 mg and 10 mg figures mean?",
        "answer": "Fill masses, not statements of peptide content. Salt form and counter-ion content are unverified and both affect molar calculations, so a molar quantity should be derived from analysis of the lot. Note also that these are mass figures, whereas the clinical and research literature on this molecule uses international units."
      }
    ],
    "keywords": {
      "primary": "Oxytocin",
      "secondary": [
        "oxytocin peptide",
        "oxytocin molecular weight",
        "oxytocin CAS 50-56-6",
        "intranasal oxytocin",
        "oxytocin vs vasopressin",
        "oxytocin nonapeptide"
      ],
      "longTail": [
        "what is oxytocin",
        "does intranasal oxytocin work",
        "oxytocin molecular formula C43H66N12O12S2",
        "oxytocin effect size meta-analysis",
        "is oxytocin the love hormone",
        "oxytocin vs vasopressin difference",
        "oxytocin disulfide bridge",
        "oxytocin IU to mg",
        "is intranasal oxytocin approved",
        "oxytocin certificate of analysis"
      ],
      "intent": "Informational. The searcher wants to know what oxytocin is, whether the trust and social effects are real, and how the approved use differs from the research use."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Disulfide bridge integrity - oxytocin is cyclised by a disulfide bond; the reduced linear form is mass-shifted by only 2 units and is inactive",
      "Dimer and oligomer content - disulfide-bonded peptides readily form intermolecular dimers, which are not detected by a routine purity figure alone",
      "Whether the supplied material meets the approved drug substance specification for oxytocin injection USP - it should not be assumed to"
    ]
  },
  "pt-141": {
    "shortDescription": "PT-141 is bremelanotide, a cyclic melanocortin receptor agonist. PubChem records it as CID 9941379, formula C50H68N14O10, molecular weight 1025.2, CAS 189691-06-3. It is FDA-approved as Vyleesi for acquired, generalised hypoactive sexual desire disorder in premenopausal women, as a 1.75 mg subcutaneous autoinjector. Material sold as research-grade PT-141 is not that approved product. Supplied for laboratory research use only.",
    "productDetailsTitle": "An Approved Compound Nearly Isobaric With Another in This Catalogue",
    "productDetailsDescription": "PT-141 is bremelanotide, a cyclic peptide acting at melanocortin receptors. PubChem records it as CID 9941379, formula C50H68N14O10, molecular weight 1025.2, CAS 189691-06-3.\n\nThe analytical difficulty on this product is the same one documented for Melanotan-II, viewed from the other side. Melanotan-II is CID 92432, formula C50H69N15O9, molecular weight 1024.2. The two differ by roughly one gram per mole. They are different compounds with different pharmacology and different regulatory status, one approved and one not, and intact low-resolution mass spectrometry cannot separate them. Both are sold in this catalogue, which makes the distinction a practical matter rather than an abstract one. A certificate reporting an observed mass of about 1025 at modest resolution has not established which of the two it measured. Discriminating them requires high-resolution mass spectrometry, where the exact masses differ measurably, or fragmentation analysis, or orthogonal separation against authentic reference standards.\n\nThe second structural point is the ring. PT-141 is a cyclic peptide, and the linear form is a distinct, different compound of the same residue composition. Same residues, same composition, different molecule, because the ring constrains the conformation that engages the receptor. Cyclic lactam ring integrity for any given lot is unverified here.\n\nThis product sits in the same category as tirzepatide and oxytocin in this catalogue: an approved drug substance exists, which means a regulatory specification exists for the active ingredient. Whether the supplied material matches that approved drug substance specification is unverified and should not be assumed. The approved product's assurances attach to the approved product.\n\nThe material is supplied as a solid in a sealed glass vial in a nominal 10 mg quantity. That is a fill mass rather than a statement of peptide content; salt form and counter-ion content are not characterised here and both affect molar calculations. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "A Phase 3 Programme, and an Independent Review Alongside It",
    "researchFocusDescription": "This compound has a complete registration-grade evidence base, which makes it one of the better-documented entries in this catalogue and a useful case for reading sponsor-authored and independent sources together.\n\nThe RECONNECT programme consisted of two identically designed double-blind randomised placebo-controlled studies with an optional 52-week open-label extension. Prespecified and integrated subgroup analyses published in the Journal of Women's Health (PMID 35230162) covered 1,202 patients. Participants self-administered 1.75 mg subcutaneously by autoinjector as needed before sexual activity for 24 weeks. The analyses found statistically significant improvements in the Female Sexual Function Index desire domain and in item 13 of the Female Sexual Distress Scale across age, weight, BMI and bioavailable-testosterone subgroups, with few exceptions. Authors include personnel from Palatin Technologies and AMAG Pharmaceuticals, the sponsors.\n\nTwo identically designed trials is a stronger design than one, since a replicated result is harder to attribute to chance or to a quirk of a single protocol. Consistency across subgroups defined by age, weight, BMI and testosterone is also meaningful: an effect that holds across those strata is less likely to be an artefact of one subpopulation.\n\nThe phase 2b dose-ranging work, published in the Journal of Sexual Medicine (PMID 31277966), reported that at the 1.75 mg dose all seven endpoints reached statistical significance against placebo in the overall modified intention-to-treat population, with P values at or below 0.03. The responder definitions from that study were then carried into the phase 3 registration programme. That sequence is worth noticing. Defining responder criteria in a dose-ranging study and then applying them prospectively in the registration trials is better practice than choosing definitions after seeing phase 3 data, and it is the kind of methodological detail that distinguishes a credible programme. This paper's authors also include Palatin Technologies personnel.\n\nBecause the two primary sources are sponsor-authored, an independent appraisal matters. A drug-bulletin review in The Medical Letter on Drugs and Therapeutics (PMID 31381550) covers bremelanotide for hypoactive sexual desire disorder, addressing efficacy, adverse effects, drug interactions, dosage, pregnancy and lactation. Drug bulletins of this kind are written without manufacturer involvement specifically to provide an independent read, and the existence of one here means a reader is not confined to sponsor publications.\n\nThe approved indication is narrow and should be quoted as such: acquired, generalised hypoactive sexual desire disorder in premenopausal women. Each qualifier was part of the population studied and approved for.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSeven properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. Cyclic lactam ring integrity for any given lot, PT-141 being a cyclic peptide whose linear form is a distinct, different compound of the same residue composition. Discrimination from Melanotan-II, the two differing by roughly 1 g/mol so that intact low-resolution mass spectrometry cannot separate them, with both sold in this catalogue. And whether the supplied material matches the approved drug substance specification, which should not be assumed.\n\nThe discrimination problem is the one that most repays attention, because the confusable compound is not hypothetical: it is another product in the same catalogue, at a nearly identical mass. Any identity work on this material that does not explicitly rule out Melanotan-II has not done the job. High-resolution mass spectrometry, fragmentation analysis or orthogonal separation against authentic reference standards for both compounds is what resolves it.\n\nThe approved-specification comparison matters because a real benchmark exists. The active ingredient in the approved product is released against a regulatory specification covering identity, assay, related substances and stereochemical purity, under an inspected quality system. Research-grade material is not, and sharing a chemical name transfers none of it.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "An Approved Autoinjector Exists, and This Is Not It",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use, and it must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nBremelanotide is an approved medicine. The FDA approved it as Vyleesi for acquired, generalised hypoactive sexual desire disorder in premenopausal women, supplied as a 1.75 mg subcutaneous autoinjector used as needed before sexual activity. That product has regulator-reviewed labelling, an established dose, a characterised adverse-effect profile, documented drug interactions, pregnancy and lactation information and post-marketing surveillance.\n\nMaterial sold as research-grade PT-141 is not that approved product. It has not been manufactured under pharmaceutical quality systems, has not been released against the approved drug substance specification, has not been tested for sterility or endotoxin, carries no approved labelling, and comes in a vial rather than a metered autoinjector delivering a fixed 1.75 mg dose. The approved product's assurances do not transfer to it.\n\nTwo further points are specific to this material. Its ring integrity is unverified, and the linear form is a different compound. And it is nearly isobaric with Melanotan-II, another product in this catalogue and an unapproved substance about which multiple national health organisations have issued safety warnings; routine low-resolution mass measurement cannot distinguish the two.\n\nThe approved indication is narrow, and every qualifier in it was part of the studied population: acquired, generalised hypoactive sexual desire disorder, in premenopausal women. Anyone who needs this medicine needs the approved product on prescription through a regulated supply chain, with the clinical assessment that establishes whether the diagnosis applies.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The 1.75 mg figure above describes the approved product and is not an instruction for this material. Sale is restricted to qualified researchers, laboratories and scientific institutions, and researchers remain responsible for compliance, approvals and risk assessment in their jurisdiction.\n\nNothing here constitutes medical advice.",
    "faqs": [
      {
        "question": "What is PT-141?",
        "answer": "It is bremelanotide, a cyclic peptide acting at melanocortin receptors. PubChem records it as CID 9941379, formula C50H68N14O10, molecular weight 1025.2, CAS 189691-06-3. It is FDA-approved as Vyleesi, and research-grade material sold under the PT-141 name is not that approved product."
      },
      {
        "question": "What is the approved product and indication?",
        "answer": "Vyleesi, a 1.75 mg subcutaneous autoinjector used as needed before sexual activity, approved for acquired, generalised hypoactive sexual desire disorder in premenopausal women. Every qualifier in that indication was part of the studied and approved population."
      },
      {
        "question": "Why is it hard to distinguish from Melanotan-II?",
        "answer": "Because they are nearly isobaric. Melanotan-II is CID 92432 at molecular weight 1024.2, roughly one gram per mole from bremelanotide's 1025.2. They have different pharmacology and different regulatory status, one approved and one not, and intact low-resolution mass spectrometry cannot separate them. Both are sold in this catalogue."
      },
      {
        "question": "How would the two be told apart?",
        "answer": "By high-resolution mass spectrometry, where their exact masses differ measurably, or by fragmentation analysis, or by orthogonal separation against authentic reference standards for both compounds. Any identity work on this material that does not explicitly rule out Melanotan-II has not completed the task."
      },
      {
        "question": "Why does the cyclic ring matter?",
        "answer": "Because the linear form is a distinct, different compound of the same residue composition. Same residues and same composition, different molecule, since the ring constrains the conformation that engages the receptor. Cyclic lactam ring integrity for any given lot is unverified for this product."
      },
      {
        "question": "What did the phase 3 programme show?",
        "answer": "RECONNECT comprised two identically designed double-blind randomised placebo-controlled studies with an optional 52-week extension. Integrated and subgroup analyses in 1,202 patients (PMID 35230162) found statistically significant improvements in the FSFI desire domain and FSDS-DAO item 13 across age, weight, BMI and bioavailable-testosterone subgroups, with few exceptions."
      },
      {
        "question": "Why does two identical trials matter?",
        "answer": "Because a replicated result is harder to attribute to chance or to a quirk of one protocol. Consistency across subgroups defined by age, weight, BMI and testosterone adds to that: an effect holding across those strata is less likely to be an artefact of one subpopulation."
      },
      {
        "question": "What was notable about the phase 2b work?",
        "answer": "At 1.75 mg all seven endpoints reached statistical significance against placebo in the overall modified intention-to-treat population, with P at or below 0.03 (PMID 31277966). More notably, the responder definitions from that study were carried prospectively into phase 3, which is better practice than choosing definitions after seeing registration data."
      },
      {
        "question": "Are the main sources sponsor-authored?",
        "answer": "The two primary trial papers include Palatin Technologies and AMAG Pharmaceuticals personnel among their authors, which is disclosed and normal for industry trials. An independent appraisal also exists: a drug-bulletin review in The Medical Letter on Drugs and Therapeutics (PMID 31381550), written without manufacturer involvement, covering efficacy, adverse effects, interactions, dosage, pregnancy and lactation."
      },
      {
        "question": "Is this material equivalent to the approved product?",
        "answer": "No. It has not been made under pharmaceutical quality systems, not released against the approved drug substance specification, not tested for sterility or endotoxin, carries no approved labelling, and comes in a vial rather than a metered autoinjector delivering a fixed dose. Whether it matches that specification is unverified and should not be assumed."
      }
    ],
    "keywords": {
      "primary": "PT-141",
      "secondary": [
        "bremelanotide",
        "PT-141 peptide",
        "Vyleesi",
        "PT-141 molecular weight",
        "melanocortin receptor agonist",
        "PT-141 vs Melanotan 2"
      ],
      "longTail": [
        "what is PT-141",
        "is PT-141 bremelanotide",
        "is PT-141 FDA approved",
        "PT-141 molecular formula C50H68N14O10",
        "PT-141 CAS 189691-06-3",
        "PT-141 RECONNECT phase 3",
        "PT-141 vs Melanotan 1",
        "is PT-141 cyclic peptide",
        "PT-141 for men evidence",
        "PT-141 certificate of analysis"
      ],
      "intent": "Informational with a regulatory component. The searcher wants to know what PT-141 is, that it is bremelanotide, what the approval covers, and how it differs from the melanotans."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Cyclic (lactam) ring integrity for any given lot - PT-141 is a cyclic peptide and the linear form is a distinct, different compound of the same residue composition",
      "Discrimination from Melanotan-II - the two differ by roughly 1 g/mol and intact low-resolution MS cannot separate them; both are sold in this catalogue",
      "Whether the supplied material matches the approved drug substance specification - it should not be assumed to"
    ]
  },
  selank: {
    "shortDescription": "Selank is a synthetic heptapeptide derived from the immune peptide tuftsin, with a C-terminal Pro-Gly-Pro tripeptide appended. PubChem records it as CID 11765600, formula C33H57N11O9, molecular weight 751.9, CAS 129954-34-3. It is registered and clinically used in Russia as an anxiolytic, and is not approved in the United States or the European Union. Supplied as a solid for laboratory research use only.",
    "productDetailsTitle": "An Immune Peptide Repurposed, and No Sulfur Anywhere",
    "productDetailsDescription": "Selank is a synthetic heptapeptide. PubChem records it as CID 11765600, formula C33H57N11O9, molecular weight 751.9, CAS 129954-34-3. Note what the formula does not contain: there is no sulfur, so no cysteine or methionine, no disulfide bridge, and no oxidation-sensitive sulfur-containing residue. That makes it analytically simpler than most peptides in this catalogue, including its frequent companion Semax, which does carry a sulfur atom.\n\nIts origin is in immunology rather than neuroscience, which is the detail that makes it interesting. The parent molecule is tuftsin, a short peptide derived from immunoglobulin G with phagocyte-stimulating activity. Selank is a tuftsin analogue with a C-terminal Pro-Gly-Pro tripeptide appended, the same stabilising strategy used in Semax: proline-rich termini resist peptidase cleavage because proline's ring geometry obstructs the enzymes that would otherwise clear a short peptide rapidly.\n\nSo a compound registered as an anxiolytic is structurally an immune peptide derivative. That is not as incongruous as it sounds, since immune signalling and anxiety-related neurobiology intersect through cytokine effects on the brain, but it does mean the mechanism should not be assumed to be a classical neurotransmitter one. Nothing in the sources available here identifies a receptor for Selank, and no established target is asserted on this page.\n\nThe shared Pro-Gly-Pro moiety raises the same attribution question that applies to Semax. Pro-Gly-Pro has been studied separately and shown to be pharmacologically active in its own right. Any effect attributed to Selank may therefore belong to the tuftsin-derived portion, to the Pro-Gly-Pro tail, to the intact heptapeptide, or to a cleavage product. Resolving that requires the fragments as comparators, and a study using only the intact molecule cannot apportion the effect.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 5 mg and 10 mg quantities. Those are fill masses rather than statements of peptide content; salt form and counter-ion content are not characterised here, and against a mass of 751.9 a counter-ion is a proportionally large share of what the balance reads. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "One Placebo-Controlled Imaging Study, and Not Much Else",
    "researchFocusDescription": "The evidence specific to Selank among the references compiled here amounts to one human study, and it is worth examining closely because it is the only direct evidence available.\n\nThe study, in Doklady Biological Sciences (PMID 32342318), used resting-state functional MRI in 52 healthy participants, comparing Selank and Semax against placebo, examining functional connectivity between the right amygdala and the right temporal cortex, with the amygdala and dorsolateral prefrontal cortex as regions of interest. It reported both general and compound-specific effects.\n\nThe amygdala focus is apt for an anxiolytic candidate. The amygdala is central to threat processing and anxiety, and its functional coupling with cortical regions is a plausible place to look for an effect from an anxiolytic. A placebo-controlled design in humans with an objective imaging endpoint rather than a self-report scale is also a reasonable standard. And running both compounds within one protocol is the right way to compare them, since cross-study comparison cannot separate compound differences from protocol differences.\n\nThe limits should be equally clear. Fifty-two healthy participants is a modest sample for neuroimaging, where multiple comparisons across regions are a known source of false positives. More fundamentally, the participants were healthy. A change in amygdala connectivity in people without anxiety is not a demonstration of anxiolytic effect; anxiolytic activity would have to be shown in people with anxiety, measured against anxiety outcomes. And a connectivity change is a neurobiological measurement, not a clinical one: it shows the compound does something to the brain, not that the something relieves symptoms.\n\nTwo other references compiled for this product concern Semax rather than Selank. A transcriptome analysis in rat cerebral ischaemia (PMID 28255762) and a rat myocardial infarction study (PMID 17385423) both examine the other compound. They are included because the two peptides are routinely discussed together and share the Pro-Gly-Pro moiety, and the transcriptome paper is the source establishing that Pro-Gly-Pro is active in its own right. They are not evidence about Selank.\n\nSo the honest position is this: Selank is registered in Russia as an anxiolytic, and the evidence available on this page consists of one placebo-controlled imaging study in healthy volunteers showing altered amygdala connectivity. No controlled trial in an anxiety population appears among these references, and no receptor or molecular target is established.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFour properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations, for which no data is provided. Product-specific stability, shelf life and reconstituted stability, for which no study exists. And purity.\n\nThis compound is in a better analytical position than many in this catalogue in one respect. With no sulfur in the formula there is no disulfide bridge to reduce, no free thiol to oxidise and no methionine sulfoxide to miss, which removes the class of problem that a routine purity figure most commonly fails to detect. The mass of 751.9 is unambiguous and readily confirmed.\n\nWhat remains worth checking is the integrity of the Pro-Gly-Pro terminus, since its loss would leave the tuftsin-derived portion alone, a smaller species with its own activity. That is detectable by mass but not reported by a purity percentage.\n\nSalt form matters proportionally more on a small peptide. A counter-ion contributing fifty or a hundred mass units against 751.9 is a substantial share of the weighed mass, so a molar calculation resting on an assumed salt form can be meaningfully wrong in a way it would not be for a peptide of four thousand daltons.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present and reverse-phase HPLC with UV detection gives a purity profile.",
    "complianceNoticeTitle": "Registered in Russia, Not Approved in the US or EU",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nSelank is registered and clinically used in Russia as an anxiolytic. It is not approved in the United States or the European Union, for any indication.\n\nThat split position should be read carefully in both directions. A national registration is a genuine regulatory fact: an authority reviewed a dossier and permitted a product. It does not transfer across borders, because regulators apply different evidentiary standards to different submissions, which is why the FDA and EMA each conduct their own assessment rather than deferring to another agency. A compound registered in Russia but not approved in the US or EU has not been judged unsafe by those agencies; it has not been through their review, which is a different thing.\n\nThis material is not a registered medicinal product in any case. It has not been manufactured under pharmaceutical quality systems, has not been released against any medicinal specification, has not been tested for sterility or endotoxin, and carries no approved labelling from any jurisdiction. The Russian registration attaches to a registered product, not to research-grade material supplied in a vial.\n\nAnxiety disorders are diagnosable conditions requiring clinical assessment, and approved treatments for them exist, both pharmacological and psychological. The one human study available for this compound was conducted in healthy volunteers with an imaging endpoint, not in people with anxiety and not against symptom outcomes, so it is not evidence of therapeutic benefit. Anyone experiencing anxiety should seek care from a qualified clinician.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published research; it is educational content about a compound, not instruction for using a product.\n\nSale is restricted to qualified researchers, laboratories and scientific institutions. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment, and standard practice for handling solid peptide powders applies.\n\nNothing here constitutes medical advice.",
    "faqs": [
      {
        "question": "What is Selank?",
        "answer": "A synthetic heptapeptide derived from tuftsin, with a C-terminal Pro-Gly-Pro tripeptide appended. PubChem records it as CID 11765600, formula C33H57N11O9, molecular weight 751.9, CAS 129954-34-3. It is registered in Russia as an anxiolytic and is not approved in the US or EU."
      },
      {
        "question": "What is tuftsin?",
        "answer": "A short peptide derived from immunoglobulin G with phagocyte-stimulating activity. Selank is an analogue of it, which means a compound registered as an anxiolytic is structurally an immune peptide derivative. Immune signalling and anxiety-related neurobiology do intersect through cytokine effects on the brain, so that is less incongruous than it first appears."
      },
      {
        "question": "What receptor does it act on?",
        "answer": "Nothing in the sources available here identifies one, and no established target is asserted on this page. Because the molecule derives from an immune peptide rather than a neurotransmitter, its mechanism should not be assumed to be a classical neurotransmitter one."
      },
      {
        "question": "Why is Pro-Gly-Pro attached?",
        "answer": "To resist enzymatic clearance. Proline-rich termini obstruct the peptidases that would otherwise degrade a short peptide rapidly, because proline's ring geometry interferes with the enzymes' requirements. It is the same stabilising strategy used in Semax, which shares the same C-terminal tripeptide."
      },
      {
        "question": "Does the Pro-Gly-Pro tail have its own activity?",
        "answer": "Yes. Pro-Gly-Pro has been studied separately and shown to be pharmacologically active in its own right. So an effect attributed to Selank may belong to the tuftsin-derived portion, to the tail, to the intact heptapeptide, or to a cleavage product, and resolving that requires the fragments as comparators."
      },
      {
        "question": "What did the human study find?",
        "answer": "Resting-state functional MRI in 52 healthy participants comparing Selank and Semax against placebo found both general and compound-specific effects on functional connectivity between the right amygdala and right temporal cortex (PMID 32342318). The amygdala focus is apt for an anxiolytic candidate, given its role in threat processing."
      },
      {
        "question": "Does that show an anxiolytic effect?",
        "answer": "No. The participants were healthy, and a change in amygdala connectivity in people without anxiety is not a demonstration of anxiolytic effect. That would require showing an effect in people with anxiety, measured against anxiety outcomes. A connectivity change shows the compound does something to the brain, not that it relieves symptoms."
      },
      {
        "question": "How strong is that study?",
        "answer": "Reasonable in design, limited in scale. A placebo-controlled human protocol with an objective imaging endpoint and both compounds run together is good practice. But 52 participants is modest for neuroimaging, where multiple comparisons across regions are a known source of false positives, and the population was healthy."
      },
      {
        "question": "Are the other references about Selank?",
        "answer": "No. The rat cerebral ischaemia transcriptome study (PMID 28255762) and the rat myocardial infarction study (PMID 17385423) both examine Semax. They are included because the two peptides are routinely discussed together and share the Pro-Gly-Pro moiety, and the first is the source showing that moiety is independently active. Neither is evidence about Selank."
      },
      {
        "question": "Is this material simpler to verify than most?",
        "answer": "In one respect, yes. The formula contains no sulfur, so there is no disulfide to reduce, no free thiol to oxidise and no methionine sulfoxide to miss, which removes the class of problem a routine purity figure most often fails to detect. The mass of 751.9 is unambiguous and readily confirmed."
      }
    ],
    "keywords": {
      "primary": "Selank",
      "secondary": [
        "Selank peptide",
        "tuftsin analogue",
        "Selank molecular weight",
        "anxiolytic peptide",
        "Selank CAS",
        "TP-7 peptide"
      ],
      "longTail": [
        "what is Selank",
        "Selank molecular formula C33H57N11O9",
        "Selank vs Semax difference",
        "what is tuftsin peptide",
        "is Selank FDA approved",
        "Selank approved in Russia",
        "Selank human study fMRI amygdala",
        "Selank CAS 129954-34-3",
        "does Selank reduce anxiety evidence",
        "Selank Pro-Gly-Pro tail"
      ],
      "intent": "Informational. The searcher wants to know what Selank is, its relationship to tuftsin and Semax, and what evidence exists."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim"
    ]
  },
  semaglutide: {
    "shortDescription": "Semaglutide is a long-acting GLP-1 receptor agonist. PubChem records it as CID 56843331, formula C187H291N45O59, molecular weight approximately 4114, CAS 910463-68-2. It was approved by the FDA in December 2017 for type 2 diabetes and in June 2021 for chronic weight management, with an oral formulation also approved. The material supplied here is research-grade and is not an approved product. Supplied for laboratory research use only.",
    "productDetailsTitle": "A Long-Acting Analogue, and What That Engineering Buys",
    "productDetailsDescription": "Semaglutide is a modified analogue of glucagon-like peptide-1, engineered for an extended duration of action. PubChem records it as CID 56843331, formula C187H291N45O59, molecular weight approximately 4114, CAS 910463-68-2. The formula contains no sulfur, so there is no disulfide bridge to reduce.\n\nNative GLP-1 has a half-life of a couple of minutes, because the enzyme dipeptidyl peptidase-4 cleaves it almost immediately. Any useful GLP-1 agonist therefore has to solve that problem first, and the distinction between short-acting and long-acting agents in this class is a central theme of its pharmacology. A review in Molecular Metabolism (PMID 33068776) covers GLP-1 receptor agonist mechanisms, the difference between short- and long-acting agents, and tachyphylaxis.\n\nThat last term is worth drawing out, because it is the part of the class pharmacology most often left out of summaries. Tachyphylaxis is a diminishing response to continued exposure. For GLP-1 agonists it applies particularly to the gastric-emptying effect: slowed gastric emptying contributes to early satiety and to nausea, and with sustained exposure that component attenuates while others persist. So the effects of a long-acting agent are not simply a steady version of a short-acting one's; the balance between its mechanisms shifts over time. Short- and long-acting agents in this class are genuinely different pharmacological propositions rather than the same drug at different intervals.\n\nThis product belongs to the small group in this catalogue where approved medicines containing the same active compound already exist. That changes what research-grade material means. For an investigational compound, research material is the only form available. Here a regulator-reviewed product exists, manufactured under pharmaceutical quality systems with established labelling, and this material is not it.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 10, 20 and 30 mg quantities. Those are fill masses rather than statements of peptide content; salt form and counter-ion content are not characterised here. Sterility and endotoxin content are not established for research material and are explicitly unverified. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "The Safety Literature, Including the Parts That Require Monitoring",
    "researchFocusDescription": "Semaglutide has one of the largest clinical evidence bases of any compound discussed in this catalogue. The useful thing to report is not its efficacy, which is well established and widely summarised, but the safety findings that accompany it, because those are routinely omitted.\n\nA review in Frontiers in Endocrinology (PMID 34305810) on the safety of semaglutide draws on the SUSTAIN and PIONEER programmes and identifies several specific areas. Gastrointestinal effects are the most common, which follows directly from the gastric-emptying mechanism. Cholelithiasis appears as a concern, consistent with what is seen generally where substantial and rapid weight reduction occurs. And retinopathy monitoring is identified as a consideration.\n\nThe retinopathy point deserves particular attention because it is counterintuitive and therefore easy to dismiss. A rapid improvement in glycaemic control can be associated with worsening of existing diabetic retinopathy, which means that an intervention working well on its primary endpoint can transiently worsen a complication. That is why monitoring rather than reassurance is the recommendation. It is also a good illustration of why an efficacy headline and a safety profile have to be read together: the mechanism producing the benefit is implicated in the risk.\n\nFor comparative context, a review in Cardiovascular Diabetology (PMID 36050763) covers tirzepatide as a dual GIP and GLP-1 co-agonist and includes a head-to-head comparison against semaglutide 1.0 mg, with the contribution of the GIP component noted as an open mechanistic question. A head-to-head trial is the strongest form of comparison, and it is worth noting that the comparator dose matters: results against semaglutide 1.0 mg do not automatically describe how the two compare at other doses.\n\nThe regulatory history is itself informative about the evidence. FDA approval came in December 2017 for type 2 diabetes and in June 2021 for chronic weight management, with an oral formulation also approved. Three and a half years separate the two indications, and that interval represents the additional trial programme required to support the second. Approval for one indication does not carry across to another, and an oral formulation required its own review because bioavailability for a peptide of this size by that route is a substantial pharmaceutical problem in its own right.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Research Material Against an Approved Standard",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFive properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations, for which no data is provided. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. And sterility and endotoxin content, which are not established for research material and are explicitly stated as unverified here.\n\nThose gaps carry particular weight because a benchmark exists. The active ingredient in an approved semaglutide product is released against a pharmaceutical specification covering identity, assay, related substances, sterility and endotoxin, under a quality system subject to regulatory inspection. Research-grade material is not. The difference is not how carefully the same thing was made; it is the difference between material with a documented specification and material without one. Nothing on this page asserts equivalence to an approved product.\n\nRelated-substance control is also a substantial undertaking for a modified peptide of this size. A molecule of around 4114 daltons admits far more closely related impurities than a short peptide does, including truncations, deletions and incomplete modifications, and some of them elute close to the main peak. That is why an approved product's specification addresses them explicitly and why the absence of any purity figure here is a meaningful gap rather than a formality.\n\nHeramino has not performed independent laboratory testing or manufacturing validation on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present and reverse-phase HPLC with UV detection gives a purity profile.",
    "complianceNoticeTitle": "Approved Medicines Exist, and This Is Not One of Them",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use, and it must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nSemaglutide is an approved human medicine. The FDA approved it in December 2017 for type 2 diabetes and in June 2021 for chronic weight management, and an oral formulation is also approved. Approved products have regulator-reviewed labelling, established dosing and titration schedules, a characterised adverse-effect profile, contraindications, interaction information, monitoring requirements and ongoing post-marketing surveillance.\n\nThe material supplied here is not an approved product and is not a substitute for one. It has not been manufactured under pharmaceutical quality systems, has not been released against a regulatory specification, has not been tested for sterility or bacterial endotoxin, and carries no approved labelling. The existence of approved medicines containing the same active compound transfers none of those assurances to this material. Someone who needs semaglutide needs an approved product, obtained on prescription through a regulated supply chain, with the clinical oversight that accompanies it.\n\nThat oversight is not a formality for this class. The published safety literature identifies gastrointestinal effects, cholelithiasis and the need for retinopathy monitoring, the last because rapid glycaemic improvement can transiently worsen existing diabetic retinopathy. Approved products carry specific titration schedules partly to manage tolerability. None of that labelling information is reproduced here, and this page is not a source for it.\n\nType 2 diabetes and obesity are serious conditions requiring clinical management, and approved treatments for both exist.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The 1.0 mg figure in the research description above is a reported comparator dose from a trial, and the vial quantities are fill masses; neither is a dose.\n\nSale is restricted to qualified researchers, laboratories and scientific institutions. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment, and standard practice for handling solid peptide powders applies.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician.",
    "faqs": [
      {
        "question": "What is semaglutide?",
        "answer": "A modified long-acting analogue of glucagon-like peptide-1 acting as a GLP-1 receptor agonist. PubChem records it as CID 56843331, formula C187H291N45O59, molecular weight approximately 4114, CAS 910463-68-2. It is an approved human medicine, and the material supplied here is research-grade rather than an approved product."
      },
      {
        "question": "Why does a GLP-1 analogue need modifying?",
        "answer": "Because native GLP-1 has a half-life of a couple of minutes: dipeptidyl peptidase-4 cleaves it almost immediately. Any useful agonist in this class has to solve that first, which is why the distinction between short-acting and long-acting agents is central to the class pharmacology."
      },
      {
        "question": "What is tachyphylaxis and why does it matter?",
        "answer": "A diminishing response to continued exposure. For GLP-1 agonists it applies particularly to slowed gastric emptying, which contributes to early satiety and nausea and attenuates with sustained exposure while other effects persist. So a long-acting agent is not a steady version of a short-acting one; the balance between its mechanisms shifts over time."
      },
      {
        "question": "What safety findings are documented?",
        "answer": "A review in Frontiers in Endocrinology (PMID 34305810) drawing on SUSTAIN and PIONEER identifies gastrointestinal effects as most common, which follows from the gastric-emptying mechanism, alongside cholelithiasis and the need for retinopathy monitoring."
      },
      {
        "question": "Why is retinopathy monitoring recommended?",
        "answer": "Because rapid improvement in glycaemic control can be associated with worsening of existing diabetic retinopathy. That makes it counterintuitive and easy to dismiss: an intervention succeeding on its primary endpoint can transiently worsen a complication, which is why monitoring rather than reassurance is the recommendation."
      },
      {
        "question": "How does it compare with tirzepatide?",
        "answer": "A review in Cardiovascular Diabetology (PMID 36050763) covers tirzepatide as a dual GIP and GLP-1 co-agonist and includes a head-to-head against semaglutide 1.0 mg. The comparator dose matters: results against 1.0 mg do not automatically describe how the two compare at other doses."
      },
      {
        "question": "Why were there two separate approvals?",
        "answer": "Because an approval covers an indication, not a molecule. December 2017 was for type 2 diabetes and June 2021 for chronic weight management, and the three and a half years between them represent the additional trial programme required for the second. The oral formulation also needed its own review."
      },
      {
        "question": "Is this material the same as the approved medicine?",
        "answer": "No. It has not been manufactured under pharmaceutical quality systems, has not been released against a regulatory specification, has not been tested for sterility or endotoxin, and carries no approved labelling. The existence of approved products containing the same compound transfers none of those assurances to this material."
      },
      {
        "question": "Why does purity matter for a peptide this size?",
        "answer": "Because a modified peptide of around 4114 daltons admits far more closely related impurities than a short one: truncations, deletions and incomplete modifications, some eluting close to the main peak. An approved product's specification addresses those explicitly, which is why the absence of any purity figure here is a meaningful gap."
      },
      {
        "question": "What do the vial quantities mean?",
        "answer": "Fill masses, not statements of peptide content and not doses. Salt form and counter-ion content are unverified and both affect molar calculations, so a molar quantity should be derived from analysis of the lot. Sterility and endotoxin content are also explicitly unverified."
      }
    ],
    "keywords": {
      "primary": "semaglutide",
      "secondary": [
        "semaglutide research peptide",
        "GLP-1 receptor agonist",
        "semaglutide molecular weight",
        "semaglutide molecular formula",
        "semaglutide research use only",
        "GLP-1 analogue peptide"
      ],
      "longTail": [
        "what is semaglutide and how does it work",
        "semaglutide molecular formula C187H291N45O59",
        "semaglutide molecular weight 4114",
        "semaglutide vs tirzepatide difference",
        "semaglutide vs retatrutide receptor targets",
        "is semaglutide FDA approved",
        "semaglutide CAS number 910463-68-2",
        "why is semaglutide long acting albumin binding",
        "research grade semaglutide purity verification",
        "difference between research semaglutide and Ozempic"
      ],
      "intent": "Informational-commercial. The searcher wants to confirm what the molecule is, how it differs from tirzepatide and retatrutide, and what its regulatory status means for research supply."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for 5/10/20/30 mg presentations - no data supplied",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset",
      "Sterility and endotoxin content - not established for research material; explicitly stated as unverified on the page"
    ]
  },
  semax: {
    "shortDescription": "Semax is a synthetic heptapeptide combining a fragment of ACTH with a C-terminal Pro-Gly-Pro tripeptide. PubChem records it as CID 9811102, formula C37H51N9O10S, molecular weight 813.9, CAS 80714-61-0. It is registered and clinically used in Russia for ischaemic stroke, and is not approved in the United States or the European Union. Supplied as a solid for laboratory research use only.",
    "productDetailsTitle": "An ACTH Fragment With a Protective Tail Attached",
    "productDetailsDescription": "Semax is a synthetic heptapeptide of a particular design. PubChem records it as CID 9811102, formula C37H51N9O10S, molecular weight 813.9, CAS 80714-61-0. The formula carries one sulfur atom, indicating a single sulfur-containing residue.\n\nIts construction is two parts joined, and understanding that explains most of what follows. The N-terminal portion derives from adrenocorticotropic hormone, specifically a short fragment of it. The C-terminal portion is Pro-Gly-Pro, a proline-glycine-proline tripeptide appended to the fragment. That addition is not decoration. Short peptides are cleared rapidly by aminopeptidases and carboxypeptidases, and proline-rich termini resist enzymatic cleavage because the ring structure of proline interferes with the geometry such enzymes require. Capping a labile fragment with Pro-Gly-Pro is a deliberate stabilisation strategy.\n\nThe design also has a consequence that is easy to miss. The appended tripeptide is not inert. Research on Semax's transcriptomic effects in rat cerebral ischaemia (PMID 28255762) studied Pro-Gly-Pro separately and showed it to be pharmacologically active in its own right. So this molecule contains two moieties with their own activity, and any effect attributed to Semax may belong to the ACTH-derived portion, to the Pro-Gly-Pro, to the intact molecule, or to a cleavage product of it. Separating those requires the fragments as comparators, and a study using only the whole molecule cannot apportion an effect among them.\n\nThe single sulfur atom is worth noting analytically. One sulfur-containing residue cannot form an internal disulfide, which requires a pair. If it is a methionine, oxidation to the sulfoxide adds sixteen mass units against 813.9, which a reasonable instrument resolves easily and a chromatographic purity percentage does not report. For a peptide of this size, sixteen units is around two per cent of the total mass.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 5 mg and 10 mg quantities. Those are fill masses rather than statements of peptide content; salt form and counter-ion content are not characterised here, and on a peptide of 813.9 the counter-ion is a proportionally large contribution to any weighed mass. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "A Human Imaging Study, and Transcriptomics in a Stroke Model",
    "researchFocusDescription": "The published work on Semax available here spans a human neuroimaging study and animal mechanistic work, and the two sit at very different levels of evidence.\n\nThe human study, in Doklady Biological Sciences (PMID 32342318), used resting-state functional MRI in 52 healthy participants, comparing Selank and Semax against placebo. It examined functional connectivity between the right amygdala and the right temporal cortex, with the amygdala and dorsolateral prefrontal cortex as regions of interest, and reported both general and compound-specific effects.\n\nThat design deserves credit on two counts and caution on a third. It is a placebo-controlled study in humans with an objective imaging endpoint rather than a questionnaire, and it ran both compounds in the same protocol, which is the correct way to compare them. The caution is about interpretation: a change in resting-state functional connectivity is a measurable neurobiological effect, not a clinical outcome. Demonstrating that a compound alters connectivity between two regions establishes that it does something to the brain. It does not establish that the something is beneficial, or that it corresponds to any cognitive or symptomatic change. Connectivity findings are frequently reported as though they were cognitive results, and they are not.\n\nThe mechanistic work is in rats. A transcriptome analysis in Molecular Genetics and Genomics (PMID 28255762) examined Semax in rat focal cerebral ischaemia and found effects on immune response genes, antigen presentation and interferon signalling. That immune and interferon profile is a more specific and more interesting finding than a generic neuroprotection claim would be, and it points toward an inflammatory rather than a purely neuronal mechanism. The same paper studied Pro-Gly-Pro separately and found it active in its own right, which as noted above complicates attribution for the intact molecule.\n\nA third study, in a Russian physiology journal (PMID 17385423), examined Semax in a rat myocardial infarction model, looking at left ventricular remodelling. That is cardiac rather than neurological, and it is worth noting that a compound designed from an ACTH fragment for central effects was also examined in a cardiac injury model; a peptide with immune-modulatory transcriptional effects would plausibly act in more than one tissue.\n\nThe Russian clinical use for ischaemic stroke is a regulatory fact rather than a reference available here. No controlled stroke trial for this compound appears among the references compiled for this page, so the registration cannot be evaluated from them.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFour properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations, for which no data is provided. Product-specific stability, shelf life and reconstituted stability, for which no study exists. And purity.\n\nTwo further analytical points are worth establishing even though they are not among the recorded gaps. The oxidation state of the single sulfur-containing residue: if it is a methionine, a sulfoxide adds sixteen mass units against 813.9, around two per cent, resolvable by mass spectrometry and invisible to a purity figure. And the integrity of the Pro-Gly-Pro terminus, since cleavage of that tail would yield the ACTH-derived fragment alone, a smaller species with its own activity. Both are detectable by mass but neither is reported by a purity percentage.\n\nSalt form matters proportionally more here than on a large peptide. A counter-ion contributing fifty or a hundred mass units against 813.9 is a substantial fraction of what the balance reads, so a molar calculation built on an assumed salt form can be meaningfully wrong.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present against 813.9 and reverse-phase HPLC with UV detection gives a purity profile.",
    "complianceNoticeTitle": "Registered in Russia, Not Approved in the US or EU",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nThe regulatory position of this compound is unusual and should be stated precisely rather than summarised either way. Semax is registered and clinically used in Russia for ischaemic stroke. It is not approved in the United States or the European Union, for any indication.\n\nBoth halves of that matter. A registration in one jurisdiction is a real regulatory fact: a national authority reviewed and permitted the product. It is not transferable. Regulatory agencies apply different evidentiary standards and review different dossiers, and approval in one country says nothing about what another would conclude, which is why the FDA and EMA each conduct their own review rather than deferring. A compound registered in Russia and not approved in the US or EU has not been found unsafe by those agencies; it has not been reviewed and approved by them, which is a different statement.\n\nThis material is in any case not a registered medicinal product. It has not been manufactured under pharmaceutical quality systems, has not been released against any medicinal specification, has not been tested for sterility or endotoxin, and carries no approved labelling from any jurisdiction. The Russian registration attaches to a registered product, not to research-grade material in a vial.\n\nIschaemic stroke is a medical emergency requiring immediate hospital treatment, and approved treatments for it exist with strict time windows. Nothing on this page should be read as suggesting an alternative.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published research; it is educational content about a compound, not instruction for using a product.\n\nSale is restricted to qualified researchers, laboratories and scientific institutions. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is Semax?",
        "answer": "A synthetic heptapeptide combining a short fragment of adrenocorticotropic hormone with a C-terminal Pro-Gly-Pro tripeptide. PubChem records it as CID 9811102, formula C37H51N9O10S, molecular weight 813.9, CAS 80714-61-0. It is registered in Russia for ischaemic stroke and not approved in the US or EU."
      },
      {
        "question": "Why is Pro-Gly-Pro attached to it?",
        "answer": "To resist enzymatic clearance. Short peptides are rapidly degraded by aminopeptidases and carboxypeptidases, and proline-rich termini resist cleavage because proline's ring structure interferes with the geometry those enzymes require. Capping a labile fragment with Pro-Gly-Pro is a deliberate stabilisation strategy rather than decoration."
      },
      {
        "question": "Is the Pro-Gly-Pro tail pharmacologically inert?",
        "answer": "No, and this complicates attribution. Research on Semax in rat cerebral ischaemia (PMID 28255762) studied Pro-Gly-Pro separately and showed it active in its own right. So an effect attributed to Semax may belong to the ACTH-derived portion, to the Pro-Gly-Pro, to the intact molecule, or to a cleavage product."
      },
      {
        "question": "How would that attribution be resolved?",
        "answer": "By running the fragments as comparators alongside the intact molecule. A study using only the whole peptide cannot apportion an effect among its parts. Where mechanism matters, having the ACTH-derived fragment and Pro-Gly-Pro available as separate arms is what makes the question answerable."
      },
      {
        "question": "What did the human imaging study find?",
        "answer": "Resting-state functional MRI in 52 healthy participants comparing Selank and Semax against placebo found both general and compound-specific effects on functional connectivity between the right amygdala and right temporal cortex, with the amygdala and dorsolateral prefrontal cortex as regions of interest (PMID 32342318)."
      },
      {
        "question": "Does a connectivity change mean a cognitive benefit?",
        "answer": "No, and this is the key caution. A change in resting-state functional connectivity establishes that a compound does something measurable to the brain. It does not establish that the effect is beneficial, or that it corresponds to any cognitive or symptomatic change. Connectivity findings are often reported as though they were cognitive results."
      },
      {
        "question": "What does the transcriptome work show?",
        "answer": "In rat focal cerebral ischaemia, effects on immune response genes, antigen presentation and interferon signalling (PMID 28255762). That immune and interferon profile is more specific than a generic neuroprotection claim and points toward an inflammatory rather than a purely neuronal mechanism."
      },
      {
        "question": "Is Semax approved anywhere?",
        "answer": "It is registered and clinically used in Russia for ischaemic stroke, and it is not approved in the United States or the European Union for any indication. A registration in one jurisdiction is a real regulatory fact but is not transferable, since agencies apply different evidentiary standards and review different dossiers."
      },
      {
        "question": "Does the Russian registration apply to this material?",
        "answer": "No. A registration attaches to a registered medicinal product, not to research-grade material in a vial. This material has not been manufactured under pharmaceutical quality systems, has not been released against any medicinal specification, has not been tested for sterility or endotoxin, and carries no approved labelling from any jurisdiction."
      },
      {
        "question": "What should I check analytically?",
        "answer": "Mass against 813.9, which also resolves two things a purity figure misses: oxidation of the single sulfur-containing residue, adding sixteen units if a methionine sulfoxide forms, and loss of the Pro-Gly-Pro terminus, which would leave the smaller ACTH-derived fragment. Reverse-phase HPLC adds a purity profile."
      }
    ],
    "keywords": {
      "primary": "Semax",
      "secondary": [
        "Semax peptide",
        "ACTH(4-7)-Pro-Gly-Pro",
        "Semax molecular weight",
        "nootropic peptide",
        "Semax CAS",
        "ACTH fragment peptide"
      ],
      "longTail": [
        "what is Semax",
        "Semax molecular formula C37H51N9O10S",
        "is Semax FDA approved",
        "Semax approved in Russia",
        "Semax vs Selank difference",
        "what does Pro-Gly-Pro do in Semax",
        "Semax human study fMRI",
        "Semax mechanism neuroimmune",
        "Semax CAS 80714-61-0",
        "does Semax have hormonal effects"
      ],
      "intent": "Informational. The searcher wants to know what Semax is, whether it is approved, and what evidence exists beyond anecdote."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim"
    ]
  },
  "semax-selank-blend": {
    "shortDescription": "This is a two-component blend pairing Semax and Selank in a single vial. Both components share the same C-terminal Pro-Gly-Pro tripeptide, which is pharmacologically active in its own right, so a blend delivers roughly double the Pro-Gly-Pro of either component alone. Per-component ratio is supplier-specified rather than measured. Both components are registered in Russia individually; the combination is not approved anywhere. Supplied for laboratory research use only.",
    "productDetailsTitle": "The Shared Moiety: Why This Blend Is Not Simply Two Compounds",
    "productDetailsDescription": "This product combines Semax and Selank in one vial. Both are synthetic heptapeptides registered and clinically used in Russia, individually, for different indications: Semax for ischaemic stroke, Selank as an anxiolytic. Neither is approved in the United States or the European Union, and the combination is not approved anywhere.\n\nThere is a feature of this particular blend that makes it more interesting, and more problematic, than a typical two-component mixture. Both components carry the same C-terminal tripeptide, Pro-Gly-Pro. In each compound it serves as a stabilising cap, resisting peptidase cleavage because proline's ring geometry obstructs the enzymes that would otherwise clear a short peptide quickly. But Pro-Gly-Pro is not inert: it has been studied separately and shown to be pharmacologically active in its own right.\n\nThe consequence is specific and not obvious. Combining these two compounds delivers roughly double the Pro-Gly-Pro load of either alone. If part of what either peptide does is attributable to that shared moiety, or to its release on cleavage, then a blend is not simply the sum of two distinct pharmacologies. It is also a higher dose of one shared active fragment. That total Pro-Gly-Pro load is not stated by the supplier and is not measured, and it is recorded as unverified.\n\nThis changes what the blend can be used to show. In an ordinary two-component mixture the attribution problem is that an effect cannot be assigned to component A or component B. Here there is a third possibility that neither single-agent arm would isolate: the effect may belong to the shared tripeptide present at double quantity. Distinguishing all three requires Semax alone, Selank alone, Pro-Gly-Pro alone, and the combination, which is a four-arm design that a fixed blend cannot support.\n\nPer-component ratio within the vial is supplier-specified rather than measured. Salt form, counter-ion content and peptide content against fill mass are unverified, and no product-specific stability study exists, so no shelf life or solution stability is claimed. For a mixture, stability also concerns whether either component affects the other, and nothing here addresses that. The solid is hygroscopic, so a sealed vial should reach room temperature before opening.",
    "researchFocusTitle": "The One Study That Ran Both, and What It Did Not Test",
    "researchFocusDescription": "No study of this combination was identified. What exists is one human study that administered both compounds in the same protocol, separately, which is closer to relevant than most blend pages in this catalogue can offer, and still not evidence about a mixture.\n\nThe study, in Doklady Biological Sciences (PMID 32342318), used resting-state functional MRI in 52 healthy participants, comparing Selank and Semax against placebo. It examined functional connectivity between the right amygdala and the right temporal cortex, with the amygdala and dorsolateral prefrontal cortex as regions of interest, and reported both general and compound-specific effects.\n\nThat phrase, both general and compound-specific effects, is the most useful detail available for this product, and it rewards attention. General effects are those the two compounds share. Compound-specific effects are those that differ between them. A study finding both is reporting that these peptides have overlapping and distinct actions, which is exactly what one would predict for two molecules sharing an active C-terminal tripeptide and differing in their N-terminal portions.\n\nThat offers a plausible reading: the shared Pro-Gly-Pro could account for the general effects, and the differing N-terminal regions, ACTH-derived in one case and tuftsin-derived in the other, for the compound-specific ones. The study was not designed to test that, and it does not establish it. But it does mean the shared-moiety question is not speculative; it is consistent with the one human dataset available.\n\nAnd it sharpens the problem with the blend. If the general effects come from Pro-Gly-Pro, then combining both compounds roughly doubles the input driving them while adding both sets of distinct effects. Whether that is additive, saturating or something else is unknown. A shared active moiety at double quantity is not a situation where assuming simple additivity is safe.\n\nThe second reference compiled for this product is the Semax transcriptome study in rat cerebral ischaemia (PMID 28255762), which is also the source establishing that Pro-Gly-Pro is pharmacologically active in its own right. It concerns one component in an animal model, not the combination.\n\nComponent evidence is documented on the individual Semax and Selank pages in this catalogue and is not restated here, deliberately: repeating it invites the inference that evidence for the parts is evidence for the whole, which on this blend is particularly misleading given the overlapping chemistry.\n\nHeramino has not conducted research on this product or on the combination.",
    "qualityPurityTitle": "Verification Status for This Blend",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSix properties are unverified. The per-component ratio within the vial, which is supplier-specified rather than measured. The total Pro-Gly-Pro load: both components carry the same C-terminal tripeptide, so a blend delivers roughly double the Pro-Gly-Pro of either alone, and this is neither stated by the supplier nor measured. Salt form and counter-ion content. Peptide content against fill mass. Product-specific stability, shelf life and reconstituted stability. And purity.\n\nThe second of those is a specification that would not appear on an ordinary certificate of analysis at all, and it is arguably the most important number for this product. A certificate quantifying each component would still not report the total load of a shared active fragment, because that is a derived quantity nobody routinely calculates. Anyone working quantitatively with this blend would need to compute it from per-component molar amounts, which first requires those amounts to be measured.\n\nA purity figure is also weaker here than for a single compound. For a deliberate mixture the main chromatographic peak is only one intended component, so a percentage quoted without identifying which peak it describes cannot be interpreted. What this material needs is per-component identification and quantification by mass spectrometry and quantitative HPLC against reference standards for both peptides, at masses of 813.9 and 751.9 respectively.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this product beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "Components Registered in Russia; the Combination Nowhere",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nThe regulatory position requires a distinction that is easy to blur. Both components are registered and clinically used in Russia, individually, for different indications: Semax for ischaemic stroke and Selank as an anxiolytic. Neither is approved in the United States or the European Union. And the combination is not approved anywhere, in any jurisdiction.\n\nThat last point stands on its own. Even where both components hold national registrations, those registrations are for each product separately, at specified quantities, for specified indications, with their own labelling. A combination of two medicines is a different product requiring its own authorisation, because the safety and efficacy of a combination do not follow from the safety and efficacy of its parts. No authority has reviewed this pairing.\n\nThe shared-chemistry point belongs here too. Both components carry the same active C-terminal tripeptide, so combining them roughly doubles the load of that moiety relative to either component used alone. Any reasoning from the components' individual registrations to the blend therefore understates what is actually being combined.\n\nThis material is not a registered medicinal product in any case: not manufactured under pharmaceutical quality systems, not released against any medicinal specification, not tested for sterility or endotoxin, and carrying no approved labelling from any jurisdiction.\n\nIschaemic stroke is a medical emergency requiring immediate hospital treatment with strict time windows. Anxiety disorders are diagnosable conditions requiring clinical assessment. Approved treatments exist for both, and nothing here is an alternative to them.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. Sale is restricted to qualified researchers, laboratories and scientific institutions, and researchers remain responsible for compliance, approvals and risk assessment in their jurisdiction.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is in this blend?",
        "answer": "Semax and Selank, two synthetic heptapeptides registered and clinically used in Russia individually for different indications, Semax for ischaemic stroke and Selank as an anxiolytic. Neither is approved in the US or EU, and the combination is not approved anywhere."
      },
      {
        "question": "What makes this blend unusual?",
        "answer": "Both components carry the same C-terminal tripeptide, Pro-Gly-Pro, and that moiety is pharmacologically active in its own right. So the blend is not simply two distinct pharmacologies combined; it also delivers roughly double the Pro-Gly-Pro of either component alone."
      },
      {
        "question": "Is the total Pro-Gly-Pro load stated?",
        "answer": "No. It is neither stated by the supplier nor measured, and it is recorded as unverified. It is also a quantity that would not appear on an ordinary certificate of analysis, since it is derived rather than directly assayed, which arguably makes it the most important missing number for this product."
      },
      {
        "question": "How would I determine it?",
        "answer": "By computing it from per-component molar amounts, which first requires those amounts to be measured. That means per-component identification and quantification by mass spectrometry and quantitative HPLC against reference standards for both peptides, at masses of 813.9 and 751.9 respectively."
      },
      {
        "question": "Why does the shared moiety complicate attribution?",
        "answer": "Because it adds a third possibility that single-agent arms would not isolate. An effect might belong to Semax, to Selank, or to the shared tripeptide present at double quantity. Distinguishing all three needs Semax alone, Selank alone, Pro-Gly-Pro alone and the combination: a four-arm design a fixed blend cannot support."
      },
      {
        "question": "Has the combination been studied?",
        "answer": "No study of this combination was identified. One human study administered both compounds in the same protocol, separately, which is closer to relevant than most blends can offer but is still not evidence about a mixture."
      },
      {
        "question": "What did that study report?",
        "answer": "Resting-state functional MRI in 52 healthy participants comparing Selank and Semax against placebo found both general and compound-specific effects on functional connectivity between the right amygdala and right temporal cortex (PMID 32342318). General effects are those the compounds share; compound-specific ones are those that differ."
      },
      {
        "question": "Does that support the shared-moiety reading?",
        "answer": "It is consistent with it without establishing it. Two molecules sharing an active C-terminal tripeptide and differing at the N-terminus would be predicted to show exactly that pattern: shared effects from the common moiety and distinct effects from the differing portions. The study was not designed to test that attribution."
      },
      {
        "question": "Can I assume the effects simply add?",
        "answer": "No, and here the usual caution is sharper than normal. If the shared effects come from Pro-Gly-Pro, combining both compounds roughly doubles the input driving them while adding both sets of distinct effects. Whether that is additive, saturating or something else is unknown, and a shared active moiety at double quantity is not a safe place to assume additivity."
      },
      {
        "question": "Do the components' Russian registrations cover the blend?",
        "answer": "No. Those registrations are for each product separately, at specified quantities, for specified indications, with their own labelling. A combination of two medicines is a different product requiring its own authorisation, because a combination's safety and efficacy do not follow from those of its parts. No authority has reviewed this pairing."
      }
    ],
    "keywords": {
      "primary": "Semax Selank blend",
      "secondary": [
        "Semax and Selank",
        "Semax Selank stack",
        "nootropic peptide blend",
        "Semax Selank 10mg",
        "Pro-Gly-Pro peptides"
      ],
      "longTail": [
        "what is Semax Selank blend",
        "should Semax and Selank be combined",
        "Semax Selank evidence",
        "Semax vs Selank difference",
        "Pro-Gly-Pro double dose blend",
        "Semax Selank molecular weight",
        "is Semax Selank approved",
        "Semax Selank certificate of analysis",
        "Semax Selank human study",
        "Semax Selank ratio"
      ],
      "intent": "Informational. The searcher wants to know what the blend contains, whether combining is justified, and what evidence exists."
    },
    "unverified": [
      "Per-component ratio within the vial - supplier-specified, not measured",
      "Total Pro-Gly-Pro load - both components carry the same C-terminal tripeptide, so a blend delivers roughly double the PGP of either alone. Not stated by the supplier and not measured.",
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim"
    ]
  },
  sermorelin: {
    "shortDescription": "Sermorelin is GRF (1-29), the first twenty-nine residues of growth hormone releasing hormone. PubChem records it as CID 16132413, formula C149H246N44O42S, molecular weight 3357.9, CAS 86168-78-7. It was previously approved as Geref Diagnostic and Geref Pediatric, whose new drug applications were withdrawn in 2008 and 2006 respectively. It is not currently approved or marketed in the United States. Supplied for laboratory research use only.",
    "productDetailsTitle": "The Parent Peptide of a Whole Product Category",
    "productDetailsDescription": "Sermorelin is GRF (1-29): the first twenty-nine residues of growth hormone releasing hormone, the hypothalamic peptide that instructs the pituitary to release growth hormone. PubChem records it as CID 16132413, formula C149H246N44O42S, molecular weight 3357.9, CAS 86168-78-7. The formula contains one sulfur atom, indicating a single sulfur-containing residue.\n\nIts significance in this catalogue is partly as a reference point. Several other products are modified versions of this sequence, and sermorelin is the unmodified original. That has a specific practical consequence documented on the CJC-1295 without DAC page: because modified GRF (1-29) has no chemical database record, a name search for it falls back to sermorelin's identifiers. Anyone verifying such a product by name is handed this molecule's formula and mass instead. Sermorelin is therefore the compound that other products in this family are most likely to be confused with, or substituted by, and the distinction has to be made analytically.\n\nThe reason modified versions exist is that the native sequence is rapidly degraded. GRF (1-29) retains the biological activity of the full releasing hormone in a shorter peptide, but it is cleared quickly by enzymes, and the modifications introduced in later analogues were intended to resist that. This molecule is the starting point those modifications depart from.\n\nOne analytical point follows from the single sulfur atom. A lone sulfur-containing residue cannot form an internal disulfide, which requires a pair. If it is a methionine, oxidation to the sulfoxide adds sixteen mass units against 3357.9, roughly five parts in ten thousand, which demands real instrument resolution and is not reported by a chromatographic purity percentage at all.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 5 mg and 10 mg quantities. Those are fill masses rather than statements of peptide content; salt form and counter-ion content are not characterised here and both affect molar calculations. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "A Withdrawal Record, and What It Does and Does Not Tell Us",
    "researchFocusDescription": "The most informative material about sermorelin is regulatory rather than experimental, and it is a part of the record that marketing for this compound class consistently omits.\n\nFDA records and Pharmacy Compounding Advisory Committee briefing material document two withdrawals. The new drug application for Geref Diagnostic was withdrawn in 2008, and that for Geref Pediatric in 2006. Both were sermorelin products. They were reviewed, approved, marketed, and then withdrawn. The same material states that no growth hormone secretagogue is approved for treating adult-onset or childhood-onset growth hormone deficiency.\n\nThat pattern deserves careful reading in both directions. A withdrawal is not a finding of harm. New drug applications are withdrawn for commercial reasons, for manufacturing reasons, because a sponsor discontinues a programme, or because of safety or efficacy concerns, and the records available here do not distinguish among those. Asserting that these products were withdrawn because they were unsafe would go beyond the evidence.\n\nBut it is equally wrong to treat sermorelin as a compound whose approval history supports it. A compound that held approvals and no longer does is not in the same position as one that was never reviewed, and it is certainly not in the position of one currently approved. Marketing material in this area sometimes cites the former Geref approvals as evidence of regulatory acceptance. The accurate statement is that approvals existed and were given up, and that the product is not currently approved or marketed in the United States.\n\nThe class rationale is set out in a review in Expert Opinion on Investigational Drugs (PMID 19243281): stimulating endogenous pituitary release preserves pulsatility and feedback regulation that administering recombinant human growth hormone does not. Whether that yields a clinical advantage is the question such analogues were developed to test.\n\nFor comparison there is one standing approval in the family. Tesamorelin, reviewed in Annals of Pharmacotherapy (PMID 22298602), is an approved GRF analogue. The contrast is instructive: a modified analogue in this family holds a current approval for a defined indication, while the unmodified parent peptide's approvals were withdrawn. That says something about the value of the modifications, and nothing that transfers to unapproved analogues.\n\nNo human trial result for sermorelin appears among the references compiled for this page. Heramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFour properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations, for which no data is provided. Product-specific stability, shelf life and reconstituted stability, for which no study exists. And purity.\n\nTwo additional checks are worth specifying for this compound even though they are not among the recorded gaps. The oxidation state of the single sulfur-containing residue, since a sulfoxide would add sixteen mass units against 3357.9 and go unreported by a purity figure. And identity against the related modified analogues, because this molecule is the one those products are most readily confused with. A certificate showing sermorelin's mass of 3357.9 confirms sermorelin; the same figure on a product sold as a modified analogue would indicate the wrong compound.\n\nThat second point runs in both directions and is a genuine advantage of this product over its modified relatives: sermorelin has a definite, publicly recorded identity with a formula, a mass and a CAS number, so a mass measurement has something unambiguous to confirm against. Several products in the same family do not.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present and reverse-phase HPLC with UV detection gives a purity profile.",
    "complianceNoticeTitle": "Previously Approved, Now Withdrawn",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nThe regulatory position of this compound is specific and should not be rounded in either direction. Sermorelin was previously approved. The new drug applications for Geref Diagnostic and Geref Pediatric were withdrawn in 2008 and 2006 respectively. It is not currently approved or marketed in the United States.\n\nA past approval is not a current one. There is no current approved labelling, no current established dosing, no current contraindication or interaction information and no post-marketing surveillance, because there is no marketed product to attach them to. Citing the former Geref approvals as evidence of regulatory acceptance misstates the position: approvals existed and were given up.\n\nMore broadly, no growth hormone secretagogue is approved for treating adult-onset or childhood-onset growth hormone deficiency. Growth hormone deficiency is a diagnosable endocrine condition requiring specialist assessment, and approved treatments for it exist that are not secretagogues. Nothing on this page should be read as suggesting this material is an alternative to them, and the diagnostic use that one of the withdrawn products was approved for was a hospital procedure with endocrine measurement and clinical interpretation.\n\nThis material is not a medicinal product in any case: not manufactured under pharmaceutical quality systems, not released against any medicinal specification, not tested for sterility or endotoxin, and carrying no approved labelling.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published literature and regulatory records; it is educational content about a compound, not instruction for using a product.\n\nSale is restricted to qualified researchers, laboratories and scientific institutions. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment, and standard practice for handling solid peptide powders applies.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is sermorelin?",
        "answer": "GRF (1-29), the first twenty-nine residues of growth hormone releasing hormone, the hypothalamic peptide that instructs the pituitary to release growth hormone. PubChem records it as CID 16132413, formula C149H246N44O42S, molecular weight 3357.9, CAS 86168-78-7."
      },
      {
        "question": "Was sermorelin ever approved?",
        "answer": "Yes, and that is now historical. The new drug applications for Geref Diagnostic and Geref Pediatric were withdrawn in 2008 and 2006 respectively. Both were sermorelin products: reviewed, approved, marketed and then withdrawn. It is not currently approved or marketed in the United States."
      },
      {
        "question": "Does the withdrawal mean it was unsafe?",
        "answer": "That cannot be concluded from the available records. New drug applications are withdrawn for commercial reasons, manufacturing reasons, programme discontinuation, or safety or efficacy concerns, and the records here do not distinguish among them. Asserting it was withdrawn for safety would go beyond the evidence."
      },
      {
        "question": "So does its approval history support the compound?",
        "answer": "Not in the way it is sometimes used. A compound that held approvals and gave them up is not in the same position as one never reviewed, and certainly not as one currently approved. Marketing that cites the former Geref approvals as regulatory acceptance misstates it: the accurate statement is that approvals existed and were given up."
      },
      {
        "question": "Why is sermorelin a reference point for other products?",
        "answer": "Because several products in this family are modified versions of this sequence and it is the unmodified original. Notably, modified GRF (1-29) has no chemical database record, so a name search for it falls back to sermorelin's identifiers. Anyone verifying such a product by name is handed this molecule's formula and mass instead."
      },
      {
        "question": "How do I tell sermorelin from a modified analogue?",
        "answer": "By mass. Sermorelin has a definite publicly recorded mass of 3357.9, so a measurement has something unambiguous to confirm against. A certificate showing that figure confirms sermorelin; the same figure on a product sold as a modified analogue would indicate the wrong compound is present."
      },
      {
        "question": "Why do modified versions of this peptide exist?",
        "answer": "Because the native sequence is rapidly degraded. GRF (1-29) retains the activity of the full releasing hormone in a shorter peptide but is cleared quickly by enzymes, and the modifications in later analogues were introduced to resist that. This molecule is the starting point those modifications depart from."
      },
      {
        "question": "Is any secretagogue approved for growth hormone deficiency?",
        "answer": "No. FDA Pharmacy Compounding Advisory Committee material states that no growth hormone secretagogue is approved for treating adult-onset or childhood-onset growth hormone deficiency. That condition is diagnosable and requires specialist assessment, and approved treatments for it exist that are not secretagogues."
      },
      {
        "question": "Is tesamorelin relevant here?",
        "answer": "As an instructive contrast. Tesamorelin is an approved GRF analogue (PMID 22298602) holding a current approval for a defined indication, while the unmodified parent peptide's approvals were withdrawn. That says something about the value of the modifications and nothing that transfers to unapproved analogues."
      },
      {
        "question": "What does the single sulfur atom mean analytically?",
        "answer": "That there is one sulfur-containing residue, which cannot form an internal disulfide since that needs a pair. If it is a methionine, oxidation to the sulfoxide adds sixteen mass units against 3357.9, about five parts in ten thousand, which demands real resolution and is not reported by a purity percentage at all."
      }
    ],
    "keywords": {
      "primary": "sermorelin",
      "secondary": [
        "GRF 1-29",
        "sermorelin peptide",
        "GHRH analogue",
        "sermorelin molecular weight",
        "growth hormone releasing hormone analogue",
        "Geref"
      ],
      "longTail": [
        "what is sermorelin",
        "is sermorelin FDA approved",
        "why was Geref withdrawn",
        "sermorelin vs CJC-1295 no DAC",
        "sermorelin vs ipamorelin",
        "sermorelin molecular formula C149H246N44O42S",
        "sermorelin CAS 86168-78-7",
        "what is GRF 1-29",
        "sermorelin stimulation test validated",
        "sermorelin vs tesamorelin"
      ],
      "intent": "Informational. The searcher wants to know what sermorelin is, whether it is approved, and how it relates to CJC-1295 and the secretagogues."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim"
    ]
  },
  "snap-8": {
    "shortDescription": "SNAP-8 is acetyl octapeptide-3, a cosmetic ingredient rather than a drug. PubChem records it, matched on the name SNAP-8, as CID 71587832, formula C42H72N16O15S, molecular weight 1073.2; no CAS number was obtained. A search of the PubMed-indexed literature produces no peer-reviewed clinical trial of SNAP-8. It is not approved as a drug in any jurisdiction. Supplied for laboratory research use only.",
    "productDetailsTitle": "A Cosmetic Peptide With an Incomplete Identity Record",
    "productDetailsDescription": "SNAP-8 is acetyl octapeptide-3, an eight-residue peptide used as a cosmetic ingredient. PubChem records it, matched on the name SNAP-8, as CID 71587832, formula C42H72N16O15S, molecular weight 1073.2. Verification did not yield a CAS registry number, so this page asserts none.\n\nThat missing CAS number is worth flagging rather than glossing. A CAS number is the standard unambiguous handle for a substance in commerce and regulation, and its absence from the verification record means one common route to confirming identity is unavailable. The CID and formula remain, so identity is not unestablished, but it is less completely documented than for most products in this catalogue.\n\nThe formula contains one sulfur atom. That indicates a single sulfur-containing residue, and both its identity and its oxidation state are unestablished for this product. A lone sulfur-containing residue cannot form an internal disulfide, since that needs a pair, so the relevant possibilities are a free thiol liable to oxidise or to form an intermolecular bridge, or a thioether which is comparatively inert but can oxidise to a sulfoxide. Those behave differently on storage, and the sulfur status is recorded as unverified.\n\nThe compound's claimed mechanism, as described in the FDA study discussed below, is interference with neuromuscular signalling. It is positioned as a topical alternative to botulinum neurotoxin, and the name SNAP relates to the SNAP-25 protein of the neurotransmitter release machinery. Two observations follow. The mechanism, if operative, would require the peptide to reach neuromuscular junctions beneath the skin. And an eight-residue peptide is a large, polar molecule by the standards of what crosses the stratum corneum. The penetration question is therefore not a technicality but the whole question, and the research section addresses what is known about it.\n\nThe material is supplied as a solid in a sealed glass vial in a nominal 10 mg quantity. That is a fill mass rather than a statement of peptide content; salt form and counter-ion content are not characterised here. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "An FDA Penetration Study on a Shorter Analogue, and a Search-Interest Paper",
    "researchFocusDescription": "Searching the PubMed-indexed literature produces no peer-reviewed clinical trial of SNAP-8. That is the starting point, and the two papers available are both about something adjacent.\n\nThe substantive one is a skin penetration study conducted by the US Food and Drug Administration, at the CFSAN Office of Applied Research and Safety Assessment, Division of Toxicology, published in Cutaneous and Ocular Toxicology (PMID 24754410). It examined in vitro penetration of acetyl hexapeptide-8, sequence Ac-EEMQRR-amide, from a 10 per cent oil-in-water cosmetic emulsion at 2 mg per square centimetre over 24 hours, in hairless guinea pig and human cadaver skin in diffusion cells, quantified by hydrophilic interaction LC-MS/MS with stable isotopically labelled internal standards.\n\nThe results, as a percentage of applied dose: the majority washed from the surface. Most of the remainder was retained in the stratum corneum, 0.54 per cent in guinea pig and 0.22 per cent in human skin, decreasing with each tape-stripped layer. Epidermal content totalled 0.01 per cent in each species. Neither species yielded any detectable peptide in the dermis or in the buffer below the skin. No hexapeptide metabolite was detected anywhere. The paper notes that the claimed anti-wrinkle mechanism is interference with neuromuscular signalling.\n\nThat is a well-designed study from a regulator's own laboratory with isotopically labelled internal standards, and its finding is unambiguous: effectively none of the peptide reached the dermis. The reason it matters here is the mechanism. If the proposed action requires reaching neuromuscular junctions, and the peptide does not reach beyond the epidermis at 0.01 per cent, then the mechanism as stated is difficult to sustain.\n\nThe caveat is that the study examined acetyl hexapeptide-8, not SNAP-8. Those are related but different: a hexapeptide and an octapeptide. Whether SNAP-8 penetrates to the dermis has not been directly studied, and it is recorded as unverified. But the direction of the inference is worth being explicit about: SNAP-8 is the longer peptide, and a longer, larger peptide would not be expected to penetrate better than a shorter one. The available evidence therefore does not favour penetration for this compound.\n\nThe second paper is not an efficacy study at all. A longitudinal analysis in JMIR Dermatology (PMID 38376906) tracked US Google search volume for acetyl hexapeptide-8, marketed as Argireline, from 2013 to 2023. Searches for Argireline climbed sharply through 2022, as did those for Botox in a Bottle, though neither term caught up with Botox itself. It describes the agent as a topical, short-acting synthetic peptide marketed as a more accessible alternative to botulinum neurotoxin. This is a search-interest study. It measures what people looked up, not whether anything works, and it is included here so that it is not mistaken for evidence of effect.\n\nHeramino has not conducted research on this compound, and neither study used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nEight properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. The CAS registry number, none having been obtained during verification. Any clinical efficacy trial of SNAP-8 specifically, none having been identified in the PubMed-indexed literature. Whether SNAP-8 penetrates to the dermis, which has not been directly studied, the FDA penetration data concerning the related, shorter acetyl hexapeptide-8, and a longer peptide not being expected to penetrate better. And disulfide or thiol status, the formula containing one sulfur atom indicating a single sulfur-containing residue of unestablished identity and oxidation state.\n\nThree of those are not lot-level gaps but gaps in what is known about the compound: the missing CAS number, the absent efficacy literature, and the unstudied penetration question. They constrain what any experiment can conclude regardless of how well a particular vial is characterised.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present against the catalogued mass of 1073.2 and would resolve a sulfoxide at plus sixteen units; reverse-phase HPLC with UV detection gives a purity profile.",
    "complianceNoticeTitle": "A Cosmetic Ingredient, Supplied as a Research Chemical",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nSNAP-8, acetyl octapeptide-3, is a cosmetic ingredient rather than a drug, and it is not approved as a drug in any jurisdiction. In many jurisdictions it may lawfully appear in finished cosmetic products placed on the market by a manufacturer who has assumed the applicable safety and labelling obligations. That regulatory position attaches to those finished products, not to this material, which is a research chemical: not formulated, not assessed for topical safety, and not offered for application to a person.\n\nThe distinction between a cosmetic and a drug claim is substantive rather than semantic. A cosmetic affects appearance; a product claiming to alter a physiological function, such as interfering with neuromuscular signalling, is making a claim of a different character. Nothing on this page asserts that this material produces any effect on appearance or on physiology.\n\nThe indexed literature holds no peer-reviewed clinical trial of SNAP-8. The one penetration study available concerns a shorter related peptide and found none of it reaching the dermis, and the only other paper measures internet search volume rather than any biological outcome.\n\nNo dosing, administration or use guidance is provided for human or veterinary purposes. The concentrations and application rates in the research description above are parameters from an in vitro study on a different compound, not instructions.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is SNAP-8?",
        "answer": "Acetyl octapeptide-3, an eight-residue peptide used as a cosmetic ingredient rather than a drug. PubChem records it as CID 71587832, formula C42H72N16O15S, molecular weight 1073.2. Verification did not yield a CAS registry number, so this page asserts none."
      },
      {
        "question": "Why does the missing CAS number matter?",
        "answer": "Because a CAS number is the standard unambiguous handle for a substance in commerce and regulation, and its absence removes one common route to confirming identity. The CID and formula remain, so identity is not unestablished, but it is less completely documented than for most products in this catalogue."
      },
      {
        "question": "Is there a clinical trial of SNAP-8?",
        "answer": "None was identified in the PubMed-indexed literature, and that absence is recorded among the unverified properties. The two available papers concern a shorter related peptide and internet search volume respectively, so neither is evidence of an effect for this compound."
      },
      {
        "question": "What did the FDA penetration study find?",
        "answer": "That effectively none of the peptide reached the dermis. Examining acetyl hexapeptide-8 from a 10 per cent emulsion over 24 hours in guinea pig and human cadaver skin (PMID 24754410), most washed from the surface, most of the remainder stayed in the stratum corneum, total epidermal content was 0.01 per cent, and none was detected in the dermis or the buffer beneath."
      },
      {
        "question": "Does that study apply to SNAP-8?",
        "answer": "Not directly, and this is stated as unverified: the study examined acetyl hexapeptide-8, a hexapeptide, while SNAP-8 is an octapeptide. But the direction of inference is clear. SNAP-8 is the longer, larger peptide, and a longer peptide would not be expected to penetrate better, so the available evidence does not favour penetration."
      },
      {
        "question": "Why does penetration matter for the proposed mechanism?",
        "answer": "Because the claimed anti-wrinkle mechanism is interference with neuromuscular signalling, which would require reaching neuromuscular junctions beneath the skin. If a related peptide does not get past the epidermis at more than 0.01 per cent of applied dose, the mechanism as stated is difficult to sustain."
      },
      {
        "question": "What does the search-volume paper show?",
        "answer": "Only what people looked up. A longitudinal analysis in JMIR Dermatology (PMID 38376906) tracked US Google searches for Argireline from 2013 to 2023, finding that Argireline and Botox in a Bottle both rose substantially in 2022 while remaining less searched than Botox. It is a search-interest study, not an efficacy study."
      },
      {
        "question": "What does the single sulfur atom indicate?",
        "answer": "One sulfur-containing residue, whose identity and oxidation state are unestablished for this product. A lone such residue cannot form an internal disulfide, which needs a pair, so the possibilities are a free thiol liable to oxidise or bridge intermolecularly, or a comparatively inert thioether that can oxidise to a sulfoxide. These behave differently on storage."
      },
      {
        "question": "If it is a cosmetic ingredient, why is this research use only?",
        "answer": "Because the cosmetic regulatory position attaches to finished products placed on the market by a manufacturer who has assumed the applicable safety and labelling obligations. This material is a research chemical: not formulated, not assessed for topical safety, and not offered for application to a person."
      },
      {
        "question": "How would I confirm identity in the laboratory?",
        "answer": "Mass spectrometry against the catalogued mass of 1073.2, which would also resolve a sulfoxide at plus sixteen mass units, and reverse-phase HPLC with UV detection for a purity profile. Neither has been applied to this lot by Heramino, and with no CAS number available the mass and formula are the primary identity handles."
      }
    ],
    "keywords": {
      "primary": "SNAP-8",
      "secondary": [
        "acetyl octapeptide-3",
        "SNAP8 peptide",
        "SNAP-8 molecular weight",
        "Argireline vs SNAP-8",
        "topical botox alternative peptide",
        "SNAP-25 peptide"
      ],
      "longTail": [
        "what is SNAP-8",
        "does SNAP-8 actually work",
        "acetyl octapeptide-3 vs acetyl hexapeptide-8",
        "SNAP-8 molecular formula C42H72N16O15S",
        "does Argireline penetrate skin FDA study",
        "is SNAP-8 a botox alternative",
        "SNAP-8 SNARE complex mechanism",
        "acetyl hexapeptide-8 skin penetration dermis",
        "SNAP-8 clinical trials",
        "SNAP-8 certificate of analysis"
      ],
      "intent": "Informational with scepticism. The searcher wants to know what SNAP-8 is and whether topical \"Botox alternative\" peptides actually work."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "CAS registry number - none obtained during verification",
      "Any clinical efficacy trial of SNAP-8 specifically - none identified in the PubMed-indexed literature",
      "Whether SNAP-8 penetrates to the dermis - not directly studied; the FDA penetration data concerns the related, SHORTER acetyl hexapeptide-8, and a longer peptide would not be expected to penetrate better",
      "Disulfide or thiol status - the formula contains one sulfur atom, indicating one sulfur-containing residue of unestablished identity and oxidation state"
    ]
  },
  "ss-31": {
    "shortDescription": "SS-31 is elamipretide, a small synthetic peptide that binds cardiolipin, the signature phospholipid of the inner mitochondrial membrane. PubChem records it as CID 11764719, formula C32H49N9O5, molecular weight 639.8, CAS 736992-21-5. It has been studied in clinical trials but is not an approved medicine. Supplied as a solid for laboratory research use only.",
    "productDetailsTitle": "A Peptide With a Lipid Target Rather Than a Receptor",
    "productDetailsDescription": "SS-31, also known as elamipretide, is a small synthetic peptide. PubChem records it as CID 11764719, formula C32H49N9O5, molecular weight 639.8, CAS 736992-21-5. At under 640 daltons it is among the smallest peptides in this catalogue, and the formula contains no sulfur, so there is no disulfide bridge and no oxidation-sensitive sulfur-containing residue.\n\nWhat distinguishes this compound mechanistically is that its target is a lipid, not a protein. Most peptides in this catalogue act at receptors. SS-31 binds cardiolipin, the distinctive phospholipid of the inner mitochondrial membrane, and it does so with high affinity. Cardiolipin is largely confined to that membrane and is essential to the structure of its folded cristae and to the function of the respiratory chain complexes embedded in it. A molecule that targets cardiolipin is therefore targeting a location as much as a molecule: it concentrates where cardiolipin is, which is inside mitochondria.\n\nThat design explains the compound's description as mitochondria-targeted. The peptide is cationic, and the mitochondrial inner membrane carries a substantial negative electrochemical potential, so a positively charged molecule accumulates there. Combining charge-driven accumulation with high-affinity binding to a lipid unique to that compartment gives a reasonably specific delivery mechanism that does not require a receptor at all.\n\nFor laboratory work two practical points follow. First, because the mechanism depends on membrane potential, any experimental condition that depolarises mitochondria may alter the peptide's distribution, which is a confound in models of mitochondrial dysfunction, the very setting the compound is studied in. Second, a cationic peptide of 639.8 daltons will have its molar content substantially affected by its counter-ion: a counter-ion contributing fifty or a hundred mass units is a large fraction of what the balance reads. Salt form and counter-ion content are unverified here.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 10 mg and 50 mg quantities. Those are fill masses rather than statements of peptide content. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "Cristae Protection, a Peroxidase Inhibited, and an Interaction Map",
    "researchFocusDescription": "The mechanistic work on this compound is specific and unusually well targeted, which makes it a more satisfying evidence base than most entries here, though it stops short of clinical outcomes.\n\nThe principal study, in the Journal of the American Society of Nephrology (PMID 23813215), reports several linked findings in a rat renal ischaemia model. SS-31 binds cardiolipin with high affinity. It protects cristae membranes, the folded inner-membrane structures where oxidative phosphorylation occurs. And it inhibits the peroxidase activity of cytochrome c by protecting the heme iron.\n\nThat last finding deserves unpacking because it is the mechanistically most interesting part. Cytochrome c normally carries electrons in the respiratory chain. When it associates with cardiolipin in certain conditions it can instead act as a peroxidase, oxidising cardiolipin itself. That is a self-amplifying problem: oxidised cardiolipin destabilises the membrane, which releases more cytochrome c, which oxidises more cardiolipin. Interrupting that loop by shielding the heme iron addresses a specific failure mode rather than acting as a generic antioxidant, and the distinction matters. A generic antioxidant scavenges reactive species wherever they are; this is a targeted intervention in one identified reaction.\n\nThe second study provides an unbiased check on the mechanism. Work in PNAS (PMID 32554501) mapped the mitochondrial protein interaction landscape of SS-31 using chemical cross-linking mass spectrometry, and found that the interactors are known cardiolipin binders involved in oxidative phosphorylation and 2-oxoglutarate metabolism.\n\nThat is a strong form of confirmation and worth recognising as such. Cross-linking mass spectrometry asks what a molecule is physically near, without presupposing an answer. Finding that the proteins it contacts are predominantly cardiolipin-binding proteins of the respiratory machinery is independent corroboration of the cardiolipin mechanism, arrived at by a method that could easily have returned something else. Convergence between a targeted binding study and an unbiased interaction map is the kind of agreement that makes a mechanism credible.\n\nWhat is absent is clinical outcome data. Elamipretide has been studied in clinical trials, but no trial result appears among the references compiled for this page, and it is not an approved medicine. So the position is a well-supported mechanism and an unestablished clinical effect, which is a common and frequently conflated pair. A clear mechanism makes a compound worth studying; it does not predict whether intervening produces benefit in a disease.\n\nHeramino has not conducted research on this compound, and neither study used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFour properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations, for which no data is provided. Product-specific stability, shelf life and reconstituted stability, for which no study exists. And purity.\n\nSalt form is the most consequential of those for this compound, for two reasons that reinforce each other. The peptide is small, 639.8 daltons, so a counter-ion is a proportionally large share of any weighed mass. And it is cationic, which is central to its mechanism, so it will necessarily be supplied as a salt rather than a neutral species. A molar calculation built on an assumed counter-ion can therefore be wrong by a substantial margin, and on a compound whose accumulation depends on charge that error is not merely arithmetic.\n\nThe absence of sulfur simplifies the rest. There is no disulfide to reduce, no free thiol to oxidise and no methionine sulfoxide to go undetected, which removes the class of problem that a routine purity figure most often misses. The mass of 639.8 is unambiguous and readily confirmed.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry confirms the species present and reverse-phase HPLC with UV detection gives a purity profile; ion chromatography or elemental analysis would establish the counter-ion.",
    "complianceNoticeTitle": "Research Use Only: Terms of Supply",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nElamipretide is not an approved medicine in any jurisdiction, for any indication. It has been studied in clinical trials, which means it has been administered to people under regulatory oversight with clinical monitoring; that is not an approval and does not indicate that safety and effectiveness were established. There is no approved labelling, no established dosing and no post-marketing surveillance.\n\nNo clinical trial result for this compound appears among the references compiled for this page. The available evidence is mechanistic: a well-supported account of how the molecule interacts with cardiolipin and the respiratory machinery, in cells and in a rat model. A clear mechanism is a reason to study a compound further, not evidence that intervening produces clinical benefit, and the two are frequently conflated.\n\nMitochondrial diseases and the conditions for which compounds in this area are investigated require specialist clinical assessment. Nothing on this page should be read as suggesting this material is a treatment for any of them.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published research; it is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is SS-31?",
        "answer": "It is elamipretide, a small synthetic peptide that binds cardiolipin, the signature phospholipid of the inner mitochondrial membrane. PubChem records it as CID 11764719, formula C32H49N9O5, molecular weight 639.8, CAS 736992-21-5. It has been studied in clinical trials but is not an approved medicine."
      },
      {
        "question": "What is unusual about its target?",
        "answer": "Its target is a lipid rather than a protein. Most peptides act at receptors; this one binds cardiolipin with high affinity. Since cardiolipin is largely confined to the inner mitochondrial membrane, targeting it means targeting a location as much as a molecule: the peptide concentrates where cardiolipin is."
      },
      {
        "question": "How does it reach mitochondria?",
        "answer": "Through charge and affinity together. The peptide is cationic and the mitochondrial inner membrane carries a substantial negative electrochemical potential, so a positively charged molecule accumulates there. Combined with high-affinity binding to a lipid unique to that compartment, that gives reasonably specific delivery without needing a receptor."
      },
      {
        "question": "Does membrane potential affect experiments?",
        "answer": "Yes, and it is a genuine confound worth planning for. Because accumulation depends on membrane potential, any condition that depolarises mitochondria may alter the peptide's distribution. That is awkward precisely because models of mitochondrial dysfunction are the setting the compound is studied in."
      },
      {
        "question": "What does it do to cytochrome c?",
        "answer": "It inhibits its peroxidase activity by protecting the heme iron (PMID 23813215). Cytochrome c normally carries electrons, but when associated with cardiolipin in certain conditions it can act as a peroxidase and oxidise cardiolipin itself. Shielding the heme iron interrupts that reaction."
      },
      {
        "question": "Why is interrupting that reaction significant?",
        "answer": "Because it is a self-amplifying loop: oxidised cardiolipin destabilises the membrane, which releases more cytochrome c, which oxidises more cardiolipin. Interrupting it addresses a specific identified failure mode rather than acting as a generic antioxidant, and that distinction is the difference between a targeted intervention and broad scavenging."
      },
      {
        "question": "What did the interaction mapping study show?",
        "answer": "That the proteins SS-31 physically contacts in mitochondria are predominantly known cardiolipin binders involved in oxidative phosphorylation and 2-oxoglutarate metabolism (PMID 32554501), determined by chemical cross-linking mass spectrometry."
      },
      {
        "question": "Why is that strong confirmation?",
        "answer": "Because cross-linking mass spectrometry asks what a molecule is physically near without presupposing an answer, and it could easily have returned something unrelated. Convergence between a targeted binding study and an unbiased interaction map is the kind of agreement that makes a mechanism credible rather than merely asserted."
      },
      {
        "question": "Is there clinical outcome evidence?",
        "answer": "No trial result appears among the references compiled for this page, and the compound is not approved. So the position is a well-supported mechanism and an unestablished clinical effect. A clear mechanism makes a compound worth studying; it does not predict whether intervening produces benefit in a disease."
      },
      {
        "question": "Why does salt form matter particularly here?",
        "answer": "For two reinforcing reasons. The peptide is small at 639.8 daltons, so a counter-ion is a proportionally large share of any weighed mass. And it is cationic, which is central to its mechanism, so it must be supplied as a salt. An assumed counter-ion can therefore put a molar calculation out by a substantial margin."
      }
    ],
    "keywords": {
      "primary": "SS-31",
      "secondary": [
        "elamipretide",
        "MTP-131",
        "mitochondria targeted peptide",
        "cardiolipin binding peptide",
        "SS-31 molecular weight"
      ],
      "longTail": [
        "what is SS-31 elamipretide",
        "SS-31 cardiolipin mechanism",
        "is elamipretide approved",
        "SS-31 molecular formula C32H49N9O5",
        "SS-31 CAS 736992-21-5",
        "is SS-31 an antioxidant",
        "SS-31 cristae protection ischaemia",
        "SS-31 mitochondrial interactome",
        "SS-31 vs MOTS-c",
        "SS-31 salt form molar calculation"
      ],
      "intent": "Informational. The searcher wants to understand the cardiolipin mechanism and the difference between trials and approval."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim"
    ]
  },
  "tb-500": {
    "shortDescription": "TB-500 is a name used for two materially different substances: the acetylated heptapeptide Ac-LKKTETQ, around 889 Da, and full-length thymosin beta-4, which PubChem records as CID 45382195, formula C212H350N56O78S, molecular weight approximately 4963. Which entity is supplied is not verified here and is the primary blocking issue for this product. Supplied as a solid for laboratory research use only. TB-500 and thymosin beta-4 are prohibited in sport under WADA Prohibited List section S2.",
    "productDetailsTitle": "One Name, Two Substances, and a 5.6-Fold Difference",
    "productDetailsDescription": "The central fact about TB-500 is that the name does not identify a single substance, and the two candidates are not close variants of each other.\n\nFull-length thymosin beta-4 is a protein of 43 residues. PubChem records it, matched on the name thymosin beta-4, as CID 45382195, formula C212H350N56O78S, molecular weight approximately 4963. The material commonly sold as TB-500 is usually described instead as Ac-LKKTETQ, an acetylated heptapeptide of around 889 Da corresponding to a short actin-binding region of the parent protein.\n\nThose two differ by a factor of about 5.6 in molecular weight. The consequence is that a fixed mass in a vial contains roughly 5.6 times more molar material if it is the fragment than if it is the full protein. No experiment with a concentration-dependent endpoint can be designed, interpreted or replicated without knowing which one is present, and no comparison with a published study is meaningful either, since the literature uses both. Which molecular entity is supplied is not verified for this product, and it is recorded as the primary blocking issue rather than as one caveat among several.\n\nA second, subtler question follows if the fragment is the one supplied. The N-terminus of Ac-LKKTETQ carries an acetyl group; remove it and what remains is a separate compound rather than a variant of the same one. Acetylation status is therefore also unverified. The mass difference there is about 42 units against roughly 889, which is readily resolvable by mass spectrometry but entirely invisible to a certificate that reports only a purity percentage.\n\nThe practical upshot is that identity confirmation on this product is not a formality. A mass measurement distinguishes all three possibilities at once: around 4963 for the full protein, around 889 for the acetylated fragment, around 847 for the unacetylated one.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 5 mg and 10 mg quantities. Whether those figures refer to the full protein or the fragment is itself unverified, which is why the molar content of the same label can differ by that 5.6-fold factor. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "Actin Sequestration, a Biomarker Study and a Transgenic Model",
    "researchFocusDescription": "The published work compiled for this product is about thymosin beta-4, the parent protein, and reading it carefully shows that none of it is an administration study of the material sold under this name.\n\nThe mechanistic description is reasonably well established. A 2024 review in the International Journal of Molecular Sciences (PMID 38256161) describes thymosin beta-4 as a significant G-actin sequestering peptide, regulating microfilament assembly, mitochondrial transfer within thymic epithelial cells, and how double-negative and CD4 single-positive thymocytes form and mature, tying all of it to the peptide's effect on F-actin aggregation. Actin sequestration is the core biochemical activity, and it is a property of the protein's actin-binding region, which is why a fragment of that region became of interest.\n\nThe clinical-adjacent evidence needs more care. A study in International Immunopharmacology (PMID 34607232) followed 191 sepsis patients, measuring thymosin beta-4 within six hours of ICU admission. Lower endogenous tertiles correlated with acute kidney injury, odds ratio 2.102 per stage lower with a confidence interval of 1.448 to 3.050; with continuous renal replacement therapy, 2.346, interval 1.287 to 4.276; with 7-day mortality, 1.755, interval 1.050 to 2.935; and with 28-day mortality, 1.821, interval 1.209 to 2.743, with areas under the curve from 0.682 to 0.717. This is an observational cohort measuring a naturally occurring concentration. It is a biomarker association and not an administration study. Finding that people with less of an endogenous protein do worse does not establish that giving more of it helps.\n\nThe third study is similarly specific. Work in Infection and Immunity (PMID 33468581) found that thymosin beta-4 overexpressing transgenic mice resisted Legionella pneumophila pulmonary and systemic infection, with lower bacterial loads, reduced IL-1 beta and TNF-alpha, and protection from sepsis lethality. That is a genetic overexpression model. The animals made more of the protein throughout development; no exogenous peptide was administered. Genetic overexpression and administration of a short fragment to an adult organism are different interventions, and a result from the first does not transfer to the second.\n\nTaken together: actin sequestration by the parent protein is characterised, lower endogenous concentrations associate with worse outcomes in sepsis, and transgenic overexpression was protective in one mouse infection model. No study here administered either the fragment or the protein as a therapeutic.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status, and Why Identity Comes First Here",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSeven properties are unverified. Which molecular entity is supplied, full-length thymosin beta-4 at approximately 4963 Da or the Ac-LKKTETQ fragment at approximately 889 Da, which is the primary blocking issue. Whether the 5 mg and 10 mg figures refer to the protein or the fragment, the molar content differing by roughly 5.6-fold between the two readings. N-terminal acetylation status if the fragment is supplied, the unacetylated heptapeptide being a different compound. Salt form and counter-ion content. Peptide content against fill mass. Product-specific stability, shelf life and reconstituted stability. And purity.\n\nA purity figure is close to uninformative on this product while the identity question is open, because a purity percentage describes how much of the sample is the main peak without establishing what the main peak is. Mass spectrometry answers the question that matters, separating approximately 4963, approximately 889 and approximately 847 unambiguously. Heramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "Research Use Only, and Prohibition in Sport",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nTB-500 is not approved as a medicine in any jurisdiction, for any indication. There is no approved labelling, no established dosing and no post-marketing surveillance.\n\nThis compound carries a specific additional restriction. Both TB-500 and thymosin beta-4 are prohibited in sport under section S2 of the WADA Prohibited List, as set out in the USADA athlete advisory. Athletes subject to anti-doping rules should understand that an S2 prohibition applies at all times, in and out of competition, and that the restriction covers both names and therefore both of the substances discussed on this page. Possession and use can carry sanctions under the applicable anti-doping code independently of any other legal position.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The scientific information here describes published research on thymosin beta-4; it is educational content about a compound, not instruction for using a product.\n\nDescribing a substance as research use only states the supplier's intended use and terms of sale. It is not a legal classification and does not relieve a purchaser of any obligation under applicable law. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment. Sale is restricted to qualified researchers, laboratories and scientific institutions, and standard practice for handling solid peptide powders applies: protective equipment, dust control when weighing, and disposal through an approved waste stream.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is TB-500?",
        "answer": "The name is used for two different substances, which is the main issue with this product. One is full-length thymosin beta-4, a 43-residue protein that PubChem records as CID 45382195, formula C212H350N56O78S, molecular weight approximately 4963. The other is the acetylated heptapeptide Ac-LKKTETQ, around 889 Da, corresponding to a short actin-binding region of that protein."
      },
      {
        "question": "Why does the distinction matter so much?",
        "answer": "Because the two differ by a factor of about 5.6 in molecular weight, so the same mass in a vial holds roughly 5.6 times more molar material as the fragment than as the protein. No concentration-dependent experiment can be designed or replicated without knowing which is present, and no comparison with published work is meaningful either, since the literature uses both."
      },
      {
        "question": "Which one is supplied here?",
        "answer": "Not verified, and this is recorded as the primary blocking issue for this product rather than as a minor caveat. Nor is it verified whether the 5 mg and 10 mg figures refer to the protein or the fragment. Mass spectrometry resolves the question directly, separating approximately 4963 from approximately 889 without ambiguity."
      },
      {
        "question": "What is acetylation status and why does it matter?",
        "answer": "Should the fragment be what is supplied, its N-terminus carries an acetyl group, and the heptapeptide lacking that group is a separate compound roughly 42 mass units lighter. That difference is easily resolved by mass spectrometry but completely invisible to a certificate reporting only a purity percentage. Acetylation status is unverified for this product."
      },
      {
        "question": "What does thymosin beta-4 actually do?",
        "answer": "Its core characterised activity is actin sequestration. A 2024 review (PMID 38256161) describes it as a significant G-actin sequestering peptide regulating microfilament formation, mitochondrial transfer in thymic epithelial cells, and thymocyte formation and maturation, with those effects associated with its impact on F-actin aggregation. That actin-binding region is why a fragment of it became of interest."
      },
      {
        "question": "Does the sepsis study show that giving thymosin beta-4 helps?",
        "answer": "No. It was an observational cohort of 191 patients measuring naturally occurring concentrations within six hours of ICU admission (PMID 34607232). Lower endogenous tertiles correlated with acute kidney injury, renal replacement therapy and 7- and 28-day mortality. That is a biomarker association. Finding that people with less of a protein do worse does not establish that giving more of it helps."
      },
      {
        "question": "What about the mouse infection study?",
        "answer": "It used transgenic animals that overexpressed thymosin beta-4 genetically, and they resisted Legionella pneumophila infection with lower bacterial loads, reduced IL-1 beta and TNF-alpha, and protection from sepsis lethality (PMID 33468581). No exogenous peptide was administered. Lifelong genetic overexpression and giving a short fragment to an adult are different interventions."
      },
      {
        "question": "Is TB-500 banned in sport?",
        "answer": "Yes. Both TB-500 and thymosin beta-4 are prohibited under section S2 of the WADA Prohibited List, per the USADA athlete advisory. An S2 prohibition applies at all times, in and out of competition, and it covers both names and therefore both substances discussed on this page. Sanctions can follow under the applicable anti-doping code."
      },
      {
        "question": "Is a purity figure useful for this product?",
        "answer": "Only marginally, while the identity question is open. A purity percentage describes how much of a sample is the main chromatographic peak; it does not establish what that peak is. On a product where the name covers two substances differing 5.6-fold in mass, identity confirmation by mass is the measurement that carries the information."
      },
      {
        "question": "Is TB-500 approved anywhere?",
        "answer": "No. It is not approved by any regulatory authority, for any indication, in any jurisdiction. There is no approved labelling, no established dosing and no post-marketing surveillance. It is supplied here for laboratory research use only and is not for human or veterinary use."
      }
    ],
    "keywords": {
      "primary": "TB-500",
      "secondary": [
        "TB-500 peptide",
        "thymosin beta-4",
        "Ac-LKKTETQ",
        "TB-500 molecular weight",
        "TB500 fragment",
        "actin sequestering peptide"
      ],
      "longTail": [
        "what is TB-500",
        "is TB-500 thymosin beta-4 or a fragment",
        "TB-500 molecular weight 889 or 4963",
        "TB-500 vs thymosin alpha-1",
        "Ac-LKKTETQ molecular weight",
        "is TB-500 banned WADA",
        "TB-500 human trials",
        "TB-500 certificate of analysis",
        "thymosin beta-4 actin",
        "TB-500 identity verification"
      ],
      "intent": "Informational with a strong verification component. The searcher wants to know what TB-500 is, and increasingly whether it is the full protein or a fragment."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "WHICH MOLECULAR ENTITY IS SUPPLIED - full-length thymosin beta-4 (approx 4963 Da) or the Ac-LKKTETQ fragment (approx 889 Da). This is the primary blocking issue.",
      "Whether the 5 mg and 10 mg figures refer to the full protein or the fragment - the molar content differs by roughly 5.6-fold between the two interpretations",
      "N-terminal acetylation status if the fragment is supplied - Ac-LKKTETQ is acetylated and the unacetylated heptapeptide is a different compound"
    ]
  },
  tesamorelin: {
    "shortDescription": "Tesamorelin is a growth hormone releasing factor analogue and the only compound in its family holding a current approval. PubChem records it as CID 16137828, formula C221H366N72O67S, molecular weight 5136, CAS 218949-48-5. The FDA approved it in November 2010 for HIV-associated lipodystrophy, marketed as Egrifta. The material supplied here is research-grade and is not that approved product. Supplied for laboratory research use only.",
    "productDetailsTitle": "The One Approved Compound in This Family",
    "productDetailsDescription": "Tesamorelin is a modified growth hormone releasing factor analogue. PubChem records it as CID 16137828, formula C221H366N72O67S, molecular weight 5136, CAS 218949-48-5. At that mass it is the largest compound in this catalogue, and the formula contains one sulfur atom, indicating a single sulfur-containing residue.\n\nIts position among the growth hormone secretagogues and releasing factors is distinctive: it is the only one of them holding a current approval. The FDA approved it in November 2010, under the development designation TH9507, for HIV-associated lipodystrophy. Several other products in this catalogue belong to the same family, and tesamorelin is the reference point against which their regulatory position is assessed, because its existence shows the molecular approach can satisfy a regulator for a defined indication while none of the others has done so.\n\nThe class rationale, set out in a review in Expert Opinion on Investigational Drugs (PMID 19243281), is that stimulating the pituitary to release its own growth hormone differs from administering recombinant human growth hormone: endogenous release is pulsatile and subject to feedback regulation, whereas exogenous hormone is neither. Tesamorelin is the clearest evidence available that this approach can translate into an approved medicine, and its approved indication is narrow and specific rather than general.\n\nThat narrowness matters. The approval is for HIV-associated lipodystrophy, a particular condition in a particular population, and not for growth hormone deficiency. Indeed, no growth hormone secretagogue is approved for treating adult-onset or childhood-onset growth hormone deficiency. An approval is for an indication, not for a mechanism, and the existence of this one says nothing about other uses of the same compound.\n\nAnalytically, one point follows from the single sulfur atom. A lone sulfur-containing residue cannot form an internal disulfide, which needs a pair. If it is a methionine, oxidation to the sulfoxide adds sixteen mass units against 5136, roughly three parts in ten thousand. That is the most demanding resolution requirement of any compound on this site, and it is entirely invisible to a chromatographic purity percentage.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 10 mg and 20 mg quantities. Those are fill masses rather than statements of peptide content; salt form and counter-ion content are not characterised here. Sterility and endotoxin content are not established for research material. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "Two Phase 3 Trials, and What Reducing Visceral Fat Was Measured By",
    "researchFocusDescription": "This compound has registration-grade evidence, and the shape of that evidence is worth setting out because it is what distinguishes tesamorelin from the rest of its family.\n\nA review in Annals of Pharmacotherapy (PMID 22298602) records the approval in November 2010 for HIV-associated lipodystrophy and summarises the supporting programme: two phase 3 trials of 26 weeks each, with 26-week extensions, reporting reduced waist circumference and reduced visceral adipose tissue.\n\nSeveral features of that programme deserve comment. Two trials rather than one is the standard expectation for a registration dossier, and a replicated result is harder to attribute to chance or to a single protocol's peculiarities. The 26-week extensions matter too: a 26-week trial followed by a 26-week extension addresses whether an effect persists, which a short trial cannot. For a body-composition endpoint that question is central, because changes that reverse on continued treatment or on withdrawal mean something different from changes that hold.\n\nThe endpoints are also worth distinguishing from one another. Waist circumference is a tape measurement: simple, reproducible and clinically meaningful, but it does not distinguish visceral from subcutaneous fat. Visceral adipose tissue requires imaging, and it is the more specific measurement, because HIV-associated lipodystrophy involves abnormal fat distribution rather than simply excess fat. Reporting both is the right approach: one is the accessible clinical measure and the other establishes that the change occurred in the compartment of interest. A trial reporting only waist circumference would leave open whether visceral fat specifically had changed.\n\nThe development review (PMID 19243281) covers tesamorelin under its TH9507 designation alongside the general rationale for GRF analogues against recombinant human growth hormone.\n\nTwo things are absent and should be stated. The references compiled here do not include outcome data beyond body composition, so this page makes no claim about broader clinical benefit. And the approved indication is specific: HIV-associated lipodystrophy. Evidence in that condition does not transfer to general fat reduction, to growth hormone deficiency, or to use in people without the condition studied.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Research Material Against an Approved Standard",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nFive properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations, for which no data is provided. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. And sterility and endotoxin content, which are not established for research material.\n\nBecause an approved product exists, those gaps can be stated against a real benchmark. The active ingredient in an approved tesamorelin product is released against a pharmaceutical specification covering identity, assay, related substances, sterility and endotoxin, under a quality system subject to regulatory inspection. Research-grade material is not. Sharing a chemical name carries none of that across, and nothing here asserts equivalence.\n\nFor a peptide of 5136 daltons, related-substance control is the hardest analytical problem of any product in this catalogue. A molecule that large admits a great many closely related impurities, including truncations and deletions differing from the main component by a small fraction of total mass, and separating them requires methods developed for the purpose. Oxidation of the single sulfur-containing residue is similarly demanding: sixteen mass units against 5136 is around three parts in ten thousand.\n\nHeramino has not performed independent laboratory testing or manufacturing validation on this compound beyond what appears on a published lot certificate. Mass spectrometry of adequate resolution confirms the species present; reverse-phase HPLC with UV detection gives a purity profile.",
    "complianceNoticeTitle": "An Approved Medicine Exists, and This Is Not It",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use, and it must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nTesamorelin is an approved human medicine. The FDA approved it in November 2010 for HIV-associated lipodystrophy, marketed as Egrifta. That product has regulator-reviewed labelling, an established dose, a characterised adverse-effect profile, contraindications, interaction information, monitoring requirements and post-marketing surveillance.\n\nThe material supplied here is not that product. It has not been manufactured under pharmaceutical quality systems, has not been released against the approved drug substance specification, has not been tested for sterility or bacterial endotoxin, and carries no approved labelling. The existence of an approved medicine containing the same active compound transfers none of those assurances. Someone who needs tesamorelin needs the approved product on prescription through a regulated supply chain, with the clinical assessment that establishes whether the indication applies.\n\nThe indication is narrow, and its narrowness is the point. The approval is for HIV-associated lipodystrophy, a specific condition involving abnormal fat distribution in a specific population. It is not an approval for general fat reduction, for body composition change in healthy people, or for growth hormone deficiency; indeed no growth hormone secretagogue is approved for adult-onset or childhood-onset growth hormone deficiency. An approval covers an indication, not a mechanism, and evidence in one condition does not transfer to another.\n\nHIV-associated lipodystrophy requires specialist clinical management, as does HIV itself. Nothing on this page should be read as suggesting this material is an alternative to approved care.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The vial quantities are fill masses, not doses.\n\nSale is restricted to qualified researchers, laboratories and scientific institutions. Researchers remain responsible for compliance in their jurisdiction, for institutional review and biosafety approvals where required, and for risk assessment, and standard practice for handling solid peptide powders applies.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician.",
    "faqs": [
      {
        "question": "What is tesamorelin?",
        "answer": "A modified growth hormone releasing factor analogue, developed under the designation TH9507. PubChem records it as CID 16137828, formula C221H366N72O67S, molecular weight 5136, CAS 218949-48-5. The FDA approved it in November 2010 for HIV-associated lipodystrophy, marketed as Egrifta."
      },
      {
        "question": "What makes it distinctive in its family?",
        "answer": "It is the only growth hormone secretagogue or releasing factor holding a current approval. Several other products in this catalogue belong to the same family, and tesamorelin is the reference point against which their position is judged: it shows the approach can satisfy a regulator, while none of the others has done so."
      },
      {
        "question": "What is the approved indication?",
        "answer": "HIV-associated lipodystrophy, a specific condition involving abnormal fat distribution in a specific population. It is not an approval for general fat reduction, for body composition change in healthy people, or for growth hormone deficiency. An approval covers an indication, not a mechanism."
      },
      {
        "question": "What evidence supported the approval?",
        "answer": "Two phase 3 trials of 26 weeks each with 26-week extensions, reporting reduced waist circumference and reduced visceral adipose tissue (PMID 22298602). Two trials rather than one is the standard registration expectation, and a replicated result is harder to attribute to chance or to one protocol's peculiarities."
      },
      {
        "question": "Why did the extensions matter?",
        "answer": "Because they address whether an effect persists, which a short trial cannot. For a body-composition endpoint that is central: changes which reverse on continued treatment or on withdrawal mean something different from changes that hold, and a 26-week extension after a 26-week trial tests exactly that."
      },
      {
        "question": "Why report both waist circumference and visceral fat?",
        "answer": "Because they measure different things. Waist circumference is a simple, reproducible tape measurement but does not distinguish visceral from subcutaneous fat. Visceral adipose tissue requires imaging and is the more specific endpoint, since the condition involves abnormal fat distribution rather than simply excess fat."
      },
      {
        "question": "Is it approved for growth hormone deficiency?",
        "answer": "No. No growth hormone secretagogue is approved for treating adult-onset or childhood-onset growth hormone deficiency. Tesamorelin's approval is specifically for HIV-associated lipodystrophy, and evidence in that condition does not transfer to growth hormone deficiency or to any other use."
      },
      {
        "question": "Is this material the same as Egrifta?",
        "answer": "No. It has not been manufactured under pharmaceutical quality systems, has not been released against the approved drug substance specification, has not been tested for sterility or endotoxin, and carries no approved labelling. The approved product's assurances do not transfer to research-grade material sharing the same chemical name."
      },
      {
        "question": "Why is purity analytically hard for this compound?",
        "answer": "Because at 5136 daltons it is the largest molecule in this catalogue, and a peptide that size admits a great many closely related impurities, including truncations and deletions differing from the main component by a small fraction of total mass. Separating them requires methods developed for the purpose."
      },
      {
        "question": "How demanding is oxidation detection here?",
        "answer": "The most demanding on this site. The single sulfur-containing residue, if a methionine, would add sixteen mass units on oxidation to the sulfoxide, which against 5136 is around three parts in ten thousand. That requires real instrument resolution and is entirely invisible to a chromatographic purity percentage."
      }
    ],
    "keywords": {
      "primary": "tesamorelin",
      "secondary": [
        "TH9507",
        "growth hormone releasing factor analogue",
        "GHRH analogue",
        "tesamorelin molecular weight",
        "tesamorelin CAS",
        "Egrifta molecule"
      ],
      "longTail": [
        "what is tesamorelin",
        "is tesamorelin FDA approved",
        "what was tesamorelin approved for",
        "tesamorelin vs ipamorelin",
        "tesamorelin molecular formula C221H366N72O67S",
        "tesamorelin CAS 218949-48-5",
        "GHRH vs GHRP difference",
        "tesamorelin visceral adipose tissue trial",
        "tesamorelin HIV lipodystrophy",
        "research grade tesamorelin verification"
      ],
      "intent": "Informational-commercial. The searcher wants to know what tesamorelin is, that it is an approved drug, and what the approval actually covers."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Sterility and endotoxin content - not established for research material"
    ]
  },
  "tesamorelin-ipamorelin-blend": {
    "shortDescription": "This is a two-component blend pairing tesamorelin with ipamorelin in a single vial. Tesamorelin is an approved human drug, FDA-approved in November 2010 for HIV-associated lipodystrophy; ipamorelin is not approved anywhere. The combination has never been approved or evaluated. Per-component ratio is not verified and is not inferred. Supplied for laboratory research use only.",
    "productDetailsTitle": "One Approved Drug, One Unapproved Compound, in One Vial",
    "productDetailsDescription": "This product combines two compounds acting on growth hormone release through different receptors, and it is unusual in this catalogue because its two components have opposite regulatory standing.\n\nTesamorelin is a growth hormone releasing factor analogue acting at the GHRH receptor, PubChem CID 16137828, formula C221H366N72O67S, molecular weight 5136, CAS 218949-48-5. It is an approved human drug, FDA-approved in November 2010 for HIV-associated lipodystrophy. Ipamorelin is a pentapeptide agonist at the ghrelin receptor GHS-R1a, PubChem CID 9831659, formula C38H49N9O5, molecular weight 711.9, CAS 170851-70-4, and it is not approved anywhere.\n\nThat combination of an approved medicine with an unapproved compound in a single research vial is worth pausing on. It means no inference about this product can be drawn from tesamorelin's approval. The approval attaches to a specific manufactured product, at a specified dose, for a specified indication, with its own labelling; it does not attach to the molecule wherever the molecule appears, and certainly not to a mixture of that molecule with an unapproved one. No regulator has assessed the pairing at all, much less authorised it.\n\nThe quantitative gaps are substantial and specific. The per-component ratio is not verified and is not inferred: the stated totals do not state how mass divides between the two components. It is also unverified whether the stated figure is a combined total or refers to one component. Those two readings differ materially in how much of each compound is present.\n\nThe disparity in molecular weight makes this worse than it would be for a more evenly matched pair. Tesamorelin is 5136 daltons and ipamorelin is 711.9: a ratio of roughly 7.2 to 1. Equal masses of the two therefore contain about 7.2 times more molar ipamorelin than tesamorelin. So even a stated mass ratio would not tell a researcher the molar ratio without calculation, and with the mass split itself unverified the molar composition is unknown by a wide margin.\n\nSalt form, counter-ion content and peptide content against fill mass are unverified, and no product-specific stability study exists, so no shelf life or solution stability is claimed. For a mixture, stability also concerns whether either component affects the other, which nothing here addresses. The solid is hygroscopic, so a sealed vial should reach room temperature before opening.",
    "researchFocusTitle": "Two Receptors, No Combination Data, and an Attribution Problem",
    "researchFocusDescription": "No study of this combination appears among the references compiled for this page. What exists is literature on each pathway separately.\n\nOn the releasing-factor side, a review in Expert Opinion on Investigational Drugs (PMID 19243281) sets out the rationale for GRF analogues against recombinant human growth hormone: endogenous release is pulsatile and feedback-regulated where administered hormone is not. A review in Annals of Pharmacotherapy (PMID 22298602) covers tesamorelin's phase 3 evidence, two 26-week trials with 26-week extensions reporting reduced waist circumference and visceral adipose tissue in HIV-associated lipodystrophy.\n\nOn the secretagogue side, work in the Annals of the New York Academy of Sciences (PMID 18056963) reports that MK-0677, a different GHS-R1a agonist, restored episodic growth hormone release amplitude in elderly subjects. A review in Endocrine Development (PMID 28873385) addresses ghrelin and growth, and work in Neuropeptides (PMID 33333485) surveys the breadth of the ghrelin and GHS-R1a system including endoplasmic reticulum stress, oxidative stress and autophagy.\n\nNone of that is evidence about this product, for three reasons that are worth keeping separate.\n\nFirst, the tesamorelin evidence is indication-specific. It concerns HIV-associated lipodystrophy, a defined condition in a defined population, measured by waist circumference and visceral adipose tissue. It is not evidence about body composition in other populations, and it says nothing about what happens when the compound is combined with another.\n\nSecond, the ipamorelin side has no compound-specific human evidence at all here. The strongest result, restoration of episodic amplitude in elderly subjects, belongs to MK-0677, a different and non-peptide agonist. Sharing a receptor supports a hypothesis; it does not transfer a result, since agonists at one receptor differ in potency, efficacy, signalling bias and duration.\n\nThird, combination pharmacology is its own question. Two compounds engaging different receptors on the same output may be additive, more or less than additive, or interacting in ways none of those words captures, and that is answered by studying the combination rather than assumed.\n\nThe practical consequence is the familiar one for blends, sharpened by the molar disparity here. An experiment using a fixed blend cannot attribute an effect to either component, and establishing attribution requires single-agent arms at known quantities. Both components are available individually in this catalogue, with identities that are properly established.\n\nHeramino has not conducted research on this product or on the combination.",
    "qualityPurityTitle": "Verification Status for This Blend",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSix properties are unverified. The per-component ratio: the stated totals do not state how mass divides between tesamorelin and ipamorelin, and this is not verified and not inferred. Whether the stated figure is a combined total or refers to one component. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations. Product-specific stability, shelf life and reconstituted stability. And purity.\n\nThe molar consequence of the first two is larger here than on a more evenly matched blend. With tesamorelin at 5136 daltons and ipamorelin at 711.9, a ratio of about 7.2 to 1, equal masses contain roughly 7.2 times more molar ipamorelin. So the molar composition cannot be derived even from a stated mass split, let alone from an unstated one.\n\nA purity figure also means less for a blend than for a single compound. The main chromatographic peak is only one intended component, so a percentage quoted without identifying which peak it describes cannot be interpreted. What this product needs is per-component identification and quantification: mass spectrometry to confirm both species at 5136 and 711.9, and quantitative HPLC against reference standards for each to establish the actual amounts.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this product beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "Mixed Status: One Approved Component, Combination Unapproved",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use, and it must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nThe regulatory position of this product is mixed, and the distinction carries real weight. Tesamorelin is an approved human drug, FDA-approved in November 2010 for HIV-associated lipodystrophy and marketed as Egrifta. Ipamorelin is not approved anywhere, for any indication. No regulator has ever evaluated the pairing, let alone approved it.\n\nNo inference about this product follows from tesamorelin's approval. That approval attaches to a specific manufactured product, at a specified dose, for a specified indication, with its own regulator-reviewed labelling. It does not attach to the molecule wherever it appears, and it does not extend to a mixture of that molecule with an unapproved compound at an unverified ratio. Treating a blend as part-approved misreads how approvals work.\n\nThe approved indication is also narrow. HIV-associated lipodystrophy is a specific condition involving abnormal fat distribution in a specific population. Tesamorelin is not approved for general fat reduction, for body composition change in healthy people, or for growth hormone deficiency, and no growth hormone secretagogue is approved for adult-onset or childhood-onset growth hormone deficiency.\n\nThis material is not a medicinal product: not manufactured under pharmaceutical quality systems, not released against the approved drug substance specification, not tested for sterility or endotoxin, and carrying no approved labelling. Its per-component ratio is unverified, so the quantity of the approved compound present is itself unknown.\n\nGrowth hormone secretagogues and releasing factors are restricted in sport. Athletes subject to anti-doping rules face sanctions under the applicable code independently of any other legal position, and a blend changes nothing for either substance in it.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. Sale is restricted to qualified researchers, laboratories and scientific institutions, and researchers remain responsible for compliance, approvals and risk assessment in their jurisdiction.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is in this blend?",
        "answer": "Tesamorelin, a growth hormone releasing factor analogue acting at the GHRH receptor, PubChem CID 16137828, molecular weight 5136, CAS 218949-48-5; and ipamorelin, a pentapeptide agonist at the ghrelin receptor GHS-R1a, CID 9831659, molecular weight 711.9, CAS 170851-70-4."
      },
      {
        "question": "Is this product approved?",
        "answer": "No. Tesamorelin is an approved human drug, FDA-approved in November 2010 for HIV-associated lipodystrophy; ipamorelin is not approved anywhere; and the combination has never been approved or evaluated by any regulator. The components have opposite regulatory standing, which is unusual for a blend."
      },
      {
        "question": "Does tesamorelin's approval apply to this blend?",
        "answer": "No, and treating a blend as part-approved misreads how approvals work. An approval attaches to a specific manufactured product at a specified dose for a specified indication with its own labelling. It does not attach to the molecule wherever it appears, and it does not extend to a mixture with an unapproved compound at an unverified ratio."
      },
      {
        "question": "How much of each component is present?",
        "answer": "Not verified, and deliberately not inferred. The stated totals do not state how mass divides between the two components, and it is also unverified whether the stated figure is a combined total or refers to one component. Those two readings differ materially in how much of each compound is present."
      },
      {
        "question": "Why does the molecular weight disparity matter?",
        "answer": "Because it decouples mass from moles. Tesamorelin is 5136 daltons and ipamorelin 711.9, a ratio of about 7.2 to 1, so equal masses contain roughly 7.2 times more molar ipamorelin. Even a stated mass ratio would not give the molar ratio without calculation, and the mass split itself is unstated."
      },
      {
        "question": "Is there research on the combination?",
        "answer": "No study of this combination appears among the references compiled for this page. What exists is literature on each pathway separately: the GRF analogue rationale and tesamorelin's phase 3 evidence on one side, and the ghrelin and GHS-R1a system on the other."
      },
      {
        "question": "Is the tesamorelin evidence relevant here?",
        "answer": "Only indirectly. It concerns HIV-associated lipodystrophy, a defined condition in a defined population, measured by waist circumference and visceral adipose tissue in two 26-week trials with extensions (PMID 22298602). That is not evidence about body composition in other populations, nor about what happens in combination."
      },
      {
        "question": "Is there human evidence for ipamorelin?",
        "answer": "Not compound-specific. The strongest human result in this area, restoration of episodic growth hormone release amplitude in elderly subjects (PMID 18056963), belongs to MK-0677, a different non-peptide agonist. Sharing a receptor supports a hypothesis but does not transfer a result, since agonists differ in potency, efficacy, bias and duration."
      },
      {
        "question": "Why would separate compounds serve research better?",
        "answer": "Because a fixed blend cannot attribute an effect to either component. Establishing attribution requires single-agent arms at known quantities alongside the combination, which a fixed ratio forecloses. Both components are available individually in this catalogue, with properly established identities and stated quantities."
      },
      {
        "question": "What would proper analysis of this product involve?",
        "answer": "Per-component identification and quantification rather than a single purity figure. Mass spectrometry to confirm both species at 5136 and 711.9, and quantitative HPLC against reference standards for each compound to establish the actual amounts present. A purity percentage on a deliberate mixture cannot be interpreted without knowing which peak it describes."
      }
    ],
    "keywords": {
      "primary": "tesamorelin ipamorelin",
      "secondary": [
        "tesamorelin ipamorelin blend",
        "GHRH secretagogue combination",
        "tesamorelin ipamorelin ratio",
        "peptide blend growth hormone",
        "tesamorelin blend"
      ],
      "longTail": [
        "what is tesamorelin ipamorelin blend",
        "tesamorelin ipamorelin 6.3mg ratio",
        "is tesamorelin ipamorelin approved",
        "tesamorelin ipamorelin vs CJC-1295 ipamorelin",
        "why combine tesamorelin and ipamorelin",
        "tesamorelin ipamorelin certificate of analysis",
        "does approved tesamorelin make the blend approved",
        "tesamorelin ipamorelin duration of action",
        "tesamorelin molecular weight 5136",
        "blend per component quantitation"
      ],
      "intent": "Informational. The searcher wants to know what is in the blend, the ratio, and whether tesamorelin being approved means anything for the combination."
    },
    "unverified": [
      "Per-component ratio - the 6.3mg and 13mg totals do not state how mass divides between tesamorelin and ipamorelin. NOT VERIFIED and NOT inferred.",
      "Whether the stated figure is a combined total or refers to one component",
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim"
    ]
  },
  "thymosin-alpha-1": {
    "shortDescription": "Thymosin alpha-1, also called thymalfasin, is a 28-residue peptide hormone of thymic origin. PubChem records it as CID 16130571, formula C129H215N33O55, molecular weight 3108.3, CAS 62304-98-7. It is not FDA-approved. In December 2024 the FDA proposed it not be added to the section 503A Bulks List, and its advisory committee voted 4 yes to 17 no against inclusion. It is reported to be approved in a number of other countries for chronic hepatitis B. Supplied for laboratory research use only.",
    "productDetailsTitle": "An Acetylated Peptide Whose Acetylation Is Not Verified",
    "productDetailsDescription": "Thymosin alpha-1, known pharmaceutically as thymalfasin, is a 28-residue peptide originating from the thymus, with a role in immune regulation. PubChem records it, matched on the name thymalfasin, as CID 16130571, formula C129H215N33O55, molecular weight 3108.3, CAS 62304-98-7. The formula contains no sulfur, so there is no disulfide bridge and no oxidation-sensitive sulfur-containing residue.\n\nThe defining structural feature of this molecule is N-terminal acetylation, and it is also a documented gap for this product. The acetylation status of any given lot is not verified, and it is not addressed by a routine purity figure. An acetyl group adds 42 mass units against 3108.3, roughly 1.4 per cent: well within the resolving power of ordinary mass spectrometry, and entirely outside what a chromatographic purity percentage reports. A non-acetylated peptide of the same sequence is a different compound, and since acetylation is a defining feature of this one, a certificate reporting only purity has not established which is in the vial.\n\nThat gap is not merely theoretical for this substance. The FDA considered both forms separately in its regulatory assessment, proposing that thymosin alpha-1 free base and thymosin alpha-1 acetate each not be added to the section 503A Bulks List, with a separate committee vote on each. Where a regulator treats two forms as distinct substances requiring individual consideration, the distinction clearly matters, and it is one a purchaser cannot resolve from a standard certificate.\n\nThe FDA's own stated concerns about this substance are also specific and worth reproducing. In its listing of bulk drug substances for use in compounding that may present significant safety risks, where thymosin alpha-1 appears under nominated-but-withdrawn, the concerns recorded are immunogenicity by particular routes of administration, together with how difficult it is to characterise the active ingredient and profile its peptide-related impurities. That second concern is effectively a regulator saying that characterising this peptide and its impurities is difficult, which is unusually direct confirmation that the analytical gaps on a product like this are substantive rather than procedural.\n\nThe material is supplied as a solid in a sealed glass vial in a nominal 10 mg quantity. That is a fill mass rather than a statement of peptide content; salt form and counter-ion content are not characterised here. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "Hepatitis B Meta-Analyses Where the Early Advantage Disappears",
    "researchFocusDescription": "The clinical literature on this peptide concerns chronic hepatitis B, and the most important feature of the best available meta-analysis is what happened to the effect over time.\n\nIn BMC Gastroenterology (PMID 33076834), a systematic review and meta-analysis drew together seven randomised controlled trials covering 1,144 subjects, setting entecavir combined with thymosin alpha-1 against entecavir by itself in HBV-related cirrhosis. For complete response the risk ratio reached 1.18, its 95 per cent confidence interval spanning 1.07 to 1.30. At 24 weeks, undetectable HBV DNA gave a risk ratio of 1.91, interval 1.56 to 2.35, and HBeAg loss 2.05, interval 1.62 to 2.60. Adverse events were reduced, risk ratio 0.48, interval 0.24 to 0.95.\n\nThose 24-week figures look substantial. The critical finding is what followed: at 48 and 52 weeks there was no significant difference. Risk ratios were 1.07, interval 0.96 to 1.18, and 1.17, interval 0.89 to 1.55. HBsAg loss at 52 weeks was also not significant, risk ratio 1.03 with an interval of 0.15 to 7.26, which is so wide as to be uninformative.\n\nThat pattern, a clear advantage at 24 weeks that has vanished by 48, is the single most important thing on this page, and it is the kind of result that selective quotation destroys. Citing the 24-week risk ratio of 1.91 alone would be accurate as a number and thoroughly misleading as a conclusion. The most plausible reading is that the addition accelerated a response the comparator achieved anyway: faster, not better. For a chronic infection managed over years, reaching the same endpoint sooner may still have value, but it is a different claim from improving the outcome, and the two should not be conflated.\n\nThe authors also note a limitation they deserve credit for stating: all patients were from the Chinese mainland, and they call for worldwide randomised trials. A body of evidence drawn from one population and one healthcare system may not generalise, in genotype distribution, co-treatment or standard of care.\n\nAn earlier Chinese-language meta-analysis (PMID 21272455) pooled seven trials and 535 patients comparing interferon plus thymosin alpha-1 against interferon alone in HBeAg-positive chronic hepatitis B, reporting HBV DNA negative rates at follow-up of 58.6 against 30.7 per cent, odds ratio 3.68; HBeAg seroconversion 47.0 against 29.5 per cent, odds ratio 2.13; and HBsAg loss 9.8 against 3.7 per cent, odds ratio 2.92 with an interval of 1.09 to 7.76. Note that this used interferon as the backbone rather than a nucleoside analogue, which was a different standard of care.\n\nHeramino has not conducted research on this compound, and none of the cited work used material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status, With a Regulator Agreeing It Is Difficult",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSix properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. N-terminal acetylation status of any given lot, a defining structural feature not addressed by a routine purity figure. And whether the FDA has finalised the 503A Bulks List decision since the December 2024 committee vote, which is not confirmed here.\n\nThe acetylation gap is the most consequential. An acetyl group adds 42 mass units against 3108.3, around 1.4 per cent, readily resolved by mass spectrometry and entirely unreported by a purity percentage. The FDA considered the free base and the acetate as separate substances with separate votes, so the distinction is one a regulator treats as material.\n\nUnusually, there is external confirmation that the analytical difficulty here is real. Among the FDA's recorded concerns about this substance is how difficult it is to characterise the active ingredient and profile its peptide-related impurities. A regulator saying that characterising a peptide and its impurities is complex is a stronger statement about the limits of a routine certificate than this page could make on its own.\n\nThe final entry is a limitation of this page's research rather than of the material: whether the Bulks List decision has been finalised since the December 2024 vote was not confirmed, and no claim is made either way.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate.",
    "complianceNoticeTitle": "Not FDA-Approved, and an Advisory Committee Voted Against",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nThymosin alpha-1 is not FDA-approved. The regulatory record goes further than a simple absence of approval, and it is set out here because it is rarely mentioned.\n\nOn 4 December 2024 the FDA proposed that thymosin alpha-1, both free base and acetate, not be included on the section 503A Bulks List, the list of bulk drug substances permitted for use in pharmacy compounding. Its Pharmacy Compounding Advisory Committee voted on each substance separately, and in each case the vote was 4 yes, 17 no, 0 abstaining, against inclusion. Members opposing cited a lack of convincing effectiveness data. Whether the FDA has finalised that decision since the vote is not confirmed here.\n\nA 4 to 17 vote is not a close call. An advisory committee of relevant experts considering the available evidence reached a strongly negative conclusion on effectiveness. Separately, thymosin alpha-1 appears in the FDA's listing of bulk drug substances for use in compounding that may present significant safety risks, under nominated-but-withdrawn, with stated concerns of immunogenicity by certain routes and complexities regarding peptide-related impurities and API characterisation.\n\nThe compound is reported to be approved in a number of other countries for chronic hepatitis B. A foreign approval is a genuine regulatory fact and is not transferable, since agencies apply different standards to different dossiers. That approval, where it exists, attaches to a registered medicinal product and not to research-grade material in a vial, and the strongest available meta-analysis found the apparent 24-week advantage had disappeared by 48 weeks.\n\nChronic hepatitis B is a serious condition requiring specialist management and monitoring, and effective approved antiviral treatments exist. Nothing here is an alternative to them.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. Sale is restricted to qualified researchers, laboratories and scientific institutions, and researchers remain responsible for compliance, approvals and risk assessment in their jurisdiction.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is thymosin alpha-1?",
        "answer": "A 28-residue peptide of thymic origin with a role in immune regulation, known pharmaceutically as thymalfasin. PubChem records it as CID 16130571, formula C129H215N33O55, molecular weight 3108.3, CAS 62304-98-7. It contains no sulfur, so there is no disulfide bridge."
      },
      {
        "question": "What did the FDA advisory committee decide?",
        "answer": "On 4 December 2024 the FDA proposed that thymosin alpha-1, both free base and acetate, not be included on the section 503A Bulks List. The Pharmacy Compounding Advisory Committee voted separately on each, and in each case the vote was 4 yes, 17 no, 0 abstaining, against inclusion, with members opposing citing a lack of convincing effectiveness data."
      },
      {
        "question": "How should that vote be weighted?",
        "answer": "As a strongly negative expert conclusion rather than a close call. Four to seventeen is a wide margin, reached by a committee of relevant experts considering the available evidence, and the stated reason concerned effectiveness data specifically. Whether the FDA has finalised that decision since the vote is not confirmed here."
      },
      {
        "question": "Are there other FDA concerns on record?",
        "answer": "Yes. Thymosin alpha-1 appears in the FDA's listing of bulk drug substances for use in compounding that may present significant safety risks, under nominated-but-withdrawn, with stated concerns of immunogenicity by certain routes and complexities with regard to peptide-related impurities and API characterisation."
      },
      {
        "question": "Why does acetylation status matter?",
        "answer": "Because N-terminal acetylation is a defining structural feature of this molecule and a non-acetylated peptide of the same sequence is a different compound. An acetyl group adds 42 mass units against 3108.3, about 1.4 per cent: easily resolved by mass spectrometry and entirely unreported by a purity percentage. It is unverified for this product."
      },
      {
        "question": "Does the FDA treat the two forms as distinct?",
        "answer": "Yes, which confirms the distinction is material. It proposed that the free base and the acetate each not be added to the Bulks List, with a separate committee vote on each. Where a regulator considers two forms as separate substances requiring individual assessment, it is not a detail a purchaser can ignore."
      },
      {
        "question": "What did the hepatitis B meta-analysis find at 24 weeks?",
        "answer": "Substantial apparent benefit. Pooling seven randomised trials and 1,144 subjects comparing entecavir plus thymosin alpha-1 against entecavir alone (PMID 33076834), undetectable HBV DNA at 24 weeks gave a risk ratio of 1.91, interval 1.56 to 2.35, and HBeAg loss 2.05, interval 1.62 to 2.60. Adverse events were reduced."
      },
      {
        "question": "And what happened by 48 weeks?",
        "answer": "The difference disappeared. At 48 and 52 weeks there was no significant difference, risk ratios 1.07, interval 0.96 to 1.18, and 1.17, interval 0.89 to 1.55. HBsAg loss at 52 weeks was also not significant at 1.03, with an interval of 0.15 to 7.26 so wide as to be uninformative."
      },
      {
        "question": "How should that pattern be interpreted?",
        "answer": "Most plausibly as acceleration rather than improvement: the addition brought forward a response the comparator achieved anyway. Faster may still have value for a chronic infection managed over years, but it is a different claim from a better outcome. Quoting the 24-week figure alone would be numerically accurate and thoroughly misleading."
      },
      {
        "question": "Is it approved outside the United States?",
        "answer": "It is reported to be approved in a number of other countries for chronic hepatitis B. A foreign approval is a genuine regulatory fact but is not transferable, since agencies apply different standards to different dossiers, and it attaches to a registered medicinal product rather than to research-grade material in a vial."
      }
    ],
    "keywords": {
      "primary": "Thymosin Alpha-1",
      "secondary": [
        "thymalfasin",
        "thymosin alpha 1 peptide",
        "Ta1 peptide",
        "thymosin alpha-1 FDA",
        "thymosin alpha-1 molecular weight",
        "thymic peptide"
      ],
      "longTail": [
        "what is thymosin alpha-1",
        "is thymosin alpha-1 FDA approved",
        "thymosin alpha-1 503A bulks list vote",
        "thymosin alpha-1 vs thymosin beta-4",
        "thymalfasin hepatitis B evidence",
        "thymosin alpha-1 molecular formula",
        "thymosin alpha-1 CAS 62304-98-7",
        "thymosin alpha-1 acetylation",
        "thymosin alpha-1 compounding",
        "thymosin alpha-1 certificate of analysis"
      ],
      "intent": "Informational with a regulatory component. The searcher wants to know what thymosin alpha-1 is, whether it is approved, and what the FDA compounding decision means."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "N-terminal acetylation status of any given Heramino lot - this is a defining structural feature and is not addressed by a routine purity figure",
      "Whether FDA has finalised the 503A Bulks List decision since the December 2024 committee vote - not confirmed"
    ]
  },
  vip: {
    "shortDescription": "VIP is vasoactive intestinal peptide, supplied as aviptadil. PubChem records it as CID 16132300, formula C147H237N43O43S, molecular weight 3326.8, CAS 40077-57-4. It received FDA Fast Track designation in 2020 for COVID-19 respiratory distress, which is a review-speed designation and not an approval, and no approval followed. The definitive NIH-funded randomised trial was stopped for futility. Supplied as a solid for laboratory research use only.",
    "productDetailsTitle": "A 28-Residue Endogenous Peptide With One Sulfur Atom",
    "productDetailsDescription": "VIP, vasoactive intestinal peptide, is an endogenous human peptide of 28 residues. Supplied as aviptadil, PubChem records it as CID 16132300, formula C147H237N43O43S, molecular weight 3326.8, CAS 40077-57-4.\n\nIt is a genuine physiological signalling molecule, not a designed candidate. VIP is produced in the gut and in neurons, acts at VPAC receptors, and is involved in smooth muscle relaxation, vasodilation and secretory regulation. In the lung it is present in substantial quantity, which is the basis for the respiratory interest in it. As with other endogenous peptides in this catalogue, that natural occurrence cuts both ways for interpretation: the molecule is present in any human system under study, and the question is whether supplying more produces a defined effect rather than whether it has activity.\n\nThe formula carries exactly one sulfur atom, which creates two linked uncertainties recorded for this product. A single sulfur-containing residue means either one cysteine or one methionine, and which it is, along with its oxidation state, is not established here. The distinction matters because the two behave differently. A lone cysteine cannot form an internal disulfide, needing a pair, but its free thiol can oxidise or bridge to another molecule. A methionine is comparatively inert but oxidises to the sulfoxide, adding sixteen mass units.\n\nSixteen units against 3326.8 is roughly five parts in ten thousand. That is a demanding resolution requirement, and it is the reason methionine oxidation status is separately flagged as a liability for this product: a single oxidation-sensitive residue in a 28-residue peptide is a real vulnerability, and the resulting mass shift is small enough that an ordinary measurement may not see it. An oxidised species is detectable only if specifically sought.\n\nThe material is supplied as a solid in a sealed glass vial in nominal 5 mg and 10 mg quantities. Those are fill masses rather than statements of peptide content; salt form and counter-ion content are not characterised here. The solid is hygroscopic, so a sealed vial should reach room temperature before opening. No product-specific stability study exists, so no shelf life or solution stability is claimed.",
    "researchFocusTitle": "TESICO: A Definitive Trial With a Clear Negative Result",
    "researchFocusDescription": "This compound has something rare in this catalogue: a large, well-conducted, independently funded randomised trial with an unambiguous result. The result is negative, and it is reported here in full because a clear negative is more informative than most of what passes for evidence elsewhere in this field.\n\nTESICO, published in The Lancet Respiratory Medicine (PMID 37348524), was a randomised, placebo-controlled trial of intravenous aviptadil and remdesivir in COVID-19-associated hypoxaemic respiratory failure, conducted at 28 US sites and funded by the NIH. It enrolled 473 patients, with 461 in the modified intention-to-treat aviptadil analysis, 231 on aviptadil and 230 on placebo. Aviptadil was given as a daily 12-hour infusion for three days, targeting 600, 1200 and 1800 pmol per kg on days 1 to 3. The population was severely ill: 431 of 461, or 94 per cent, were in intensive care at baseline.\n\nThe primary 90-day six-category ordinal outcome gave an odds ratio of 1.11, with a 95 per cent confidence interval of 0.80 to 1.55 and p equals 0.54. Day-90 mortality was 38 per cent against 36 per cent, hazard ratio 1.04, interval 0.77 to 1.41, p equals 0.78. The primary safety outcome occurred in 146 of 231, 63 per cent, against 129 of 230, 56 per cent, odds ratio 1.40, interval 0.94 to 2.08, p equals 0.10. The Data and Safety Monitoring Board recommended stopping the aviptadil trial on 25 May 2022 for futility. The authors concluded that aviptadil did not significantly improve clinical outcomes up to day 90.\n\nSeveral features make this result hard to set aside. It was NIH-funded rather than sponsor-funded, so the trial had no commercial interest in the outcome. It was multi-site and adequately sized for the question. The confidence intervals are tight enough to exclude a large benefit, not merely to fail to find one. And an independent monitoring board stopped it for futility, which means the accumulating data indicated the trial could not succeed even if completed.\n\nThe regulatory history around it is worth stating carefully, because it is frequently misrepresented. The sponsors announced FDA Fast Track designation in June 2020 for RLF-100, aviptadil, for respiratory distress in COVID-19, with an inhaled IND granted in August 2020 and an expanded access protocol, and an emergency use authorisation request submitted in 2020. Fast Track is a designation intended to speed development and review. It is not an approval, it conveys no finding about efficacy, and it is granted on the basis of a serious condition and preliminary evidence of potential. No FDA approval or authorisation for aviptadil was identified, and no approval followed the EUA request.\n\nHeramino has not conducted research on this compound, and the cited trial did not use material supplied by Heramino.",
    "qualityPurityTitle": "Verification Status for This Material",
    "qualityPurityDescription": "Heramino reports analytical results per lot. Where a certificate of analysis has been issued it appears on the Certificates page and its figures are the ones that apply. Where none has been issued, no analytical result is stated, and the absence of a figure means no claim is being made. No lot certificate is supplied with this listing and no purity figure is stated.\n\nSeven properties are unverified. Salt form and counter-ion content, which affect molar calculations. Peptide content against fill mass for the supplied presentations. Product-specific stability, shelf life and reconstituted stability, for which no study exists. Purity. Whether any aviptadil product holds approval in any jurisdiction outside the United States, which is not confirmed here. Disulfide or free-thiol status, the formula containing one sulfur atom indicating a single cysteine or methionine, with neither the identity nor the oxidation state established. And methionine oxidation status, a single sulfur-containing residue in a 28-residue peptide being an oxidation liability, mass-shifted by sixteen units if oxidised.\n\nThe last two are the ones a routine certificate will not settle. Sixteen mass units against 3326.8 is about five parts in ten thousand, which demands real resolution, and a chromatographic purity percentage does not report oxidation state at all. An oxidised species is found only if the method is chosen to look for it.\n\nThe fifth entry is a limitation of this page's research rather than of the material. The regulatory position outside the United States was not confirmed, and no claim is made about it either way.\n\nHeramino has not performed independent laboratory testing, manufacturing validation or primary research on this compound beyond what appears on a published lot certificate. Mass spectrometry of adequate resolution confirms the species present and the oxidation state; reverse-phase HPLC with UV detection gives a purity profile.",
    "complianceNoticeTitle": "Fast Track Is Not Approval, and the Trial Failed",
    "complianceNoticeDescription": "This product is supplied for laboratory research use only. It is not for human or veterinary use. It is not a drug, dietary supplement, cosmetic, food or medical device, and must not be used in the diagnosis, treatment, cure, mitigation or prevention of any disease or condition.\n\nAviptadil is not approved in the United States. The regulatory record here is frequently misstated, so it is set out precisely. The sponsors announced FDA Fast Track designation in June 2020 for respiratory distress in COVID-19; an inhaled investigational new drug application was granted in August 2020; an expanded access protocol existed; and an emergency use authorisation request was submitted in 2020. No FDA approval or authorisation was identified, and none followed.\n\nFast Track designation is a mechanism to speed development and review of a drug for a serious condition where preliminary evidence suggests potential. It is a procedural designation. It is not an approval, it is not a finding of efficacy, and it says nothing about whether a compound works. Nor does an investigational new drug application, which permits a compound to be studied, or an expanded access protocol, which permits access during investigation. None of these is a conclusion about benefit.\n\nThe conclusion came from the trial. The definitive NIH-funded randomised, placebo-controlled trial was stopped for futility on the recommendation of its Data and Safety Monitoring Board on 25 May 2022, and the authors concluded that aviptadil did not significantly improve clinical outcomes up to day 90, with day-90 mortality of 38 per cent against 36 per cent on placebo. Whether any aviptadil product holds approval outside the United States is not confirmed here.\n\nCOVID-19-associated respiratory failure and other severe respiratory conditions are medical emergencies requiring hospital treatment. Approved treatments exist, and nothing on this page is an alternative to them.\n\nNo dosing, administration or reconstitution-for-use guidance is provided for human or veterinary purposes. The pmol-per-kg infusion figures above are reported trial parameters for an intravenous protocol in intensive care, not instructions. Sale is restricted to qualified researchers, laboratories and scientific institutions, and researchers remain responsible for compliance, approvals and risk assessment in their jurisdiction.\n\nNothing here constitutes medical advice. Anyone seeking treatment should consult a qualified clinician and obtain a licensed medicinal product through a regulated supply chain.",
    "faqs": [
      {
        "question": "What is VIP?",
        "answer": "Vasoactive intestinal peptide, an endogenous human peptide of 28 residues, supplied as aviptadil. PubChem records it as CID 16132300, formula C147H237N43O43S, molecular weight 3326.8, CAS 40077-57-4. It acts at VPAC receptors and is involved in smooth muscle relaxation, vasodilation and secretory regulation."
      },
      {
        "question": "Is it approved?",
        "answer": "Not in the United States. It received FDA Fast Track designation in 2020 for COVID-19 respiratory distress, with an inhaled IND granted in August 2020 and an emergency use authorisation request submitted, but no FDA approval or authorisation was identified and none followed. Whether any aviptadil product holds approval elsewhere is not confirmed here."
      },
      {
        "question": "What does Fast Track designation mean?",
        "answer": "It is a procedural mechanism to speed development and review of a drug for a serious condition where preliminary evidence suggests potential. It is not an approval, not a finding of efficacy, and says nothing about whether a compound works. The same applies to an IND, which permits study, and to an expanded access protocol."
      },
      {
        "question": "What did the TESICO trial find?",
        "answer": "That aviptadil did not significantly improve clinical outcomes up to day 90. The primary 90-day six-category ordinal outcome gave an odds ratio of 1.11, confidence interval 0.80 to 1.55, p equals 0.54, and day-90 mortality was 38 per cent against 36 per cent on placebo, hazard ratio 1.04, p equals 0.78 (PMID 37348524)."
      },
      {
        "question": "How was that trial designed?",
        "answer": "As a randomised, placebo-controlled trial of intravenous aviptadil and remdesivir in COVID-19-associated hypoxaemic respiratory failure at 28 US sites, NIH-funded. It enrolled 473 patients, 461 in the modified intention-to-treat aviptadil analysis, with aviptadil given as a daily 12-hour infusion for three days. Ninety-four per cent were in intensive care at baseline."
      },
      {
        "question": "Why was the trial stopped?",
        "answer": "For futility. The Data and Safety Monitoring Board recommended stopping the aviptadil trial on 25 May 2022, which means the accumulating data indicated it could not succeed even if run to completion. An independent board reaching that conclusion is a stronger signal than a trial simply failing to reach significance."
      },
      {
        "question": "Why does this negative result carry weight?",
        "answer": "Because of how it was produced. It was NIH-funded rather than sponsor-funded, so there was no commercial interest in the outcome; it was multi-site and adequately sized; the confidence intervals are tight enough to exclude a large benefit rather than merely failing to find one; and an independent monitoring board stopped it."
      },
      {
        "question": "Were there safety findings?",
        "answer": "The primary safety outcome occurred in 146 of 231 on aviptadil, 63 per cent, against 129 of 230 on placebo, 56 per cent, odds ratio 1.40, confidence interval 0.94 to 2.08, p equals 0.10. That did not reach conventional significance, but the point estimate favoured placebo rather than the drug."
      },
      {
        "question": "What does the single sulfur atom mean?",
        "answer": "That there is one sulfur-containing residue, either a cysteine or a methionine, and neither its identity nor its oxidation state is established here. A lone cysteine cannot form an internal disulfide but its free thiol can oxidise or bridge to another molecule; a methionine is comparatively inert but oxidises to the sulfoxide."
      },
      {
        "question": "How hard is oxidation to detect here?",
        "answer": "Harder than on a smaller peptide. A sulfoxide adds sixteen mass units against 3326.8, roughly five parts in ten thousand, which demands real instrument resolution. A chromatographic purity percentage does not report oxidation state at all, so an oxidised species is found only if the method is chosen to look for it."
      }
    ],
    "keywords": {
      "primary": "VIP",
      "secondary": [
        "aviptadil",
        "vasoactive intestinal peptide",
        "VIP molecular weight",
        "aviptadil CAS 40077-57-4",
        "RLF-100",
        "Zyesami"
      ],
      "longTail": [
        "what is vasoactive intestinal peptide",
        "is aviptadil FDA approved",
        "aviptadil COVID trial results TESICO",
        "VIP molecular formula C147H237N43O43S",
        "what does FDA Fast Track designation mean",
        "aviptadil stopped for futility",
        "VPAC1 VPAC2 receptor",
        "aviptadil vs placebo mortality",
        "VIP peptide research",
        "VIP certificate of analysis"
      ],
      "intent": "Informational with a regulatory component. The searcher wants to know what VIP/aviptadil is, whether it was approved, and what the COVID-19 trial showed."
    },
    "unverified": [
      "Salt form / counter-ion content for any given Heramino lot - affects molar calculations",
      "Peptide content vs fill mass for the supplied presentations - no data provided",
      "Product-specific stability, shelf-life and reconstituted-stability - no study supplied, none claimed",
      "Purity - no lot certificate supplied; coaPurity deliberately left unset so the page makes no purity claim",
      "Whether any aviptadil product holds approval in any jurisdiction outside the United States - not confirmed here",
      "Disulfide or free-thiol status - the formula contains one sulfur atom, indicating a single cysteine or methionine; which, and its oxidation state, is not established here",
      "Methionine oxidation status - a single sulfur-containing residue in a 28-residue peptide is an oxidation liability and is mass-shifted by 16 units if oxidised"
    ]
  }
};

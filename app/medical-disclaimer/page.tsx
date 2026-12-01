import { ShieldAlert } from "lucide-react";
import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Medical Disclaimer & RUO Compliance | Heramino";
const DESCRIPTION =
  "Mandatory Research Use Only disclosure: Heramino peptides are synthesized strictly for in-vitro laboratory experimentation and are never for human or veterinary use.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/medical-disclaimer` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/medical-disclaimer`,
    siteName: "Heramino",
    type: "website",
    images: [{ url: `${siteUrl}/assets/heramino-hero-vials-espresso.jpg` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/heramino-hero-vials-espresso.jpg`],
  },
};

export default function MedicalDisclaimerPage() {
  return (
    <LegalPageLayout
      eyebrow="Compliance Notice"
      title="Medical Disclaimer"
      intro="Please review this mandatory Research Use Only (RUO) compliance notice before browsing, purchasing, or handling any analytical compounds supplied by Heramino."
      lastUpdated="November 14, 2026"
    >
      {/* Prominent RUO Compliance Alert Box */}
      <div className="bg-[#FAF7F2] border border-[#9A7B56]/40 rounded-[12px] p-5 sm:p-6 mb-10 not-prose">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#9A7B56]/15 border border-[#9A7B56]/30 flex items-center justify-center shrink-0 text-[#9A7B56]">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-[#1A1715] uppercase tracking-wider">
              Mandatory Research Use Only (RUO) Notice
            </h3>
            <p className="text-xs sm:text-sm text-[#4A433D] mt-1.5 leading-relaxed">
              Every peptide sequence, lyophilized compound, and analytical reference standard offered by Heramino is produced
              exclusively for <strong>in-vitro laboratory research, cellular assays, receptor modeling, and chromatographic
              calibration</strong>. None of our compounds are intended for clinical, medical, human, or veterinary use.
            </p>
          </div>
        </div>
      </div>

      <div>
        <h2>1. Strict Research Use Only (RUO) Classification</h2>
        <p>
          All compounds distributed by Heramino (&ldquo;the Company&rdquo;) are chemical research reagents supplied solely for{" "}
          <strong>in-vitro laboratory experimentation</strong>. They are <strong>explicitly NOT drugs, human medications,
          dietary supplements, cosmetics, foods, or compounded pharmaceuticals</strong> under Section 503A or 503B of the
          Federal Food, Drug, and Cosmetic Act.
        </p>
        <p>
          Under no circumstances may any Heramino reagent be introduced into humans or animals via injection, ingestion,
          inhalation, topical absorption, or any other biological route.
        </p>
      </div>

      <div>
        <h2>2. No FDA Evaluation or Therapeutic Claims</h2>
        <p>
          Products, molecular descriptions, and technical summaries on this website have not been evaluated, cleared, or approved
          by the <strong>United States Food and Drug Administration (FDA)</strong>, the European Medicines Agency (EMA), or any
          other medical regulatory body.
        </p>
        <p>
          Heramino compounds are not intended to diagnose, treat, cure, mitigate, or prevent any disease, metabolic disorder, or
          medical condition.
        </p>
      </div>

      <div>
        <h2>3. Qualified Purchaser Warranties</h2>
        <p>
          Sales are restricted to qualified adults (&ge;21 years of age), university researchers, biotech laboratories, and
          contract research organizations (CROs). By placing an order, you confirm that:
        </p>
        <ul>
          <li>You hold the scientific training and institutional authorization needed to handle biochemical reagents safely.</li>
          <li>Your facility maintains proper engineering controls, fume hoods, eyewash stations, and chemical waste disposal.</li>
          <li>You will never repackage, market, or resell Heramino products for personal, consumer, or clinical use.</li>
          <li>You accept full legal responsibility for complying with all biosafety and chemical-handling statutes.</li>
        </ul>
      </div>

      <div>
        <h2>4. Laboratory Handling &amp; Assumption of Risk</h2>
        <p>
          Biochemical reagents carry inherent handling hazards. Storage, reconstitution, and experimental use must be carried out
          strictly by trained staff wearing appropriate <strong>Personal Protective Equipment (PPE)</strong>, including lab coats,
          nitrile gloves, and protective eyewear.
        </p>
        <p>
          The purchaser assumes complete responsibility for safe storage, containment, reconstitution, and regulatory disposal of
          all materials acquired from Heramino.
        </p>
      </div>

      <div>
        <h2>5. Technical Information Is Not Medical Advice</h2>
        <p>
          Nothing published on the Heramino website, in our research articles, on Certificate of Analysis (COA) sheets, or in
          correspondence with our support team constitutes medical, clinical, or dosing advice. Published molecular weights,
          amino acid sequences, and pathway notes are provided strictly for academic and analytical reference.
        </p>
      </div>

      <div>
        <h2>6. Documentation &amp; Compliance Inquiries</h2>
        <p>
          If your institutional biosafety or compliance team requires Safety Data Sheets (SDS) or lot-specific HPLC/MS records,
          please contact us via our <a href="/contact-us">Contact page</a> or email <strong>support@heraminolab.com</strong>.
        </p>
      </div>
    </LegalPageLayout>
  );
}

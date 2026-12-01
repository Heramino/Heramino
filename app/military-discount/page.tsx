import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import MilitaryDiscountSection from "@/components/MilitaryDiscountSection";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Military & Veteran Discount | Heramino";
const DESCRIPTION =
  "Active duty, reserve, and veteran researchers get 30% off with a verified Military ID. Submit your verification to receive a one-time discount code.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/military-discount` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/military-discount`,
    siteName: "Heramino",
    type: "website",
    images: [{ url: `${siteUrl}/assets/heramino-green-lab-hero.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/heramino-green-lab-hero.png`],
  },
};

export default function MilitaryDiscountPage() {
  return (
    // data-clarity-mask is in the INITIAL HTML. The route is now excluded, so a
    // visitor landing here directly is never recorded at all — but the footer,
    // the nav and MilitaryDiscountBanner all link here, and those are
    // client-side navigations that leave an already-running recorder in place.
    // The form below collects a full name, an email and a military/veteran ID,
    // and renders the chosen file's NAME as page text, which Clarity's input
    // masking would not cover. Masked at the root because an excluded route has
    // no recording value left to preserve, so over-masking is the safe side.
    <main
      className="min-h-screen bg-[#FAF6EE] text-[#26211A]"
      style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif" }}
      data-clarity-mask="true"
    >
      {/* Hero — Deep Espresso & Antique Gold Heritage Header */}
      <section className="relative bg-[#0E0A08] text-[#FAF7F2] overflow-hidden pt-28 pb-16 px-6 md:px-12 md:pt-36 lg:px-24 border-b border-[#D2B48C]/20">
        <div
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[560px] h-[360px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, rgba(210,180,140,0.38) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          {/* Wayfinding Breadcrumbs */}
          <div className="flex justify-center mb-6">
            <Breadcrumbs
              theme="dark"
              items={[
                { label: "Home", href: "/" },
                { label: "Military & Veteran Verification" },
              ]}
            />
          </div>

          {/* Antique Gold badge / eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-[#D2B48C]/10 border border-[#D2B48C]/35 text-[#D2B48C] text-[11px] font-semibold uppercase tracking-[0.2em]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Honoring Service · 30% Standing Privilege
          </div>

          <h1
            className="font-normal text-4xl sm:text-5xl md:text-6xl text-[#FAF7F2] leading-[1.1] mb-6"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            Military &amp; Veteran{" "}
            <span className="italic text-[#D2B48C]">Discount</span>
          </h1>

          <p className="text-[#C4B8AD] text-base md:text-lg leading-relaxed font-normal max-w-xl mx-auto">
            Active duty, reserve, and veteran researchers receive 30% off with a
            verified Military ID. Submit a photo of your ID below and our team
            will review it and email you a standing discount code.
          </p>
        </div>
      </section>

      <MilitaryDiscountSection showForm={true} />

      <Footer />
    </main>
  );
}

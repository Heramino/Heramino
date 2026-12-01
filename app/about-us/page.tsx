import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Award, FlaskConical, ShieldCheck } from "lucide-react";
import Footer from "@/components/Footer";
import FAQSection, { type FAQItem } from "@/components/FAQSection";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "About Heramino | Pure Peptide Synthesis for Research Excellence";
const DESCRIPTION =
  "Inside the US facility behind Heramino: automated solid-phase peptide synthesis, independent HPLC and mass spectrometry verification, and a Certificate of Analysis on every batch. RUO.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/about-us` },
  openGraph: {
    title: TITLE,
    description:
      "A US-based synthesis facility, independent HPLC and mass spectrometry verification, and a Certificate of Analysis on every batch. For laboratory research use only.",
    url: `${siteUrl}/about-us`,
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

const ABOUT_FAQS: FAQItem[] = [
  {
    question: "Where are Heramino research peptides synthesized?",
    answer:
      "All Heramino compounds are manufactured in domestic United States laboratory facilities equipped with automated solid-phase peptide synthesis (SPPS) platforms, high-vacuum lyophilization manifolds, and controlled cleanroom environments.",
  },
  {
    question: "What analytical methods verify compound purity and identity?",
    answer:
      "Every batch is verified through reverse-phase High-Performance Liquid Chromatography (RP-HPLC) with photodiode array detection to quantify chemical purity, combined with Electrospray Ionization Mass Spectrometry (ESI-MS) to confirm exact molecular mass against theoretical sequence.",
  },
  {
    question: "Are analytical tests performed in-house or by independent laboratories?",
    answer:
      "To ensure absolute neutrality and objective compliance, analytical verification is performed by accredited third-party analytical laboratories. Every lot report includes spectral chromatograms, raw integration data, and analyst sign-offs.",
  },
  {
    question: "What is your guaranteed analytical purity threshold?",
    answer:
      "We guarantee a minimum purity threshold of ≥99.0% across our catalog. Any synthesis lot failing to reach this analytical purity standard is rejected and never released to researchers.",
  },
  {
    question: "How are vials stored and handled prior to dispatch?",
    answer:
      "Finished lyophilized peptides are hermetically sealed in Type-1 borosilicate glass vials with PTFE-faced butyl stoppers under inert gas, stored at -20°C in cryogenic laboratory freezers, and packed with insulated thermal buffering for outbound shipping.",
  },
  {
    question: "How can researchers verify the Certificate of Analysis (COA)?",
    answer:
      "Each vial features a unique printed lot identifier. Researchers can look up the corresponding batch on our public Certificates repository or download the complete PDF COA containing HPLC purity charts and ESI-MS spectral curves directly from the product page.",
  },
  {
    question: "What regulatory standards govern the use of these compounds?",
    answer:
      "All compounds supplied by Heramino are sold strictly for in-vitro laboratory research and biochemical investigation (RUO). They are not intended for human or veterinary use, clinical diagnostics, pharmaceuticals, cosmetics, or consumer applications.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Heramino",
      alternateName: "Heramino Research",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/heramino-logo.png`,
      },
      description:
        "United States supplier of research-grade peptides produced by solid-phase peptide synthesis and verified by independent HPLC and mass spectrometry analysis, with a Certificate of Analysis on every batch. For laboratory research use only.",
      email: "support@heraminolab.com",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "support@heraminolab.com",
        areaServed: "US",
        availableLanguage: "English",
      },
    },
    {
      "@type": "AboutPage",
      "@id": `${siteUrl}/about-us#webpage`,
      url: `${siteUrl}/about-us`,
      name: TITLE,
      description: DESCRIPTION,
      mainEntity: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-US",
      breadcrumb: { "@id": `${siteUrl}/about-us#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/about-us#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "About Us", item: `${siteUrl}/about-us` },
      ],
    },
  ],
};

const STATS = [
  { value: "10+", label: "Years in Synthesis" },
  { value: "1,000+", label: "Verified Batches" },
  { value: "≥99%", label: "Target HPLC Purity" },
  { value: "99.8%", label: "Batch Consistency" },
];

const CAPABILITIES = [
  {
    icon: FlaskConical,
    accentBg: "#3E5850",
    accentText: "#FAF7F2",
    title: "Automated Synthesis",
    desc: "High-fidelity solid-phase peptide synthesis engineered in domestic US cleanroom facilities.",
  },
  {
    icon: ShieldCheck,
    accentBg: "#EFEAE0",
    accentText: "#9A7B56",
    title: "Independent Testing",
    desc: "Dual RP-HPLC purity quantification and ESI-MS molecular mass verification on every batch.",
  },
  {
    icon: Award,
    accentBg: "#F3EDE3",
    accentText: "#1C1410",
    title: "Cold-Chain Direct",
    desc: "Vacuum-lyophilized borosilicate vials shipped temperature-buffered with lot-matched COAs.",
  },
];

const DIVISIONS = [
  {
    name: "Solid-Phase Synthesis",
    role: "Automated SPPS Core",
    image: "/assets/about/heramino-about-synthesis.jpg",
    tags: ["SPPS", "ISO-7", "US"],
  },
  {
    name: "Analytical Testing",
    role: "RP-HPLC & ESI-MS",
    image: "/assets/about/heramino-about-hplc-banner.jpg",
    tags: ["HPLC", "LC-MS", "COA"],
  },
  {
    name: "Cryo Lyophilization",
    role: "Vacuum Vial Sealing",
    image: "/assets/about/heramino-about-vial-stilllife.jpg",
    tags: ["LYO", "-20°C", "RUO"],
  },
  {
    name: "Cold-Chain Dispatch",
    role: "Batch Traceability",
    image: "/assets/about/heramino-about-coldchain.jpg",
    tags: ["2-8°C", "LOT", "QA"],
  },
];

const PARTNERS = [
  "RP-HPLC Core",
  "ESI-MS Lab",
  "ISO-7 Cleanroom",
  "Third-Party QA",
  "Cryo Lyophilized",
];

export default function AboutUsPage() {
  return (
    <main className="homepage-ondo min-h-screen bg-[#FAF7F2] text-[#1A1715]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ===================================================================== */}
      {/* 1. TOP EDITORIAL HERO CARD (UNIFIED WITH SHOP HERO DESIGN)            */}
      {/* ===================================================================== */}
      <section className="pt-28 sm:pt-32 pb-4 bg-[#FAF7F2]">
        <div className="max-w-7xl lg:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs text-[#8C7B68]"
          >
            <Link href="/" className="hover:text-[#1C1410] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">›</span>
            <span className="text-[#1A1715] font-medium">About Us</span>
          </nav>

          <div
            style={{
              background: "linear-gradient(180deg, #122F1F 0%, #102E1E 58%, #224433 100%)",
              borderColor: "rgba(210, 180, 140, 0.22)",
            }}
            className="relative w-full rounded-[24px] sm:rounded-[32px] border overflow-hidden shadow-[0_24px_60px_rgba(16,46,30,0.18)] min-h-[320px] sm:min-h-[380px] lg:min-h-[430px] flex items-center"
          >
            {/* Right-Weighted Unclipped 16:9 Glassware Image (Mask on exact aspect box = zero seam) */}
            <div className="hidden md:flex absolute inset-y-0 right-0 items-center justify-end pointer-events-none select-none">
              <div
                className="relative h-full aspect-[16/9]"
                style={{
                  maskImage:
                    "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 100%)",
                  WebkitMaskImage:
                    "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 100%)",
                }}
              >
                <Image
                  src="/assets/heramino-green-lab-hero.png"
                  alt="Heramino Green Laboratory Glassware & Molecular Synthesis"
                  fill
                  priority
                  sizes="820px"
                  className="object-contain object-right"
                />
              </div>
            </div>

            {/* Mobile Background */}
            <div className="md:hidden absolute inset-0 pointer-events-none select-none">
              <Image
                src="/assets/heramino-green-lab-hero.png"
                alt="Heramino Green Laboratory Glassware & Molecular Synthesis"
                fill
                priority
                sizes="100vw"
                className="object-cover object-right opacity-45"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(16,46,30,0.92) 0%, rgba(16,46,30,0.65) 100%)",
                }}
              />
            </div>

            {/* Foreground Left Editorial Copy */}
            <div className="relative z-10 w-full md:w-[52%] px-6 sm:px-10 md:px-14 py-10 sm:py-14 flex flex-col gap-4">
              <span
                style={{ borderColor: "rgba(210, 180, 140, 0.28)", color: "#D2B48C" }}
                className="w-fit inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/20 backdrop-blur-md border text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#D2B48C] animate-pulse" />
                US Synthesis &amp; Analytical Excellence
              </span>

              <h1 className="font-editorial-serif text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.04] tracking-[-0.02em]">
                <span style={{ color: "#FAF7F2" }} className="block">
                  About
                </span>
                <span style={{ color: "#D2B48C" }} className="block">
                  Heramino
                </span>
              </h1>

              <p
                style={{ color: "#D8D3C8" }}
                className="text-xs sm:text-sm leading-[1.65] max-w-md font-normal"
              >
                Automated solid-phase peptide synthesis, independent HPLC and mass spectrometry verification, and a Certificate of Analysis on every batch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. "WHO WE ARE" — IMAGE + FLOATING QUOTE CARD + EDITORIAL COPY        */}
      {/* ===================================================================== */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Photo with Slate-Sage Accent Frame & Floating Quote Box */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full max-w-[440px] mx-auto lg:mx-0">
              {/* Decorative Slate-Sage Offset Corner Frame */}
              <div
                aria-hidden="true"
                style={{ backgroundColor: "#3E5850" }}
                className="absolute -bottom-3 -left-3 w-[88%] h-[88%] rounded-[6px] opacity-25"
              />

              {/* Main Lab Still Life (Human-Free) */}
              <div className="relative aspect-[4/4.2] w-full rounded-[6px] overflow-hidden shadow-[0_18px_45px_rgba(28,20,16,0.12)] border border-[#1A1715]/10 bg-white">
                <Image
                  src="/assets/about/heramino-about-vial-stilllife.jpg"
                  alt="Heramino borosilicate glass peptide vial and precision analytical cuvette"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover object-center"
                />
              </div>

              {/* Floating Editorial Quote Card */}
              <div className="relative sm:absolute sm:top-1/2 sm:-translate-y-1/2 sm:-right-8 lg:-right-12 mt-4 sm:mt-0 w-full sm:w-[230px] bg-white border border-[#1A1715]/10 rounded-[6px] p-5 shadow-[0_14px_34px_rgba(28,20,16,0.1)] text-center">
                <p className="font-editorial-serif italic text-sm sm:text-[15px] leading-[1.45] text-[#1A1715]">
                  &ldquo;Precision in synthesis is not a milestone — it is the baseline for every reproducible discovery.&rdquo;
                </p>
                <span className="block mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C7B68]">
                  DR. SARAH MITCHELL
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Who We Are Narrative + 2 Hairline Pillars + CTA */}
          <div className="lg:col-span-6 lg:pl-6">
            <span className="block text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9A7B56] mb-2">
              WHO WE ARE
            </span>
            <h2 className="font-editorial-serif text-3xl sm:text-4xl lg:text-[40px] font-normal text-[#1A1715] leading-[1.12] tracking-tight">
              Science is about precision, not just supply
            </h2>

            <p className="mt-4 text-xs sm:text-sm text-[#5C544D] leading-[1.75]">
              Heramino was founded by analytical chemists and laboratory researchers frustrated by inconsistent commercial peptide standards and opaque third-party testing. Every compound we release is backed by verifiable HPLC and mass spectrometry data.
            </p>

            <div className="mt-6 divide-y divide-[#1A1715]/12 border-t border-b border-[#1A1715]/12">
              <div className="py-4">
                <h3 className="text-xs sm:text-sm font-semibold text-[#1A1715]">
                  Automated Solid-Phase Synthesis
                </h3>
                <p className="mt-1 text-xs text-[#6E655D] leading-[1.65]">
                  Synthesized in controlled US cleanroom environments with vacuum lyophilization for long-term peptide stability.
                </p>
              </div>
              <div className="py-4">
                <h3 className="text-xs sm:text-sm font-semibold text-[#1A1715]">
                  Independent Analytical Audit
                </h3>
                <p className="mt-1 text-xs text-[#6E655D] leading-[1.65]">
                  Every lot is screened by accredited third-party laboratories before receiving its batch-matched Certificate of Analysis.
                </p>
              </div>
            </div>

            <div className="mt-7">
              <Link
                href="/shop"
                style={{ backgroundColor: "#3E5850", color: "#FAF7F2" }}
                className="inline-flex items-center justify-center px-6 py-3 rounded-[4px] text-[11px] font-semibold uppercase tracking-[0.16em] hover:opacity-90 transition-opacity shadow-xs"
              >
                DISCOVER CATALOG
              </Link>
            </div>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* 3. 4-COLUMN HORIZONTAL METRIC STRIP                                   */}
        {/* ===================================================================== */}
        <div className="mt-16 sm:mt-24 pt-10 border-t border-[#1A1715]/10 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#1A1715]/12 text-center">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-4">
              <div className="text-3xl sm:text-4xl font-semibold text-[#3E5850] tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#6E655D]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. FULL-WIDTH DARK LAB BANNER + 3 OVERLAPPING CAPABILITY CARDS        */}
      {/* ===================================================================== */}
      <section className="relative">
        <div className="relative w-full min-h-[380px] sm:min-h-[430px] flex items-center justify-center text-center px-4 sm:px-6 overflow-hidden">
          <Image
            src="/assets/about/heramino-about-hplc-banner.jpg"
            alt="Heramino HPLC analytical instrumentation"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(24, 20, 17, 0.72)" }}
          />

          <div className="relative z-10 max-w-2xl mx-auto pb-10 sm:pb-14">
            <span className="block text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#D2B48C] mb-3">
              GET STARTED
            </span>
            <h2 className="font-editorial-serif text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#FAF7F2] leading-[1.12]">
              Advance your research with our verified compounds
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-[#CFC8C0] leading-[1.7] max-w-xl mx-auto">
              Every vial is engineered for reproducibility and shipped cold-chain direct with full HPLC and mass spectrometry lot documentation.
            </p>
            <div className="mt-7">
              <Link
                href="/certificates"
                style={{ backgroundColor: "#3E5850", color: "#FAF7F2" }}
                className="inline-flex items-center justify-center px-7 py-3 rounded-[4px] text-[11px] font-semibold uppercase tracking-[0.16em] hover:opacity-90 transition-opacity shadow-sm"
              >
                VIEW CERTIFICATES
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Overlapping Capability Cards */}
        <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 sm:-mt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="bg-white rounded-[6px] border border-[#1A1715]/10 p-6 shadow-[0_14px_34px_rgba(28,20,16,0.08)] flex items-start gap-4"
                >
                  <div
                    style={{ backgroundColor: cap.accentBg, color: cap.accentText }}
                    className="w-11 h-11 rounded-[4px] flex items-center justify-center shrink-0"
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#1A1715]">{cap.title}</h3>
                    <p className="mt-1.5 text-xs text-[#6E655D] leading-[1.6]">{cap.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. "OUR DIVISIONS" — 4-COLUMN HUMAN-FREE LAB INFRASTRUCTURE GRID      */}
      {/* ===================================================================== */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-14">
          <span className="block text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9A7B56] mb-2">
            LABORATORY DIVISIONS
          </span>
          <h2 className="font-editorial-serif text-3xl sm:text-4xl font-normal text-[#1A1715] leading-[1.15]">
            Built around precision because your research demands it
          </h2>
          <div className="w-10 h-px bg-[#3E5850]/50 mx-auto mt-5" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {DIVISIONS.map((division) => (
            <div
              key={division.name}
              className="bg-white rounded-[6px] border border-[#1A1715]/10 overflow-hidden shadow-[0_8px_24px_rgba(28,20,16,0.05)] flex flex-col text-center"
            >
              <div className="relative w-full aspect-[4/4.4] bg-[#EFEAE0]">
                <Image
                  src={division.image}
                  alt={division.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold text-[#1A1715]">
                    {division.name}
                  </h3>
                  <p className="text-[11px] text-[#6E655D] mt-0.5">{division.role}</p>
                </div>
                <div className="mt-3.5 flex items-center justify-center gap-1.5">
                  {division.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-[3px] bg-[#FAF7F2] border border-[#1A1715]/10 text-[9.5px] font-semibold text-[#8C7B68] tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ===================================================================== */}
        {/* 6. ANALYTICAL STANDARDS & LAB PARTNERS ROW                            */}
        {/* ===================================================================== */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-[#1A1715]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="text-xs sm:text-sm font-semibold text-[#1A1715] max-w-[200px] leading-snug">
            Our Analytical Standards &amp; Facilities:
          </div>
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            {PARTNERS.map((partner) => (
              <div
                key={partner}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#8C7B68]"
              >
                <span className="w-2 h-2 rounded-full bg-[#3E5850]/60" />
                <span>{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. UNIFIED FAQ & FOOTER (SAME DESIGN ACROSS ALL PAGES)                */}
      {/* ===================================================================== */}
      <FAQSection
        title={
          <>
            ABOUT US FAQ,
            <br />
            ANSWERED CLEARLY
          </>
        }
        faqs={ABOUT_FAQS}
        className="pb-28 sm:pb-36"
      />

      <Footer giantText="Heramino" brandTitle="Heramino" scrollReveal={true} />
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import FaqHubClient from "@/components/faq/FaqHubClient";
import TrustMarqueeStrip from "@/components/TrustMarqueeStrip";
import { ALL_VISIBLE_FAQS } from "@/lib/faqHubData";
import { siteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Heramino",
  description:
    "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from Heramino.",
  alternates: {
    canonical: `${siteUrl}/faq`,
  },
  openGraph: {
    title: "Frequently Asked Questions | Heramino",
    description:
      "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from Heramino.",
    url: `${siteUrl}/faq`,
    siteName: "Heramino",
    type: "website",
    images: [
      {
        url: `${siteUrl}/assets/heramino-hero-vials-espresso.jpg`,
        width: 1200,
        height: 630,
        alt: "Frequently Asked Questions | Heramino",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions | Heramino",
    description:
      "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from Heramino.",
    images: [`${siteUrl}/assets/heramino-hero-vials-espresso.jpg`],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Heramino",
      alternateName: "Heramino Research",
      url: `${siteUrl}/`,
      email: "support@heraminolab.com",
      address: {
        "@type": "PostalAddress",
        addressCountry: "US",
      },
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "Heramino",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/faq#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "FAQ",
          item: `${siteUrl}/faq`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/faq#webpage`,
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      name: "Frequently Asked Questions | Heramino",
      description:
        "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from Heramino.",
      inLanguage: "en-US",
      mainEntity: ALL_VISIBLE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.plainAnswer,
        },
      })),
    },
  ],
};

const RESEARCH_STANDARDS = [
  {
    title: "Solid-Phase Synthesis",
    image: "/assets/about/heramino-about-synthesis.jpg",
  },
  {
    title: "Analytical HPLC & MS",
    image: "/assets/about/heramino-about-hplc-banner.jpg",
  },
  {
    title: "Cryo Lyophilization",
    image: "/assets/about/heramino-about-vial-stilllife.jpg",
  },
  {
    title: "Cold-Chain Dispatch",
    image: "/assets/about/heramino-about-coldchain.jpg",
  },
];

export default function FaqPage() {
  return (
    <main className="homepage-ondo min-h-screen bg-white text-[#1A1715]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      {/* ===================================================================== */}
      {/* 1. SOFT MISTY EDITORIAL HERO (MATCHING REFERENCE)                     */}
      {/* ===================================================================== */}
      <section className="relative overflow-hidden pt-32 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 text-center bg-[#FAF7F2]">
        <div className="absolute inset-0 pointer-events-none select-none">
          <Image
            src="/assets/heramino-green-lab-hero.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(250,247,242,0.72) 0%, rgba(250,247,242,0.82) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <h1 className="font-editorial-serif text-4xl sm:text-5xl lg:text-[54px] font-normal uppercase tracking-[0.04em] text-[#1A1715] leading-[1.08]">
            FREQUENTLY ASKED
            <span className="block italic">QUESTIONS</span>
          </h1>

          <div className="mt-6">
            <Link
              href="/contact-us"
              style={{ backgroundColor: "#3E5850", color: "#FAF7F2" }}
              className="inline-flex items-center justify-center px-8 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.18em] hover:opacity-90 transition-opacity shadow-xs"
            >
              CONTACT
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. SLATE-SAGE TRUST MARQUEE STRIP + MINIMALIST HAIRLINE FAQ LIST      */}
      {/* ===================================================================== */}
      <TrustMarqueeStrip />
      <div className="bg-white py-14 sm:py-20">
        <FaqHubClient />
      </div>

      {/* ===================================================================== */}
      {/* 3. WARM SAND POLICY CALLOUT BAND (MATCHING CANCELLATION POLICIES)     */}
      {/* ===================================================================== */}
      <section
        style={{ backgroundColor: "#DDD3C4" }}
        className="w-full py-12 sm:py-16 px-4 sm:px-6"
      >
        <div className="max-w-7xl lg:max-w-[1400px] mx-auto px-0 sm:px-2 lg:px-4">
          <h2 className="font-editorial-serif text-2xl sm:text-3xl font-normal text-[#1A1715] mb-3">
            Order &amp; Research Use Policies
          </h2>
          <p className="text-xs sm:text-sm text-[#4A433D] leading-[1.75]">
            All Heramino compounds are supplied exclusively for <em>in-vitro</em> laboratory research and analytical calibration (RUO). Orders ship cold-chain direct within 1–3 business days; unopened vials qualify for a 14-day RMA, and damaged parcels are replaced free within 7 days. See our{" "}
            <Link href="/refund-policy" className="underline font-semibold text-[#1C1410]">
              Refund Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms-and-conditions" className="underline font-semibold text-[#1C1410]">
              Terms &amp; Conditions
            </Link>{" "}
            for full details.
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. SLATE-SAGE 4-COLUMN "RESEARCH STANDARDS" BAND (WITH LINE DROPS)    */}
      {/* ===================================================================== */}
      <section
        style={{ backgroundColor: "#3E5850", color: "#FAF7F2" }}
        className="w-full pt-14 sm:pt-20 pb-32 sm:pb-40 px-4 sm:px-6 text-center"
      >
        <div className="max-w-7xl lg:max-w-[1400px] mx-auto px-0 sm:px-2 lg:px-4">
          <h2 className="font-editorial-serif text-2xl sm:text-3xl font-normal text-[#FAF7F2] mb-10 sm:mb-12">
            Research Standards
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {RESEARCH_STANDARDS.map((item) => (
              <div key={item.title} className="flex flex-col items-center">
                <div className="relative w-full aspect-square border border-[#FAF7F2]/60 overflow-hidden bg-[#2B3E38]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="w-px h-7 bg-[#FAF7F2]/55" aria-hidden="true" />
                <span className="font-editorial-serif italic text-base sm:text-lg text-[#FAF7F2] mt-1 leading-snug">
                  {item.title}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 sm:mt-12">
            <Link
              href="/shop"
              style={{ backgroundColor: "#FAF7F2", color: "#1C1410" }}
              className="inline-flex items-center justify-center px-7 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.16em] hover:bg-white transition-colors shadow-sm"
            >
              EXPLORE MORE
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. UNIFIED HERAMINO FOOTER                                            */}
      {/* ===================================================================== */}
      <Footer giantText="Heramino" brandTitle="Heramino" scrollReveal={true} />
    </main>
  );
}

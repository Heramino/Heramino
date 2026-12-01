import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import ScrollToTopButton from "@/components/contact/ScrollToTopButton";
import { siteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "Contacts | Heramino",
  description:
    "We are always ready to help you and answer your questions. Get in touch with Heramino's peptide research support team for technical inquiries, institutional quotes, or order support.",
  alternates: {
    canonical: `${siteUrl}/contact-us`,
  },
  openGraph: {
    title: "Contacts | Heramino",
    description:
      "We are always ready to help you and answer your questions. Get in touch with our peptide research support team.",
    url: `${siteUrl}/contact-us`,
    siteName: "Heramino",
    type: "website",
    images: [{ url: `${siteUrl}/assets/heramino-contact-connections.png` }],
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
      url: siteUrl,
      email: "support@heraminolab.com",
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "support@heraminolab.com",
          areaServed: "US",
          availableLanguage: "English",
        },
      ],
    },
    {
      "@type": "ContactPage",
      "@id": `${siteUrl}/contact-us#webpage`,
      url: `${siteUrl}/contact-us`,
      name: "Contacts | Heramino",
      description:
        "We are always ready to help you and answer your questions. Contact our laboratory support specialists.",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
    },
  ],
};

export default function ContactUsPage() {
  return (
    <main
      className="min-h-screen bg-[#FAF7F2] text-[#1C1410] relative"
      style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      {/* Floating Scroll-to-Top Button */}
      <ScrollToTopButton />

      {/* ========================================================================= */}
      {/* 1. ARCHITECTURAL DARK ESPRESSO HERO                                       */}
      {/* ========================================================================= */}
      <section className="relative bg-[#0E0A08] text-[#FAF7F2] pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20 border-b border-[#D2B48C]/15 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-28 right-0 w-[520px] h-[520px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, rgba(210,180,140,0.35) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-8">
            <Breadcrumbs
              theme="dark"
              items={[
                { label: "Home", href: "/" },
                { label: "Contact Us" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-8 bg-[#D2B48C]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D2B48C]">
                  Laboratory Concierge
                </span>
              </div>

              <h1
                className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#FAF7F2] leading-[1.08] mb-6"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                Research Support &amp;{" "}
                <span className="italic text-[#D2B48C]">Direct Inquiries</span>
              </h1>

              <p className="text-sm sm:text-base text-[#C4B8AD] leading-relaxed max-w-xl mb-8">
                Connect directly with our analytical specialists for batch Certificates of Analysis,
                cold-chain logistics, and institutional peptide synthesis inquiries.
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-[#D2B48C]/15 text-xs text-[#A89C91]">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#D2B48C] mb-1">
                    Response SLA
                  </span>
                  <span className="text-[#FAF7F2] font-medium">Within 24 Business Hours</span>
                </div>
                <span className="hidden sm:block h-7 w-px bg-[#D2B48C]/20" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#D2B48C] mb-1">
                    Facility Hours
                  </span>
                  <span className="text-[#FAF7F2] font-medium">Mon–Fri · 08:00–17:00 PST</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-[#D2B48C]/20 shadow-2xl bg-[#16110E]">
                <Image
                  src="/assets/heramino-contact-connections.png"
                  alt="Heramino biotech laboratory support and research connections"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A08]/80 via-[#0E0A08]/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl bg-[#0E0A08]/85 backdrop-blur-md border border-[#D2B48C]/25 px-4 py-3">
                  <div>
                    <p className="text-xs text-[#FAF7F2] font-medium">
                      Analytical &amp; Fulfillment Desk
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#D2B48C]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3E5850]" />
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. HAIRLINE CONTACT LEDGER + DARK ESPRESSO CONCIERGE FORM                 */}
      {/* ========================================================================= */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Intro & Hairline-Divided Channels (6 cols) */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-6 bg-[#9A7B56]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A7B56]">
                Direct Channels
              </span>
            </div>

            <h2
              className="text-3xl sm:text-4xl md:text-[46px] font-normal tracking-tight text-[#1C1410] leading-[1.12] mb-5"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              We are ready to assist your{" "}
              <span className="italic text-[#9A7B56]">laboratory</span>
            </h2>

            <p className="text-sm text-[#5C534A] leading-relaxed max-w-lg mb-10">
              Whether you are planning analytical research protocols, requesting lot-specific
              Certificates of Analysis, or coordinating institutional peptide synthesis, our
              laboratory team is available to assist.
            </p>

            {/* Hairline-divided 4-row Contact Ledger */}
            <div className="divide-y divide-[#E4DDD3] border-y border-[#E4DDD3]">
              <div className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56]">
                  01 / Email
                </span>
                <a
                  href="mailto:support@heraminolab.com"
                  className="text-sm text-[#1C1410] font-medium hover:text-[#9A7B56] transition-colors underline decoration-[#D2B48C]/60 underline-offset-4"
                >
                  support@heraminolab.com
                </a>
              </div>

              <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56]">
                  02 / Social Network
                </span>
                <div className="flex items-center gap-4 text-[#5C534A]">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1C1410] transition-colors"
                    aria-label="Facebook"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1C1410] transition-colors"
                    aria-label="X (Twitter)"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1C1410] transition-colors"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1C1410] transition-colors"
                    aria-label="YouTube"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Deep Espresso Concierge Form Card (6 cols) */}
          <div className="lg:col-span-6">
            <div className="bg-[#16110E] text-[#FAF7F2] rounded-2xl p-7 sm:p-10 md:p-12 border border-[#D2B48C]/20 shadow-xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D2B48C] block mb-2">
                Send a Dispatch
              </span>
              <h3
                className="text-3xl sm:text-4xl font-normal tracking-tight text-[#FAF7F2] mb-2"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                Get in Touch
              </h3>
              <p className="text-xs sm:text-sm text-[#A89C91] mb-8 leading-relaxed">
                Define your goals and identify areas where our peptide specialists can assist your research.
              </p>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. FOOTER                                                                 */}
      {/* ========================================================================= */}
      <Footer />
    </main>
  );
}

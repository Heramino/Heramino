"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, ShieldAlert } from "lucide-react";
import Footer from "@/components/Footer";

const LEGAL_TABS = [
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Medical Disclaimer", href: "/medical-disclaimer" },
];

export default function LegalPageLayout({
  eyebrow,
  title,
  intro,
  lastUpdated,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  lastUpdated?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <main className="homepage-ondo min-h-screen bg-[#FAF7F2] text-[#1A1715]">
      {/* ========================================================= */}
      {/* 1. DARK GLOWING HEADER BAND (MATCHING REFERENCE)          */}
      {/* ========================================================= */}
      <section
        style={{
          background:
            "linear-gradient(180deg, #0E0A08 0%, #141917 55%, #1E382F 86%, #2B4E42 100%)",
        }}
        className="relative pt-36 sm:pt-44 pb-16 sm:pb-20 px-4 sm:px-6 text-center overflow-hidden"
      >
        {/* Soft Bottom Ambient Slate-Sage Horizon Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-24 h-56 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse 65% 60% at 50% 100%, rgba(110, 155, 138, 0.45) 0%, rgba(43, 78, 66, 0) 75%)",
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="inline-block text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#D2B48C] mb-3">
            {eyebrow || "Legal & Compliance"}
          </span>

          <h1 className="font-editorial-serif text-4xl sm:text-5xl lg:text-[54px] font-normal text-[#FAF7F2] tracking-tight leading-[1.08]">
            {title}
          </h1>

          {lastUpdated && (
            <p className="mt-3 text-xs sm:text-[13px] text-[#CFC8C0] font-normal">
              Last updated on {lastUpdated}
            </p>
          )}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. SUB-NAVIGATION POLICY SWITCHER                         */}
      {/* ========================================================= */}
      <nav
        aria-label="Legal documents navigation"
        className="sticky top-16 sm:top-20 lg:top-[68px] z-20 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#1A1715]/10 px-4 sm:px-6 py-3 overflow-x-auto no-scrollbar"
      >
        <div className="max-w-4xl mx-auto flex items-center justify-start sm:justify-center gap-2">
          {LEGAL_TABS.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-[#1C1410] text-[#FAF7F2] shadow-2xs"
                    : "bg-transparent text-[#6E655D] hover:text-[#1C1410] hover:bg-[#EFEAE0]"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* ========================================================= */}
      {/* 3. CLEAN EDITORIAL DOCUMENT BODY (MATCHING REFERENCE)     */}
      {/* ========================================================= */}
      <section className="bg-white py-14 sm:py-20 pb-28 sm:pb-36 px-4 sm:px-6 md:px-12">
        <div className="max-w-3xl lg:max-w-4xl mx-auto">
          {intro && (
            <p className="text-sm sm:text-[15px] text-[#4A433D] leading-[1.75] mb-10 pb-8 border-b border-[#1A1715]/10">
              {intro}
            </p>
          )}

          <div className="prose max-w-none space-y-7 prose-headings:font-editorial-serif prose-headings:font-normal prose-headings:text-[#1A1715] prose-headings:tracking-tight prose-h2:text-2xl sm:prose-h2:text-[32px] prose-h2:mt-10 first:prose-h2:mt-0 prose-h2:mb-3 prose-h3:font-sans prose-h3:text-base sm:prose-h3:text-lg prose-h3:font-semibold prose-h3:text-[#1C1410] prose-p:text-[#4A433D] prose-p:leading-[1.75] prose-p:text-xs sm:prose-p:text-sm prose-li:text-[#4A433D] prose-li:text-xs sm:prose-li:text-sm prose-li:leading-[1.7] prose-strong:text-[#1A1715] prose-strong:font-semibold prose-a:text-[#3E5850] prose-a:font-semibold prose-a:underline underline-offset-2 hover:prose-a:text-[#1C1410]">
            {children}
          </div>

          {/* Institutional Support Callout */}
          <div className="mt-14 pt-8 border-t border-[#1A1715]/10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#FAF7F2] rounded-[12px] p-6 border border-[#1A1715]/10">
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-[#1A1715] flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#9A7B56]" />
                  <span>Compliance &amp; Laboratory Support Inquiries</span>
                </h4>
                <p className="text-xs text-[#6E655D] mt-1">
                  Questions regarding analytical documentation, COA verification, or institutional accounts?
                </p>
              </div>
              <Link
                href="/contact-us"
                style={{ backgroundColor: "#1C1410", color: "#FAF7F2" }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity shrink-0"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact Team</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer giantText="Heramino" brandTitle="Heramino" scrollReveal={true} />
    </main>
  );
}

"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface FooterProps {
  giantText?: string;
  brandTitle?: string;
  scrollReveal?: boolean;
  bridgeTitle?: React.ReactNode;
  bridgeSubtitle?: string;
}

export default function Footer({
  giantText = "Heramino",
  brandTitle = "Heramino",
  scrollReveal = false,
  bridgeTitle,
  bridgeSubtitle,
}: FooterProps = {}) {
  const brand = brandTitle || "Heramino";
  const wordmark = (giantText || brand).toUpperCase();

  const containerRef = useRef<HTMLDivElement>(null);
  const ctaCardRef = useRef<HTMLDivElement>(null);
  const mainFooterRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!scrollReveal || !containerRef.current) return;

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      if (ctaCardRef.current) {
        tl.fromTo(
          ctaCardRef.current,
          { y: 20, opacity: 0.85 },
          { y: 0, opacity: 1, ease: "power2.out", duration: 0.8 },
          0
        );
      }

      if (watermarkRef.current) {
        tl.fromTo(
          watermarkRef.current,
          { y: 18, opacity: 0.6 },
          { y: 0, opacity: 1, ease: "power3.out", duration: 1 },
          0.05
        );
      }

      if (mainFooterRef.current) {
        tl.fromTo(
          mainFooterRef.current,
          { y: 20, opacity: 0.9 },
          { y: 0, opacity: 1, ease: "power2.out", duration: 0.9 },
          0.1
        );
      }
    },
    { scope: containerRef, dependencies: [scrollReveal] }
  );

  return (
    <footer
      ref={containerRef}
      id="footer"
      className="heramino-shared-chrome relative z-20 w-full bg-[#FAF7F2] pt-24 sm:pt-28 text-white font-sans overflow-visible"
    >
      <div className="w-full bg-[#0F1113] rounded-t-[28px] sm:rounded-t-[40px] border-t border-transparent overflow-visible">
        <div className="w-full max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-16 pt-[1px] pb-10 sm:pb-12">
        {/* ========================================================= */}
        {/* BRIDGE CARD: STRADDLING CONTACT US & FOOTER               */}
        {/* ========================================================= */}
        <section
          ref={ctaCardRef}
          aria-label="Heramino Research Standards"
          style={{ borderColor: "rgba(26, 23, 21, 0.1)" }}
          className="relative z-30 -mt-24 sm:-mt-28 mx-auto w-full max-w-5xl rounded-[24px] sm:rounded-[30px] bg-white border px-6 sm:px-12 py-10 sm:py-12 text-center flex flex-col items-center justify-center shadow-[0_24px_60px_rgba(0,0,0,0.22)] will-change-transform"
        >
          <h2
            style={{ color: "#1A1715" }}
            className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal tracking-tight leading-[1.15] max-w-xl"
          >
            {bridgeTitle ?? (
              <>
                Turn your research into
                <br />
                clarity with Heramino
              </>
            )}
          </h2>
          <p
            style={{ color: "#5C544D" }}
            className="mt-4 text-sm sm:text-base font-normal leading-relaxed max-w-xl"
          >
            {bridgeSubtitle ??
              "Verified HPLC & Mass Spectrometry analytical testing on every peptide batch — fast cold-chain shipping, lot-matched COAs, and dedicated support."}
          </p>

          {/* Subtle Trust / Verification Marks */}
          <div
            style={{ color: "#1A1715" }}
            className="mt-7 flex flex-wrap items-center justify-center gap-6 sm:gap-9 text-xs sm:text-sm font-semibold tracking-wide"
          >
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#9A7B56]" />
              <span>HPLC ≥99%</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rotate-45 bg-[#9A7B56]" />
              <span>LC-MS Verified</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-xs bg-[#9A7B56]" />
              <span>Cold-Chain 2–8°C</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full border border-[#9A7B56]" />
              <span>RUO Certified</span>
            </span>
          </div>
        </section>

        {/* ========================================================= */}
        {/* MIDDLE GIANT FADED WORDMARK WATERMARK                     */}
        {/* ========================================================= */}
        <div
          ref={watermarkRef}
          aria-hidden="true"
          className="w-full py-8 sm:py-10 md:py-12 flex justify-center items-center select-none pointer-events-none overflow-hidden will-change-transform"
        >
          <span
            className="block w-full font-sans font-black uppercase tracking-[0.12em] sm:tracking-[0.16em] leading-[0.9] text-center whitespace-nowrap text-[11vw] sm:text-[11.5vw] lg:text-[12vw] 2xl:text-[190px]"
            style={{
              color: "rgba(210, 180, 140, 0.14)",
              maskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.35) 75%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.35) 75%, rgba(0,0,0,0) 100%)",
            }}
          >
            {wordmark}
          </span>
        </div>

        {/* ========================================================= */}
        {/* BOTTOM BRAND + 4 NAVIGATION COLUMNS                       */}
        {/* ========================================================= */}
        <div
          ref={mainFooterRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-2 will-change-transform"
        >
          {/* Brand Logo & Description (Span 4) */}
          <div className="lg:col-span-4 flex flex-col justify-start space-y-4">
            <Link
              href="/"
              className="inline-flex items-center w-fit transition-opacity hover:opacity-85"
              aria-label="Heramino — Home"
            >
              <Image
                src="/email/logo.png"
                alt="Heramino"
                width={150}
                height={95}
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-neutral-300 leading-relaxed max-w-sm">
              Heramino supplies USA-synthesised research peptides verified by reverse-phase HPLC and mass spectrometry with lot-specific Certificates of Analysis.
            </p>
          </div>

          {/* Navigation Columns (Span 8, 4 Columns) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Column 1: Categories */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">
                Categories
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/shop" className="text-neutral-400 hover:text-white transition-colors">
                    GLP-1 Analogs
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="text-neutral-400 hover:text-white transition-colors">
                    Recovery Peptides
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="text-neutral-400 hover:text-white transition-colors">
                    Longevity
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="text-neutral-400 hover:text-white transition-colors">
                    Secretagogues
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Resources */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">
                Resources
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/certificates" className="text-neutral-400 hover:text-white transition-colors">
                    Certificates of Analysis
                  </Link>
                </li>
                <li>
                  <Link href="/peptide-calculator" className="text-neutral-400 hover:text-white transition-colors">
                    Peptide Calculator
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-neutral-400 hover:text-white transition-colors">
                    Research Blog
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-neutral-400 hover:text-white transition-colors">
                    FAQ&apos;s
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Pages */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">
                Pages
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/" className="text-neutral-400 hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="text-neutral-400 hover:text-white transition-colors">
                    Shop
                  </Link>
                </li>
                <li>
                  <Link href="/about-us" className="text-neutral-400 hover:text-white transition-colors">
                    About us
                  </Link>
                </li>
                <li>
                  <Link href="/contact-us" className="text-neutral-400 hover:text-white transition-colors">
                    Contact us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/affiliates" className="text-neutral-400 hover:text-white transition-colors">
                    Partner Program
                  </Link>
                </li>
                <li>
                  <Link href="/military-discount" className="text-neutral-400 hover:text-white transition-colors">
                    Military Discount
                  </Link>
                </li>
                <li>
                  <Link href="/shipping-policy" className="text-neutral-400 hover:text-white transition-colors">
                    Delivery information
                  </Link>
                </li>
                <li>
                  <Link href="/account" className="text-neutral-400 hover:text-white transition-colors">
                    Account Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* BOTTOM LEGAL LINKS & COPYRIGHT ROW                        */}
        {/* ========================================================= */}
        <div className="mt-12 sm:mt-14 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-[13px] text-neutral-400">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-neutral-600">·</span>
            <Link href="/refund-policy" className="hover:text-white transition-colors">
              Returns and refunds
            </Link>
            <span className="text-neutral-600">·</span>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms and conditions
            </Link>
            <span className="text-neutral-600">·</span>
            <Link href="/medical-disclaimer" className="hover:text-white transition-colors">
              Medical Disclaimer
            </Link>
          </div>

          <div className="text-neutral-500">
            Heramino &copy; {new Date().getFullYear()} · For Laboratory Research Use Only · Designed by{" "}
            <span className="text-neutral-300 font-medium">Belk Digital</span>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { motion } from "framer-motion";

const TRUST_ITEMS = [
  "≥99% HPLC Purity",
  "Lot-Specific COAs",
  "Cold-Chain 2–8°C",
  "USA-Synthesised",
  "Same-Day Dispatch",
  "24/7 Lab Support",
];

/**
 * Shared slate-sage marquee trust strip rendered directly above FAQ sections across the site.
 */
export default function TrustMarqueeStrip() {
  return (
    <section
      aria-label="Heramino Laboratory Standards"
      data-motion-owner="true"
      style={{
        backgroundColor: "#3E5850",
        borderColor: "rgba(245, 241, 235, 0.16)",
      }}
      className="heramino-shared-chrome relative w-full py-4 sm:py-5 border-y overflow-hidden select-none"
    >
      {/* Left & Right Soft Edge Fades */}
      <div
        aria-hidden="true"
        style={{
          background: "linear-gradient(90deg, #3E5850 0%, rgba(62, 88, 80, 0) 100%)",
        }}
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10"
      />
      <div
        aria-hidden="true"
        style={{
          background: "linear-gradient(270deg, #3E5850 0%, rgba(62, 88, 80, 0) 100%)",
        }}
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10"
      />

      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="flex w-max items-center will-change-transform"
      >
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            style={{ color: "#F5F1EB" }}
            className="flex items-center gap-7 sm:gap-9 mx-4 font-serif text-base sm:text-lg font-normal tracking-wide shrink-0 whitespace-nowrap"
          >
            {TRUST_ITEMS.map((item) => (
              <span key={item} className="contents">
                <span>{item}</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="#F5F1EB"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path d="M12 2 Q12 12 22 12 Q12 12 12 22 Q12 12 2 12 Q12 12 12 2 Z" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </section>
  );
}

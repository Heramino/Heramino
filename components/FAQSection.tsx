"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { DEFAULT_FAQS } from "@/lib/defaultFaqs";
import TrustMarqueeStrip from "@/components/TrustMarqueeStrip";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  id?: string;
  badgeText?: string;
  title?: React.ReactNode;
  subtitle?: string;
  faqs?: FAQItem[];
  showCallout?: boolean;
  calloutTitle?: string;
  calloutText?: string;
  calloutButtonText?: string;
  calloutButtonLink?: string;
  className?: string;
  showMarqueeStrip?: boolean;
}

export default function FAQSection({
  id = "faq-section",
  title,
  subtitle = "Find straightforward information about our products, testing, documentation, ordering, and research-only policies.",
  faqs = DEFAULT_FAQS,
  className = "",
  showMarqueeStrip = true,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <>
      {showMarqueeStrip && <TrustMarqueeStrip />}
      <section
        id={id}
        style={{
          backgroundColor: "#FAF7F2",
          borderColor: "rgba(26, 23, 21, 0.1)",
        }}
        className={`heramino-shared-chrome relative z-20 py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 border-t overflow-hidden ${className}`}
      >
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Column: Editorial Heading & Subtitle */}
        <div className="lg:col-span-5">
          <h2
            style={{ color: "#1A1715" }}
            className="font-sans font-light uppercase text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] tracking-[0.02em]"
          >
            {title ?? (
              <>
                QUESTIONS,
                <br />
                ANSWERED CLEARLY
              </>
            )}
          </h2>

          {subtitle && (
            <p
              style={{ color: "#6E655D" }}
              className="mt-4 text-xs sm:text-sm leading-[1.65] max-w-sm font-normal"
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Right Column: Minimalist Hairline-Divided Accordion */}
        <div
          style={{ borderColor: "rgba(26, 23, 21, 0.12)" }}
          className="lg:col-span-7 border-t border-b divide-y divide-[#1A1715]/12"
        >
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left py-5 sm:py-6 flex items-center justify-between gap-6 cursor-pointer focus:outline-none group"
                >
                  <span
                    style={{ color: "#1A1715" }}
                    className="text-sm sm:text-[15px] font-medium leading-snug group-hover:opacity-75 transition-opacity"
                  >
                    {item.question}
                  </span>

                  <Plus
                    style={{ color: "#9A7B56" }}
                    className={`w-4 h-4 shrink-0 stroke-[1.75] transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden min-h-0">
                    <div
                      style={{
                        color: "#5C544D",
                        fontFamily: "var(--font-opensans), system-ui, sans-serif",
                      }}
                      className="pb-6 pr-8 text-[13px] sm:text-[14.5px] leading-[1.7] font-normal"
                    >
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
    </>
  );
}

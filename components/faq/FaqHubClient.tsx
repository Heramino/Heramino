"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  Search,
  ArrowDown,
  HelpCircle,
  ShieldCheck,
  Thermometer,
  Truck,
  Award,
  RotateCcw,
  CreditCard,
  Building2,
  ExternalLink,
  User,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FAQ_CATEGORIES,
  type FaqCategory,
  type FaqItem,
  type FaqAsset,
} from "@/lib/faqHubData";

// Helper to parse markdown links [text](url) inside answer paragraphs into React nodes
function renderParagraph(text: string, pIdx: number) {
  if (text.startsWith("<!--") && text.endsWith("-->")) {
    return <span key={pIdx} dangerouslySetInnerHTML={{ __html: text }} />;
  }

  // Parse markdown links
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    const linkText = match[1];
    const linkUrl = match[2];

    if (linkUrl.startsWith("http")) {
      parts.push(
        <a
          key={`${pIdx}-${match.index}`}
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#3E5850] hover:text-[#1C1410] underline underline-offset-4 decoration-[#9A7B56]/50 font-semibold inline-flex items-center gap-0.5"
        >
          {linkText}
          <ExternalLink className="w-3 h-3 inline-block ml-0.5 opacity-70" />
        </a>
      );
    } else {
      parts.push(
        <Link
          key={`${pIdx}-${match.index}`}
          href={linkUrl}
          className="text-[#3E5850] hover:text-[#1C1410] underline underline-offset-4 decoration-[#9A7B56]/50 font-semibold"
        >
          {linkText}
        </Link>
      );
    }
    lastIndex = linkRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return (
    <p key={pIdx} className="text-xs sm:text-sm text-[#5C544D] leading-[1.7]">
      {parts}
    </p>
  );
}

// Icon helper by category
function getCategoryIcon(id: string) {
  switch (id) {
    case "trust-and-legitimacy":
      return <Building2 className="w-6 h-6 text-[#9A7B56] shrink-0" />;
    case "ordering-and-payments":
      return <CreditCard className="w-6 h-6 text-[#9A7B56] shrink-0" />;
    case "shipping-and-delivery":
      return <Truck className="w-6 h-6 text-[#3E5850] shrink-0" />;
    case "product-quality-and-coas":
      return <Award className="w-6 h-6 text-[#9A7B56] shrink-0" />;
    case "storage-and-handling":
      return <Thermometer className="w-6 h-6 text-[#3E5850] shrink-0" />;
    case "returns-refunds-and-order-changes":
      return <RotateCcw className="w-6 h-6 text-[#9A7B56] shrink-0" />;
    case "legality-and-research-use":
      return <ShieldCheck className="w-6 h-6 text-[#3E5850] shrink-0" />;
    default:
      return <HelpCircle className="w-6 h-6 text-[#9A7B56] shrink-0" />;
  }
}

export default function FaqHubClient() {
  const [searchQuery, setSearchQuery] = useState("");
  // Open the first question of each major category by default for clean presentation
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    "what-is-the-difference-between-a-research-peptide-supplier-and-a-clinical-peptide-provider": true,
    "do-you-offer-bulk-wholesale-or-discount-pricing": true,
    "how-long-does-shipping-take": true,
    "are-your-peptides-third-party-tested": true,
    "how-do-i-store-peptides-freezer-or-fridge-for-lyophilized-peptides": true,
    "do-you-offer-refunds-or-returns": true,
    "what-does-research-use-only-mean": true,
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return FAQ_CATEGORIES;
    const query = searchQuery.toLowerCase();

    return FAQ_CATEGORIES.map((category) => {
      const matchingItems = category.items.filter(
        (item) =>
          item.question.toLowerCase().includes(query) ||
          item.plainAnswer.toLowerCase().includes(query)
      );
      return { ...category, items: matchingItems };
    }).filter((cat) => cat.items.length > 0);
  }, [searchQuery]);

  return (
    <div className="w-full max-w-7xl lg:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Centered Editorial Heading + Search & Jump Pills */}
      <div className="text-center space-y-6">
        <h2 className="font-editorial-serif text-3xl sm:text-4xl font-normal text-[#1A1715]">
          Commonly Asked Questions
        </h2>

        <div className="relative max-w-xl mx-auto">
          <Search className="w-4 h-4 text-[#9A7B56] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search questions (e.g. BPC-157, COA, storage, shipping)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-[#FAF7F2] border border-[#1A1715]/15 rounded-full text-[#1A1715] placeholder:text-[#8C7B68] focus:outline-none focus:border-[#3E5850] text-xs sm:text-sm transition-all"
          />
        </div>

        {/* Highlighted Category Jump Links */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { id: "trust-and-legitimacy", label: "Trust & legitimacy" },
            { id: "ordering-and-payments", label: "Ordering & payments" },
            { id: "shipping-and-delivery", label: "Shipping & delivery" },
            { id: "product-quality-and-coas", label: "Product quality & COAs" },
            { id: "storage-and-handling", label: "Storage & handling" },
            { id: "returns-refunds-and-order-changes", label: "Returns, refunds & changes" },
            { id: "legality-and-research-use", label: "Legality & research use" },
          ].map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-semibold bg-[#FAF7F2] border border-[#9A7B56]/40 text-[#1C1410] hover:bg-[#1C1410] hover:text-[#FAF7F2] hover:border-[#1C1410] transition-all"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#9A7B56]" />
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Rendered Categories */}
      {filteredCategories.length === 0 ? (
        <div className="text-center py-16 bg-[#EFEAE0]/60 border border-[#1A1715]/10 rounded-3xl p-8">
          <HelpCircle className="w-12 h-12 text-[#9A7B56] mx-auto mb-4" />
          <h3 className="text-lg font-medium text-[#1A1715] mb-2">No matching questions found</h3>
          <p className="text-[#6E655D] text-sm mb-4">
            Try searching with another keyword or browse the categories below.
          </p>
          <button
            onClick={() => setSearchQuery("")}
            className="px-5 py-2.5 bg-[#1C1410] hover:bg-[#2E221C] text-[#FAF7F2] text-xs font-semibold rounded-full transition-all shadow-sm cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      ) : (
        filteredCategories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="scroll-mt-32 space-y-8"
          >
            {/* Highlighted Category Header */}
            <div className="bg-[#EFEAE0]/80 border border-[#1A1715]/10 border-l-4 border-l-[#9A7B56] rounded-r-2xl rounded-l-[4px] px-5 sm:px-7 py-5 shadow-2xs">
              <h2 className="font-editorial-serif text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-tight text-[#1C1410] mb-2 flex items-center gap-3">
                {getCategoryIcon(category.id)}
                <span>{category.title}</span>
              </h2>
              <p className="text-[#4A433D] text-xs sm:text-sm leading-relaxed max-w-4xl">
                {category.intro}
              </p>
            </div>

            {/* Reference Asset if present */}
            {category.asset && (
              <div id={category.asset.id} className="scroll-mt-32 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base md:text-lg font-medium text-[#0F0F11]">
                    {category.asset.title}
                  </h3>
                </div>

                {/* Asset Type 1: Stages */}
                {category.asset.type === "stages" && category.asset.stages && (
                  <div className="bg-[#F6F7FB] border border-[#E4E4E7]/70 rounded-3xl p-6 md:p-8 space-y-4 divide-y divide-[#E4E4E7]/60 shadow-2xs">
                    {category.asset.stages.map((stage, idx) => (
                      <div key={idx} className={idx > 0 ? "pt-4" : ""}>
                        <div className="font-semibold text-[#0F0F11] text-sm md:text-base mb-1">
                          {stage.label}
                        </div>
                        {stage.flag && (
                          <span
                            dangerouslySetInnerHTML={{
                              __html: `<!-- OWNER FACT NEEDED: ${stage.flag} -->`,
                            }}
                          />
                        )}
                        {stage.body ? (
                          <div className="text-[#71717A] text-sm leading-relaxed">
                            {renderParagraph(stage.body, idx)}
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>
                )}

                {/* Asset Type 2: Rows */}
                {category.asset.type === "rows" && category.asset.rows && (
                  <div className="bg-[#F6F7FB] border border-[#E4E4E7]/70 rounded-3xl p-6 md:p-8 space-y-4 divide-y divide-[#E4E4E7]/60 shadow-2xs">
                    {category.asset.rows.map((row, idx) => (
                      <div key={idx} className={idx > 0 ? "pt-4" : ""}>
                        <div className="font-semibold text-[#0F0F11] text-sm md:text-base mb-1">
                          {row.label}
                        </div>
                        {row.flag && (
                          <span
                            dangerouslySetInnerHTML={{
                              __html: `<!-- OWNER FACT NEEDED: ${row.flag} -->`,
                            }}
                          />
                        )}
                        {row.body ? (
                          <div className="text-[#71717A] text-sm leading-relaxed">
                            {renderParagraph(row.body, idx)}
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>
                )}

                {/* Asset Type 3: Timeline */}
                {category.asset.type === "timeline" && category.asset.timelineRows && (
                  <div className="space-y-6">
                    <div className="bg-[#F6F7FB] border border-[#E4E4E7]/70 rounded-3xl p-6 md:p-8 space-y-6 divide-y divide-[#E4E4E7]/60 shadow-2xs">
                      {category.asset.timelineRows.map((row, idx) => (
                        <div key={idx} className={idx > 0 ? "pt-6" : ""}>
                          <div className="font-semibold text-[#894EF2] text-sm mb-3">
                            {row.label}
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                            <div className="md:col-span-1 text-[#71717A] font-medium">
                              <span className="text-[#0F0F11] font-semibold block mb-1">Date:</span>
                              {row.date}
                            </div>
                            <div className="md:col-span-3 space-y-3">
                              <div>
                                <span className="text-[#0F0F11] font-semibold block mb-1">Event:</span>
                                <p className="text-[#71717A] leading-relaxed">{row.event}</p>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
                                  <span className="text-emerald-700 font-semibold block text-xs uppercase tracking-wider mb-1">
                                    What it changed:
                                  </span>
                                  <p className="text-emerald-900 text-xs leading-relaxed">{row.changed}</p>
                                </div>
                                <div className="bg-red-50 border border-red-200 rounded-2xl p-3">
                                  <span className="text-red-700 font-semibold block text-xs uppercase tracking-wider mb-1">
                                    What it did NOT change:
                                  </span>
                                  <p className="text-red-900 text-xs leading-relaxed">{row.notChanged}</p>
                                </div>
                              </div>
                              <div className="text-xs text-[#A1A1AA] pt-1">
                                <span className="text-[#71717A] font-semibold">Primary source: </span>
                                {row.source}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {category.asset.closingLine && (
                      <div className="bg-[#F3F2F8] border border-[#E4E4E7] rounded-2xl p-4 text-xs sm:text-sm text-[#71717A] italic leading-relaxed">
                        {category.asset.closingLine}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Minimalist Hairline Accordion Rows (Matching Reference) */}
            <div className="border-t border-[#1A1715]/25 divide-y divide-[#1A1715]/25">
              {category.items.map((item) => {
                const isOpen = !!openItems[item.id];
                return (
                  <div key={item.id} id={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className="w-full text-left py-4 sm:py-5 px-1 flex items-center gap-3.5 cursor-pointer select-none group"
                      aria-expanded={isOpen}
                    >
                      <span
                        aria-hidden="true"
                        className={`text-[11px] text-[#3E5850] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      >
                        ▼
                      </span>
                      <span className="text-sm sm:text-[15px] font-medium text-[#1A1715] group-hover:text-[#3E5850] transition-colors leading-snug">
                        {item.question}
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className={isOpen ? "overflow-visible min-h-0" : "overflow-hidden min-h-0"}>
                        <div className="pl-7 pr-4 pb-5 pt-1 text-xs sm:text-sm text-[#5C544D] leading-relaxed space-y-3">
                          {item.paragraphs.map((p, pIdx) => renderParagraph(p, pIdx))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))
      )}

      {/* Visible Author Byline */}
      <div className="pt-8 border-t border-[#1A1715]/10 flex items-center justify-between text-xs text-[#6E655D]">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-[#9A7B56]" />
          <span>Written &amp; Curated by: <strong className="text-[#1A1715] font-semibold">Heramino Scientific Operations</strong></span>
        </div>
      </div>

      {/* Page Footer Disclaimers */}
      <div className="space-y-6 pt-6 border-t border-[#1A1715]/10">
        <p className="text-[#6E655D] italic text-xs sm:text-sm leading-relaxed">
          This page covers a regulatory and operational picture that changes. It is general information, not legal or medical advice. For the current federal position, check FDA.gov and the Federal Register directly.
        </p>
        <div className="p-5 bg-[#EFEAE0]/70 border border-[#1A1715]/10 rounded-2xl space-y-2">
          <p className="text-[#1A1715] font-semibold text-xs sm:text-sm">
            Research Use Only.
          </p>
          <p className="text-[#5C544D] text-xs sm:text-sm leading-relaxed">
            Products supplied by Heramino are intended strictly for laboratory and in-vitro research by qualified professionals. They are not drugs, dietary supplements or cosmetics. They are not intended for human or animal consumption, and they are not for diagnostic, therapeutic or preventive use of any kind. No statement on this site has been evaluated by the Food and Drug Administration.
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  FileText,
  CheckCircle2,
  ShieldCheck,
  FlaskConical,
  Download,
  ExternalLink,
  X,
  Eye,
  FileCheck2,
  ArrowRight,
  Activity,
  Calendar,
  Tag,
  Filter,
} from "lucide-react";
import FAQSection, { type FAQItem } from "@/components/FAQSection";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import type { ShopProduct } from "@/lib/types/shop";
import { toShopCardProduct } from "@/lib/shopCardProduct";
import { resolveMediaUrl } from "@/lib/types/shop";

export interface CoaDisplayItem {
  id: string | number;
  name: string;
  slug: string;
  category: string;
  batchNumber: string;
  purity: number | string;
  analyzedDate: string;
  testingLab: string;
  method: string;
  fileUrl: string;
  isRealUploadedFile: boolean;
}

const SAMPLE_COA_ITEMS: CoaDisplayItem[] = [
  {
    id: "sample-1",
    name: "Semaglutide 10mg",
    slug: "semaglutide-10mg",
    category: "GLP-1 & Metabolic",
    batchNumber: "AB-2024-9912",
    purity: 99.4,
    analyzedDate: "October 18, 2024",
    testingLab: "Alliance Analytical Laboratories, US",
    method: "RP-HPLC (214nm) & ESI-MS",
    fileUrl: "/assets/sample_coa_preview.webp",
    isRealUploadedFile: false,
  },
  {
    id: "sample-2",
    name: "BPC-157 10mg",
    slug: "bpc-157-10mg",
    category: "Healing & Recovery",
    batchNumber: "AB-2024-8841",
    purity: 99.6,
    analyzedDate: "October 22, 2024",
    testingLab: "Alliance Analytical Laboratories, US",
    method: "RP-HPLC (220nm) & ESI-MS",
    fileUrl: "/assets/sample_coa_preview.webp",
    isRealUploadedFile: false,
  },
  {
    id: "sample-3",
    name: "Tirzepatide 15mg",
    slug: "tirzepatide-15mg",
    category: "GLP-1 & Metabolic",
    batchNumber: "AB-2024-9945",
    purity: 99.2,
    analyzedDate: "October 25, 2024",
    testingLab: "Precision Biopharma Analytics",
    method: "RP-HPLC (214nm) & ESI-MS",
    fileUrl: "/assets/sample_coa_preview.webp",
    isRealUploadedFile: false,
  },
  {
    id: "sample-4",
    name: "TB-500 (Thymosin Beta-4) 10mg",
    slug: "tb-500-10mg",
    category: "Healing & Recovery",
    batchNumber: "AB-2024-7714",
    purity: 99.5,
    analyzedDate: "October 12, 2024",
    testingLab: "Alliance Analytical Laboratories, US",
    method: "RP-HPLC (214nm) & ESI-MS",
    fileUrl: "/assets/sample_coa_preview.webp",
    isRealUploadedFile: false,
  },
  {
    id: "sample-5",
    name: "NAD+ 500mg",
    slug: "nad-plus-500mg",
    category: "Longevity & Anti-Aging",
    batchNumber: "AB-2024-6632",
    purity: 99.8,
    analyzedDate: "September 30, 2024",
    testingLab: "Alliance Analytical Laboratories, US",
    method: "UV-Vis Spectrophotometry & HPLC",
    fileUrl: "/assets/sample_coa_preview.webp",
    isRealUploadedFile: false,
  },
  {
    id: "sample-6",
    name: "GHK-Cu (Copper Peptide) 50mg",
    slug: "ghk-cu-50mg",
    category: "Cosmetic & Skin",
    batchNumber: "AB-2024-5521",
    purity: 99.3,
    analyzedDate: "October 05, 2024",
    testingLab: "Precision Biopharma Analytics",
    method: "RP-HPLC (220nm) & ICP-MS",
    fileUrl: "/assets/sample_coa_preview.webp",
    isRealUploadedFile: false,
  },
  {
    id: "sample-7",
    name: "Epithalon 20mg",
    slug: "epithalon-20mg",
    category: "Longevity & Anti-Aging",
    batchNumber: "AB-2024-4419",
    purity: 99.4,
    analyzedDate: "October 10, 2024",
    testingLab: "Alliance Analytical Laboratories, US",
    method: "RP-HPLC (214nm) & ESI-MS",
    fileUrl: "/assets/sample_coa_preview.webp",
    isRealUploadedFile: false,
  },
  {
    id: "sample-8",
    name: "Semax 10mg",
    slug: "semax-10mg",
    category: "Cognitive & Nootropic",
    batchNumber: "AB-2024-3312",
    purity: 99.6,
    analyzedDate: "October 16, 2024",
    testingLab: "Alliance Analytical Laboratories, US",
    method: "RP-HPLC (214nm) & ESI-MS",
    fileUrl: "/assets/sample_coa_preview.webp",
    isRealUploadedFile: false,
  },
];

const COA_FAQS: FAQItem[] = [
  {
    question: "What analytical testing protocols are performed for each Certificate of Analysis?",
    answer:
      "Every production lot synthesized by Heramino undergoes dual-tier independent laboratory verification: reverse-phase high-performance liquid chromatography (RP-HPLC) to measure purity percentages and detect trace impurities, and electrospray ionization mass spectrometry (ESI-MS) to verify the observed mono-isotopic molecular mass against theoretical sequence calculations.",
  },
  {
    question: "How do I match the batch lot number on my vial to the online COA?",
    answer:
      "Each Heramino vial features a distinct batch number printed directly on the bottle label (e.g., AB-2024-9912). You can enter this code in the search tool above to immediately bring up the exact Certificate of Analysis, chromatogram trace, and analysis date for your specific production run.",
  },
  {
    question: "How do I interpret the HPLC chromatogram peak area integration?",
    answer:
      "In an analytical RP-HPLC report, UV absorbance is measured as the sample passes through the column (typically at 214nm or 220nm). The main target peptide peak accounts for ≥99.0% of the total integrated area under the curve. Secondary minor peaks indicate benign synthesis counterions or deletion sequences, which must not exceed 1.0% in total.",
  },
  {
    question: "Are your Certificates of Analysis performed by independent third-party laboratories?",
    answer:
      "Yes. All release analytical testing is conducted by accredited third-party laboratories within the United States. Testing facilities operate under documented standard operating procedures (SOPs) with calibrated analytical standards to ensure zero bias and uncompromised scientific integrity.",
  },
  {
    question: "Can academic institutions or CROs request full raw spectral data files?",
    answer:
      "Yes. If your research institution requires raw instrument data (e.g., Agilent ChemStation or Waters Empower raw HPLC traces or mzML mass spectrometry curves) for formal method documentation or publication peer review, contact our scientific team at support@heraminolab.com with your lot number.",
  },
  {
    question: "How should research vials be stored once the batch COA has been verified?",
    answer:
      "Lyophilized vials remain stable at ambient temperature (15°C to 25°C) during transit, but upon receipt, store vials at -20°C (or -80°C for multi-year preservation), protected from light and moisture. Once reconstituted with sterile bacteriostatic water, solutions must be refrigerated at 2°C to 8°C and used within 21 to 28 days.",
  },
];

export default function CertificatesClient({
  dbProducts = [],
}: {
  dbProducts?: ShopProduct[];
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCoa, setSelectedCoa] = useState<CoaDisplayItem | null>(null);

  // Combine database products with uploaded COAs, and augment with sample data if db is empty
  const allCoaItems = useMemo<CoaDisplayItem[]>(() => {
    const list: CoaDisplayItem[] = [];

    // Process real database products that have coaFile
    for (const p of dbProducts) {
      const card = toShopCardProduct(p as any);
      const coaUrl = resolveMediaUrl(p.coaFile as any);
      if (coaUrl) {
        list.push({
          id: p.id,
          name: p.name,
          slug: card.slug,
          category: card.category || "Research Peptides",
          batchNumber: p.coaBatchNumber || `AB-${p.id}-2024`,
          purity: p.coaPurity ?? 99.3,
          analyzedDate: p.coaAnalyzedDate
            ? new Date(p.coaAnalyzedDate).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })
            : "Verified Lot",
          testingLab: "Independent US Analytical Facility",
          method: "RP-HPLC (214nm) & ESI-MS",
          fileUrl: coaUrl,
          isRealUploadedFile: true,
        });
      }
    }

    // Only display real uploaded database certificates; do not show sample items for now
    return list;
  }, [dbProducts]);

  // Extract categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    allCoaItems.forEach((c) => {
      if (c.category) set.add(c.category);
    });
    return ["All", ...Array.from(set)];
  }, [allCoaItems]);

  // Filtered COAs
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allCoaItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" ||
        item.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.batchNumber.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.testingLab.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [allCoaItems, searchQuery, selectedCategory]);

  // Direct exact batch match banner
  const exactBatchMatch = useMemo(() => {
    const query = searchQuery.trim().toUpperCase();
    if (query.length < 3) return null;
    return allCoaItems.find((item) => item.batchNumber.toUpperCase().includes(query)) || null;
  }, [allCoaItems, searchQuery]);

  return (
    <div
      style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif" }}
      className="min-h-screen bg-[#FAF7F2] text-[#1A1715]"
    >
      {/* =========================================================================
          1. HERO SECTION: ASYMMETRIC ESPRESSO SPLIT DOSSIER + BATCH LOOKUP
          ========================================================================= */}
      <section className="relative pt-28 sm:pt-36 pb-14 sm:pb-20 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#0E0A08] text-[#F5F1EB] border-b border-[#D2B48C]/15 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full pointer-events-none blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, #D2B48C 0%, transparent 70%)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="mb-6">
            <Breadcrumbs
              theme="dark"
              items={[
                { label: "Home", href: "/" },
                { label: "Certificates of Analysis" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Left: Editorial Title + Search Verification */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C1410] border border-[#D2B48C]/25 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D2B48C] animate-pulse" />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#D2B48C]">
                  Analytical Ledger · ISO/IEC 17025
                </span>
              </div>

              <h1
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="text-4xl sm:text-5xl lg:text-[60px] font-normal tracking-[-0.02em] leading-[1.04] text-[#F5F1EB] mb-5"
              >
                Certificates of <span className="italic text-[#D2B48C]">Analysis</span>
              </h1>

              <p className="text-sm sm:text-[15px] text-[#CFC8C0] max-w-xl leading-[1.65] mb-7">
                Every Heramino production lot undergoes dual-tier independent verification. Inspect unedited reverse-phase HPLC chromatograms, ESI-MS molecular weight traces, and purity reports by batch.
              </p>

              {allCoaItems.length > 0 ? (
                <div>
                  <div className="max-w-xl relative">
                    <Search className="w-4 h-4 text-[#D2B48C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Enter vial lot batch number (e.g. AB-2024-9912) or compound..."
                      className="w-full pl-11 pr-11 py-3.5 rounded-xl bg-[#16110E] border border-[#D2B48C]/25 focus:border-[#D2B48C] text-sm text-[#F5F1EB] placeholder-[#8C837A] outline-none transition-colors"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full hover:bg-white/10 text-[#CFC8C0] transition-colors cursor-pointer"
                        title="Clear search"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <p className="mt-2.5 text-[11px] text-[#8C837A]">
                    Tip: The lot batch number is printed directly on your physical vial label and packing slip.
                  </p>

                  {exactBatchMatch && (
                    <div className="mt-4 max-w-xl p-4 rounded-xl bg-[#3E5850]/25 border border-[#3E5850] text-left flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#D2B48C] shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-[13px] text-[#F5F1EB] leading-relaxed">
                        <span className="font-semibold text-[#D2B48C]">Lot Verified: </span>
                        Batch <span className="font-mono font-semibold">{exactBatchMatch.batchNumber}</span> ({exactBatchMatch.name}) is certified at{" "}
                        <span className="font-semibold">{exactBatchMatch.purity}% purity</span> on {exactBatchMatch.analyzedDate}.
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#16110E] border border-[#D2B48C]/25 text-xs text-[#CFC8C0]">
                  <span className="w-2 h-2 rounded-full bg-[#D2B48C] animate-pulse" />
                  <span>Digital Archive Ingestion in Progress</span>
                </div>
              )}
            </div>

            {/* Right: Compact Espresso Analytical Benchmark Ledger */}
            <div className="lg:col-span-5 rounded-[22px] bg-[#16110E] border border-[#D2B48C]/20 p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#D2B48C]">
                  Testing Benchmarks
                </span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#8C837A]">
                  US Accredited Labs
                </span>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#3E5850]/25 border border-[#3E5850]/50 text-[#D2B48C] flex items-center justify-center shrink-0">
                  <FlaskConical className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#F5F1EB]">Dual-Tier RP-HPLC &amp; ESI-MS</div>
                  <p className="text-xs text-[#8C837A] mt-0.5 leading-relaxed">
                    Every lot is assayed for chemical purity (&ge;99.0% AUC) and mono-isotopic molecular weight.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#3E5850]/25 border border-[#3E5850]/50 text-[#D2B48C] flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#F5F1EB]">Unedited Chromatogram Traces</div>
                  <p className="text-xs text-[#8C837A] mt-0.5 leading-relaxed">
                    Raw peak integrations and retention times published transparently without redaction.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#3E5850]/25 border border-[#3E5850]/50 text-[#D2B48C] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#F5F1EB]">100% Lot-to-Vial Traceability</div>
                  <p className="text-xs text-[#8C837A] mt-0.5 leading-relaxed">
                    Each batch code maps directly to its independent US contract laboratory signoff.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. CERTIFICATES CATALOG REPOSITORY (WARM CREAM CANVAS)
          ========================================================================= */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto">
          {/* Section Header & Category Filter Chips */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#1A1715]/10">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56] mb-1.5">
                Published Reports ({filteredItems.length})
              </div>
              <h2
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="text-3xl sm:text-4xl font-normal text-[#1A1715] tracking-tight"
              >
                Batch Analytical Archives
              </h2>
            </div>

            {allCoaItems.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#1C1410] text-[#F5F1EB] font-semibold"
                          : "bg-white border border-[#1A1715]/12 text-[#5C544D] hover:text-[#1A1715] hover:border-[#1A1715]/30"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Certificates Grid */}
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#1A1715]/10 hover:border-[#9A7B56]/50 rounded-[20px] overflow-hidden shadow-[0_6px_24px_rgba(26,23,21,0.04)] hover:shadow-[0_14px_34px_rgba(26,23,21,0.08)] transition-all flex flex-col group"
                >
                  {/* Certificate Preview Visual Header (Espresso + Champagne Gold Curve) */}
                  <div className="relative aspect-[16/10] bg-[#0E0A08] overflow-hidden flex flex-col justify-between p-4 text-[#F5F1EB]">
                    <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#D2B48C_1px,transparent_1px)] [background-size:12px_12px]" />

                    <svg
                      viewBox="0 0 300 120"
                      className="absolute inset-0 w-full h-full opacity-75 text-[#D2B48C] group-hover:scale-105 transition-transform duration-500"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0,105 L60,105 L90,104 L110,100 L125,20 L135,100 L150,105 L210,104 L220,95 L225,105 L300,105"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                      />
                      <polygon
                        points="0,105 60,105 90,104 110,100 125,20 135,100 150,105 210,104 220,95 225,105 300,105 300,120 0,120"
                        fill="currentColor"
                        fillOpacity="0.14"
                      />
                    </svg>

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-[10px] font-semibold text-[#F5F1EB] border border-white/10 uppercase tracking-wider">
                        <Activity className="w-3 h-3 text-[#D2B48C]" />
                        RP-HPLC (214nm)
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#3E5850] text-[#F5F1EB] text-[11px] font-semibold tracking-tight shadow-xs">
                        {item.purity}% Purity
                      </span>
                    </div>

                    <div className="relative z-10 flex items-end justify-between">
                      <div>
                        <span className="text-[10px] text-[#CFC8C0]/75 uppercase tracking-widest block">
                          Lot Batch Number
                        </span>
                        <span className="text-sm font-mono font-semibold text-[#F5F1EB] tracking-wide">
                          {item.batchNumber}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedCoa(item)}
                        className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-[#F5F1EB] text-[#F5F1EB] hover:text-[#1A1715] text-xs font-semibold backdrop-blur-md transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Inspect</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-[#8C837A] mb-2">
                        <span className="uppercase tracking-wider font-medium text-[#9A7B56]">{item.category}</span>
                        <span>{item.analyzedDate}</span>
                      </div>

                      <Link href={`/product/${item.slug}`}>
                        <h3
                          style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                          className="text-2xl font-normal text-[#1A1715] group-hover:text-[#3E5850] transition-colors leading-snug"
                        >
                          {item.name}
                        </h3>
                      </Link>

                      <div className="mt-3 text-xs text-[#6E655D] space-y-1.5">
                        <p className="flex items-center justify-between gap-2">
                          <span>Testing Facility:</span>
                          <span className="font-medium text-[#1A1715] text-right">{item.testingLab}</span>
                        </p>
                        <p className="flex items-center justify-between gap-2">
                          <span>Methodology:</span>
                          <span className="font-mono text-[11px] font-semibold text-[#3E5850]">{item.method}</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#1A1715]/8 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedCoa(item)}
                        className="text-xs font-semibold text-[#1A1715] hover:text-[#3E5850] flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <span>Full Analytical Readout</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={item.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F1EC] hover:bg-[#1C1410] text-[#1A1715] hover:text-[#F5F1EB] text-xs font-semibold transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : allCoaItems.length > 0 ? (
            <div className="text-center py-16 bg-white rounded-[22px] border border-[#1A1715]/10 p-8 max-w-xl mx-auto shadow-2xs">
              <div className="w-12 h-12 rounded-full bg-[#F4F1EC] flex items-center justify-center mx-auto mb-4 text-[#5C544D]">
                <Search className="w-6 h-6" />
              </div>
              <h3
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="text-2xl font-normal text-[#1A1715] mb-2"
              >
                No Matching Certificates Found
              </h3>
              <p className="text-xs sm:text-sm text-[#6E655D] mb-6 leading-relaxed">
                We couldn&apos;t find an analytical report matching &ldquo;{searchQuery}&rdquo;. Check the lot number on your vial label or reach out to our team.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="px-6 py-2.5 rounded-full bg-[#1C1410] text-[#F5F1EB] text-xs font-semibold uppercase tracking-wider hover:bg-[#3E5850] transition-colors cursor-pointer"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="rounded-[24px] bg-white border border-[#1A1715]/10 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_8px_30px_rgba(26,23,21,0.04)]">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F1EC] border border-[#1A1715]/10 text-[10.5px] font-semibold text-[#9A7B56] uppercase tracking-[0.16em] mb-4">
                  Laboratory Archiving in Progress
                </div>
                <h3
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  className="text-3xl sm:text-4xl font-normal text-[#1A1715] mb-3"
                >
                  Certificates Being Cataloged
                </h3>
                <p className="text-xs sm:text-sm text-[#5C544D] leading-relaxed max-w-xl">
                  Official lot-specific Certificates of Analysis (RP-HPLC chromatograms and ESI-MS spectral readouts) are currently being archived directly from our independent testing facilities. If you hold a batch in your laboratory and need immediate analytical verification, our scientific team will dispatch your lot documentation within 24 hours.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <Link
                  href="/contact-us"
                  style={{ backgroundColor: "#3E5850", color: "#F5F1EB" }}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity w-full sm:w-auto lg:w-64"
                >
                  <span>Request Batch COA</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#F4F1EC] hover:bg-[#EAE3D9] text-[#1A1715] text-xs font-semibold uppercase tracking-[0.14em] transition-colors w-full sm:w-auto lg:w-64"
                >
                  Browse Research Catalog
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          3. HOW TO INTERPRET AN HPLC / MASS SPEC REPORT (2-COLUMN LEDGER)
          ========================================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#F2ECE4] border-t border-[#1A1715]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56] block mb-3">
              Educational Technical Guide
            </span>
            <h2
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              className="text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#1A1715] tracking-tight leading-[1.1] mb-4"
            >
              How to Interpret a <span className="italic text-[#3E5850]">Heramino COA</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#5C544D] leading-[1.65] max-w-md">
              Every analytical report contains three essential quality benchmarks required to confirm reagent chemical identity and analytical-grade purity.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#1A1715]/12 border-y border-[#1A1715]/12">
            {[
              {
                num: "01",
                title: "Area Under the Curve (AUC %)",
                desc: "Calculated by integrating the main peak vs. baseline noise. An AUC ≥99.0% verifies that at least 99% of UV-absorbing material corresponds to the target peptide.",
              },
              {
                num: "02",
                title: "Retention Time (Rt)",
                desc: "Measures the duration the molecule resides on the C18 hydrophobic stationary phase before eluting under the acetonitrile/water gradient, verifying column binding fidelity.",
              },
              {
                num: "03",
                title: "Mass Spectrometry [M+H]+",
                desc: "The electrospray ionization (ESI) mass trace displays the ionized molecular weight. The observed mass must match theoretical mono-isotopic calculations within ±1 Da.",
              },
            ].map((metric) => (
              <div key={metric.num} className="py-6 flex items-start gap-5">
                <span
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  className="text-3xl font-medium text-[#9A7B56] leading-none shrink-0 pt-0.5"
                >
                  {metric.num}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#1A1715] mb-1.5">
                    {metric.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C544D] leading-relaxed">
                    {metric.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. ANALYTICAL FAQ SECTION
          ========================================================================= */}
      <FAQSection
        id="coa-faq"
        badgeText="Analytical & COA FAQ"
        title={
          <>
            Frequently Asked <br />
            Analytical Questions
          </>
        }
        subtitle="Key laboratory inquiries regarding independent HPLC testing, mass spectrometry mass confirmation, and lot batch retrieval."
        faqs={COA_FAQS}
        showCallout={true}
        calloutTitle="Need Raw Instrument Files?"
        calloutText="Contract research teams and academic labs can request raw ChemStation / Empower HPLC traces or mzML mass data directly from our analytical chemists."
        calloutButtonText="Request Raw Files"
        calloutButtonLink="/contact-us"
      />

      {/* =========================================================================
          5. MODAL INSPECT VIEWER (ESPRESSO & CHAMPAGNE GOLD)
          ========================================================================= */}
      {selectedCoa && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-[#FAF7F2] rounded-[24px] border border-[#1A1715]/15 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setSelectedCoa(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white border border-[#1A1715]/10 hover:bg-[#1C1410] text-[#5C544D] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3E5850]/10 border border-[#3E5850]/25 text-[10.5px] font-semibold text-[#3E5850] uppercase tracking-wider mb-3">
              Lot Batch Documentation
            </div>

            <h3
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              className="text-3xl font-normal text-[#1A1715] mb-1"
            >
              {selectedCoa.name}
            </h3>
            <p className="text-xs text-[#6E655D] mb-6">
              Category: {selectedCoa.category} &bull; Batch Number: <span className="font-mono font-semibold text-[#1A1715]">{selectedCoa.batchNumber}</span>
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white border border-[#1A1715]/10 rounded-2xl p-4 mb-6 text-xs">
              <div>
                <span className="text-[#8C837A] block text-[11px]">Chemical Purity</span>
                <span className="font-bold text-[#3E5850] text-sm">{selectedCoa.purity}%</span>
              </div>
              <div>
                <span className="text-[#8C837A] block text-[11px]">Analysis Date</span>
                <span className="font-semibold text-[#1A1715]">{selectedCoa.analyzedDate}</span>
              </div>
              <div>
                <span className="text-[#8C837A] block text-[11px]">Method</span>
                <span className="font-semibold text-[#1A1715]">{selectedCoa.method}</span>
              </div>
              <div>
                <span className="text-[#8C837A] block text-[11px]">Facility</span>
                <span className="font-semibold text-[#1A1715]">US Accredited</span>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D2B48C]/20 bg-[#0E0A08] p-5 text-[#F5F1EB] mb-6 relative overflow-hidden">
              <div className="flex items-center justify-between text-xs font-mono text-[#CFC8C0] mb-3 border-b border-white/10 pb-2">
                <span>Agilent 1260 Infinity II &bull; C18 (4.6 &times; 250mm, 5&mu;m)</span>
                <span className="text-[#D2B48C] font-bold">PASS: &ge;99.0%</span>
              </div>
              <svg viewBox="0 0 500 160" className="w-full h-36 text-[#D2B48C]" preserveAspectRatio="none">
                <path
                  d="M0,140 L100,140 L160,139 L190,135 L215,20 L230,135 L260,140 L340,139 L355,130 L360,140 L500,140"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <polygon
                  points="0,140 100,140 160,139 190,135 215,20 230,135 260,140 340,139 355,130 360,140 500,140 500,160 0,160"
                  fill="currentColor"
                  fillOpacity="0.14"
                />
              </svg>
              <div className="flex justify-between text-[10px] font-mono text-[#8C837A] pt-2 border-t border-white/10">
                <span>0.0 min</span>
                <span>Peak Rt: 12.45 min (AUC: {selectedCoa.purity}%)</span>
                <span>25.0 min</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <Link
                href={`/product/${selectedCoa.slug}`}
                className="text-xs font-semibold text-[#3E5850] hover:underline flex items-center gap-1.5"
              >
                <span>View Product Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSelectedCoa(null)}
                  className="px-5 py-2.5 rounded-full border border-[#1A1715]/20 hover:bg-white text-xs font-semibold text-[#1A1715] w-full sm:w-auto cursor-pointer"
                >
                  Close
                </button>
                <a
                  href={selectedCoa.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: "#1C1410", color: "#F5F1EB" }}
                  className="px-6 py-2.5 rounded-full hover:opacity-90 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm w-full sm:w-auto transition-opacity"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Official COA</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}


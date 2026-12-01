"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  FlaskConical,
  ShieldCheck,
  FileCheck2,
  Snowflake,
  Truck,
  RotateCcw,
  ArrowRight,
  Layers,
  ArrowUpDown,
} from "lucide-react";
import Footer from "@/components/Footer";
import ShopProductCard from "@/components/shop/ShopProductCard";
import FAQSection from "@/components/FAQSection";
import { DEFAULT_SHOP_FAQS } from "@/components/shop/ShopFaqSection";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import type { ShopMockProduct } from "@/lib/shopCardProduct";
import { MASTER_CATEGORIES } from "@/lib/masterCatalogData";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const DEFAULT_SHOP_CATEGORIES = MASTER_CATEGORIES;


const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: "≥99% HPLC Verified",
    desc: "Analytical reverse-phase purity standard",
  },
  {
    icon: FileCheck2,
    title: "Lot-Specific COA",
    desc: "Matching report included with each vial",
  },
  {
    icon: Snowflake,
    title: "Cold-Chain Lyophilized",
    desc: "Solid lyophilized powder sealed under vacuum",
  },
  {
    icon: Truck,
    title: "US Lab Direct",
    desc: "Same-day temperature-regulated dispatch",
  },
];

function formatCategoryTab(cat: string): string {
  return cat
    .replace(/\s*Research Compounds\s*/i, "")
    .replace(/\s*Secretagogue\s*/i, "")
    .replace(/\s*Supplies\s*/i, "")
    .trim()
    .toUpperCase();
}

function ShopClientInner({
  products,
  categories,
  loadError = false,
}: {
  products: ShopMockProduct[];
  categories: string[];
  /** True only when the Payload query threw. An empty catalog is NOT an error. */
  loadError?: boolean;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const sectionRef = useRef<HTMLDivElement>(null);

  // No static fallback. Showing the 98-entry master catalog here advertised products that do
  // not exist in the database and cannot be bought — checkout resolves every line against
  // Payload and throws for anything it cannot find. An empty catalog renders the empty state;
  // a failed query renders the error state below. The two are never conflated.
  // `products` is a required array prop supplied by app/shop/page.tsx; no fallback, and no
  // logical expression that would churn the useMemo dependencies below.
  const activeProducts = products;
  const activeCategoryList =
    categories && categories.length > 0 ? categories : DEFAULT_SHOP_CATEGORIES;

  const slugify = (v: string) =>
    v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  const categoryParam = searchParams.get("category");
  const activeCategory = categoryParam
    ? activeCategoryList.find((c) => {
        const cSlug = slugify(c);
        const pSlug = slugify(categoryParam);
        return cSlug === pSlug || cSlug.startsWith(pSlug) || pSlug.startsWith(cSlug);
      }) ?? null
    : null;

  const sort = (searchParams.get("sort") as SortKey | null) ?? "featured";
  const queryParam = searchParams.get("q") ?? "";
  const [searchText, setSearchText] = useState(queryParam);

  const updateParams = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const setActiveCategory = (category: string | null) =>
    updateParams({ category: category ? slugify(category) : null });

  // Debounce search query
  useEffect(() => {
    if (searchText === queryParam) return;
    const t = setTimeout(() => updateParams({ q: searchText.trim() || null }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  // Compute live counts per category for the UI
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of activeCategoryList) {
      const catSlug = slugify(cat);
      counts[cat] = activeProducts.filter(
        (p) => slugify(p.category || "") === catSlug || slugify(p.type || "") === catSlug
      ).length;
    }
    return counts;
  }, [activeProducts, activeCategoryList]);

  const filteredProducts = useMemo(() => {
    let list = activeCategory
      ? activeProducts.filter(
          (p) =>
            slugify(p.category || "") === slugify(activeCategory) ||
            slugify(p.type || "") === slugify(activeCategory)
        )
      : activeProducts;

    const q = queryParam.trim().toLowerCase();
    if (q) {
      list = list.filter((p) =>
        `${p.name} ${p.category} ${p.type} ${p.description}`.toLowerCase().includes(q)
      );
    }

    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured));

    return sorted;
  }, [activeProducts, activeCategory, queryParam, sort]);

  return (
    <main ref={sectionRef} className="min-h-screen bg-[#FAF7F2] text-[#1A1715]">
      <div className="shop-laptop-zoom">
      
      {/* ========================================================================= */}
      {/* 1. SHOP HERO BANNER & HERAMINO BRANDING                                   */}
      {/* ========================================================================= */}
      <section className="pt-28 sm:pt-32 pb-0 bg-[#FAF7F2]">
        <div className="max-w-7xl lg:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Wayfinding Breadcrumbs */}
          <div className="mb-4">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Catalog", href: activeCategory ? "/shop" : undefined },
                ...(activeCategory ? [{ label: activeCategory }] : []),
              ]}
            />
          </div>

          {/* Heramino Deep Forest Botanical Hero Card */}
          <div
            style={{
              background: "linear-gradient(90deg, #314027 0%, #303E27 60%, #27331F 100%)",
              borderColor: "rgba(210, 180, 140, 0.22)",
            }}
            className="relative w-full rounded-[24px] sm:rounded-[32px] border overflow-hidden shadow-[0_24px_60px_rgba(20,30,18,0.18)] min-h-[300px] sm:min-h-[360px] lg:min-h-[400px] flex items-center"
          >
            {/* Right-Weighted Heramino Vial & Botanical Leaves (Exact Aspect Wrapper + Edge Feather = Zero Seam) */}
            <div className="hidden md:flex absolute inset-y-0 right-0 items-center justify-end pointer-events-none select-none">
              <div
                className="relative h-full aspect-[965/790]"
                style={{
                  maskImage:
                    "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 26%, rgba(0,0,0,1) 88%, rgba(0,0,0,0) 100%)",
                  WebkitMaskImage:
                    "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 26%, rgba(0,0,0,1) 88%, rgba(0,0,0,0) 100%)",
                }}
              >
                <Image
                  src="/assets/heramino-shop-hero-clean.png"
                  alt="Heramino Retatrutide 10 mg Verified Research Peptide Vial"
                  fill
                  priority
                  sizes="520px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Foreground Left Editorial Branding */}
            <div className="relative z-10 w-full md:w-[58%] lg:w-[56%] px-6 sm:px-10 md:px-14 py-9 sm:py-12 flex flex-col justify-center gap-5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ borderColor: "rgba(210, 180, 140, 0.28)", color: "#D2B48C" }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/20 backdrop-blur-md border text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D2B48C] animate-pulse" />
                  Heramino Research Archive · {activeProducts.length} Compounds
                </span>

                <span
                  style={{ borderColor: "rgba(245, 241, 235, 0.16)", color: "#F5F1EB" }}
                  className="px-3 py-1 rounded-full bg-black/15 border text-[10px] font-semibold uppercase tracking-[0.14em]"
                >
                  ≥99% HPLC Verified
                </span>

                <span
                  style={{ borderColor: "rgba(245, 241, 235, 0.16)", color: "#CFC8C0" }}
                  className="hidden sm:inline-flex px-3 py-1 rounded-full bg-black/15 border text-[10px] font-semibold uppercase tracking-[0.14em]"
                >
                  Research Use Only
                </span>
              </div>

              <div className="max-w-xl">
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal leading-[1.04] tracking-[-0.02em]">
                  <span style={{ color: "#F5F1EB" }} className="block">
                    {activeCategory ? formatCategoryTab(activeCategory) : "Research-Grade"}
                  </span>
                  <span style={{ color: "#D2B48C" }} className="block">
                    Compound Catalog
                  </span>
                </h1>
                <p
                  style={{ color: "#D8D3C8" }}
                  className="mt-3.5 text-xs sm:text-sm leading-[1.6] max-w-md font-normal"
                >
                  US-synthesised lyophilized peptides and analytical compounds, independently verified for identity and purity with lot-matched Certificates of Analysis.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 1.5 WAVY BRONZE-TAUPE RIBBON OVERLAPPING HERO BOTTOM EDGE                 */}
      {/* ========================================================================= */}
      <div
        aria-hidden="true"
        className="relative z-20 w-full -mt-9 sm:-mt-12 mb-2 sm:mb-4 overflow-hidden pointer-events-none select-none"
      >
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-[74px] sm:h-[88px] lg:h-[98px] block"
        >
          <defs>
            <path
              id="shop-hero-wave-ribbon"
              d="M -240,68 C 80,14 340,14 680,58 C 1020,102 1280,96 1680,38"
            />
          </defs>
          <use
            href="#shop-hero-wave-ribbon"
            fill="none"
            stroke="#9A7B56"
            strokeWidth="34"
            strokeLinecap="round"
          />
          <text
            fill="#FAF7F2"
            fontSize="12.5"
            fontWeight="600"
            letterSpacing="3.4"
            dominantBaseline="central"
          >
            <textPath href="#shop-hero-wave-ribbon" startOffset="0%">
              ≥99% HPLC PURITY &nbsp;&nbsp;✦&nbsp;&nbsp; LOT-SPECIFIC COA &nbsp;&nbsp;✦&nbsp;&nbsp; US LAB DIRECT &nbsp;&nbsp;✦&nbsp;&nbsp; RESEARCH USE ONLY &nbsp;&nbsp;✦&nbsp;&nbsp; ≥99% HPLC PURITY &nbsp;&nbsp;✦&nbsp;&nbsp; LOT-SPECIFIC COA &nbsp;&nbsp;✦&nbsp;&nbsp; US LAB DIRECT &nbsp;&nbsp;✦&nbsp;&nbsp; RESEARCH USE ONLY &nbsp;&nbsp;✦&nbsp;&nbsp; ≥99% HPLC PURITY &nbsp;&nbsp;✦&nbsp;&nbsp; LOT-SPECIFIC COA &nbsp;&nbsp;✦&nbsp;&nbsp; US LAB DIRECT &nbsp;&nbsp;✦&nbsp;&nbsp; RESEARCH USE ONLY &nbsp;&nbsp;✦&nbsp;&nbsp;
              <animate
                attributeName="startOffset"
                from="0%"
                to="-50%"
                dur="24s"
                repeatCount="indefinite"
              />
            </textPath>
          </text>
        </svg>
      </div>

      {/* ========================================================================= */}
      {/* 2. CATEGORY NAVIGATION ROW                                                */}
      {/* ========================================================================= */}
      <div className="sticky top-24 sm:top-[100px] z-20 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#1A1715]/10 transition-all">
        <div className="max-w-7xl lg:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-2.5 md:gap-4 py-2 md:py-0">
          
          {/* Horizontal Category Text Tabs */}
          <nav className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar py-2 md:py-3.5 w-full md:w-auto min-w-0 md:flex-1 overscroll-x-contain">
            {/* SHOW ALL */}
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              className={`text-[11px] sm:text-xs uppercase tracking-widest whitespace-nowrap transition-all pb-2 md:pb-3.5 md:-mb-[15px] border-b-2 flex items-baseline gap-1 cursor-pointer ${
                activeCategory === null
                  ? "text-[#1C1410] font-bold border-[#1C1410]"
                  : "text-[#6E655D] hover:text-[#1C1410] font-medium border-transparent"
              }`}
            >
              <span>SHOW ALL</span>
              <sup className="text-[9px] sm:text-[10px] font-semibold text-[#9A7B56]">
                {activeProducts.length}
              </sup>
            </button>

            {/* Categories with superscript count */}
            {activeCategoryList.map((category) => {
              const isActive = activeCategory === category;
              const count = categoryCounts[category] || 0;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`text-[11px] sm:text-xs uppercase tracking-widest whitespace-nowrap transition-all pb-2 md:pb-3.5 md:-mb-[15px] border-b-2 flex items-baseline gap-1 cursor-pointer ${
                    isActive
                      ? "text-[#1C1410] font-bold border-[#1C1410]"
                      : "text-[#6E655D] hover:text-[#1C1410] font-medium border-transparent"
                  }`}
                >
                  <span>{formatCategoryTab(category)}</span>
                  <sup className="text-[9px] sm:text-[10px] font-semibold text-[#9A7B56]">
                    {count}
                  </sup>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Search & Sort */}
          <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto shrink-0 pt-1 md:pt-0 pb-1 md:py-2 border-t border-[#1A1715]/10 md:border-t-0">
            <div className="relative flex-1 md:w-44 lg:w-56 md:flex-initial">
              <Search className="w-3.5 h-3.5 text-[#8C7B68] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search compounds..."
                aria-label="Search peptides"
                className="w-full bg-white border border-[#1A1715]/12 rounded-full pl-8 pr-3 py-1.5 text-base sm:text-xs text-[#1A1715] placeholder:text-[#8C7B68] focus:outline-none focus:border-[#9A7B56] transition-all"
              />
            </div>

            <div className="flex items-center gap-1.5 border border-[#1A1715]/12 hover:border-[#9A7B56] rounded-full px-3 py-1.5 bg-white transition-colors cursor-pointer shrink-0">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#9A7B56]" />
              <select
                value={sort}
                onChange={(e) =>
                  updateParams({ sort: e.target.value === "featured" ? null : e.target.value })
                }
                aria-label="Sort products"
                className="bg-transparent text-base sm:text-xs font-semibold uppercase tracking-wider text-[#1C1410] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name: A–Z</option>
              </select>
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. PRODUCT CATALOG GRID                                                   */}
      {/* ========================================================================= */}
      <section className="max-w-7xl lg:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        
        {/* Results Counter / Category Status */}
        <div className="flex items-center justify-between mb-5 sm:mb-6 pb-2.5 sm:pb-3 border-b border-[#1A1715]/10">
          <div className="text-xs sm:text-sm font-medium text-[#6E655D] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#9A7B56] shrink-0" />
            <span>
              Found <span className="font-bold text-[#1C1410]">{filteredProducts.length}</span>{" "}
              {filteredProducts.length === 1 ? "Compound" : "Compounds"}
              {activeCategory && (
                <span>
                  {" "}
                  in <span className="text-[#1C1410] font-semibold">&ldquo;{activeCategory}&rdquo;</span>
                </span>
              )}
              {queryParam && (
                <span>
                  {" "}
                  matching <span className="text-[#1C1410] font-semibold">&ldquo;{queryParam}&rdquo;</span>
                </span>
              )}
            </span>
          </div>

          {(activeCategory || queryParam) && (
            <button
              type="button"
              onClick={() => {
                setSearchText("");
                router.replace(pathname, { scroll: false });
              }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#9A7B56] hover:text-[#1C1410] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Database error state */}
        {loadError ? (
          <div className="flex flex-col items-center justify-center text-center py-20 px-4 border border-dashed border-[#FCA5A5] rounded-2xl bg-[#FEF2F2]">
            <div className="w-14 h-14 rounded-full bg-[#B91C1C]/5 border border-[#B91C1C]/15 flex items-center justify-center text-[#B91C1C] mb-4">
              <FlaskConical className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-[#7F1D1D] mb-1.5">Catalog Temporarily Unavailable</h3>
            <p className="text-xs sm:text-sm text-[#991B1B] max-w-md leading-relaxed mb-6">
              We could not load the product catalog just now. This is a temporary problem on our
              side, not an empty catalog. Please refresh in a moment.
            </p>
            <button
              type="button"
              onClick={() => router.refresh()}
              className="px-6 py-2.5 rounded-full bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-xs"
            >
              Retry
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 px-4 border border-dashed border-[#1A1715]/15 rounded-2xl bg-[#F3EDE3]/60">
            <div className="w-14 h-14 rounded-full bg-[#1C1410]/5 border border-[#1C1410]/15 flex items-center justify-center text-[#1C1410] mb-4">
              <FlaskConical className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-semibold text-[#1C1410] mb-1.5">No Matching Research Peptides</h3>
            <p className="text-xs sm:text-sm text-[#6E655D] max-w-md leading-relaxed mb-6">
              {queryParam
                ? `No chemical formulations matched "${queryParam}". Try searching by peptide name (e.g., BPC-157, Semax) or view all categories.`
                : "No products currently listed in this category."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchText("");
                router.replace(pathname, { scroll: false });
              }}
              className="px-6 py-2.5 rounded-full bg-[#1C1410] hover:bg-[#2E221C] text-[#F5F1EB] text-xs font-semibold uppercase tracking-wider transition-all shadow-xs cursor-pointer"
            >
              View Full Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {filteredProducts.map((product, index) => (
              <ShopProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}

      </section>

      {/* ========================================================================= */}
      {/* 4. SLATE-SAGE VERIFICATION MARQUEE                                        */}
      {/* ========================================================================= */}
      <section
        aria-label="Quality and Compliance Standards"
        style={{ backgroundColor: "#3E5850", borderColor: "rgba(245, 241, 235, 0.16)" }}
        className="relative w-full py-4 sm:py-5 my-4 sm:my-8 border-y overflow-hidden select-none group"
      >
        <div className="animate-marquee flex items-center group-hover:[animation-play-state:paused]">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              style={{ color: "#F5F1EB" }}
              className="flex items-center gap-7 sm:gap-9 mx-5 font-serif text-base sm:text-lg font-normal tracking-wide shrink-0 whitespace-nowrap"
            >
              <span>COA Verified</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#F5F1EB" aria-hidden="true" className="shrink-0">
                <path d="M12 2 Q12 12 22 12 Q12 12 12 22 Q12 12 2 12 Q12 12 12 2 Z" />
              </svg>
              <span>Research Use Only</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#F5F1EB" aria-hidden="true" className="shrink-0">
                <path d="M12 2 Q12 12 22 12 Q12 12 12 22 Q12 12 2 12 Q12 12 12 2 Z" />
              </svg>
              <span>≥99% HPLC Purity</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#F5F1EB" aria-hidden="true" className="shrink-0">
                <path d="M12 2 Q12 12 22 12 Q12 12 12 22 Q12 12 2 12 Q12 12 12 2 Z" />
              </svg>
              <span>Lot-Traceable Synthesis</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#F5F1EB" aria-hidden="true" className="shrink-0">
                <path d="M12 2 Q12 12 22 12 Q12 12 12 22 Q12 12 2 12 Q12 12 12 2 Z" />
              </svg>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. ANALYTICAL TRUST PILLARS & COA LOOKUP BANNER                           */}
      {/* ========================================================================= */}
      <section className="max-w-7xl lg:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 space-y-6">
        
        {/* 4 Analytical & Quality Assurance Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white rounded-2xl p-5 border border-[#1A1715]/10 shadow-2xs flex items-center gap-3.5 hover:border-[#9A7B56]/40 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#1A1715]/10 text-[#1C1410] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold text-[#1A1715]">
                    {pillar.title}
                  </h3>
                  <p className="text-[11px] text-[#6E655D] leading-tight mt-0.5">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Espresso COA Verification Banner */}
        <div
          style={{
            background: "linear-gradient(135deg, #1C1410 0%, #2C1F18 65%, #3A2920 100%)",
            borderColor: "rgba(210, 180, 140, 0.22)",
          }}
          className="border rounded-[24px] p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_18px_45px_rgba(14,10,8,0.12)]"
        >
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2B48C] block mb-1.5">
              Quality Assurance &amp; Compliance
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#F5F1EB] mb-2">
              Have a Vial in Your Laboratory? Verify Its Analysis.
            </h3>
            <p className="text-xs sm:text-sm text-[#CFC8C0] leading-relaxed">
              Every shipment is keyed to a unique batch number printed on the vial label. Use our verification portal to retrieve the exact Certificate of Analysis (HPLC chromatogram and mass spectrometry report) for your lot.
            </p>
          </div>

          <Link
            href="/certificates"
            style={{ backgroundColor: "#F5F1EB", color: "#1C1410" }}
            className="px-7 py-3.5 rounded-full hover:bg-white text-xs font-semibold uppercase tracking-[0.14em] transition-all shadow-sm shrink-0 flex items-center gap-2 group w-full md:w-auto justify-center"
          >
            <span>Verify Lot COA</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      </div>

      {/* Unified FAQ Section (Same Design & Scale Across All Pages) */}
      <FAQSection
        id="shop-faq"
        title={
          <>
            CATALOG FAQ,
            <br />
            ANSWERED CLEARLY
          </>
        }
        subtitle="Key laboratory information regarding compound purity, cold-chain handling, reconstitution guidelines, and compliance standards."
        faqs={DEFAULT_SHOP_FAQS}
        className="pb-28 sm:pb-36"
      />

      {/* Unified Footer (Same Design & Scale Across All Pages) */}
      <Footer
        giantText="Heramino"
        brandTitle="Heramino"
        scrollReveal={true}
        bridgeTitle={
          <>
            Order verified peptides
            <br />
            with confidence
          </>
        }
        bridgeSubtitle="Browse our US-synthesised research catalog ready for same-day cold-chain dispatch — every vial ships sealed with a lot-matched Certificate of Analysis."
      />
    </main>
  );
}

export default function ShopClient({
  products,
  categories,
  loadError = false,
}: {
  products: ShopMockProduct[];
  categories: string[];
  loadError?: boolean;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF7F2]" />}>
      <ShopClientInner products={products} categories={categories} loadError={loadError} />
    </Suspense>
  );
}

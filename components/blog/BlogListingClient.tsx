"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search, X, Calendar, Clock, FlaskConical, Check } from "lucide-react";
import type { BlogPost } from "@/lib/types/blog";
import { formatBlogDate, resolveBlogMediaUrl } from "@/lib/types/blog";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import Breadcrumbs from "@/components/nav/Breadcrumbs";

const HOMEPAGE_BLOG_IMAGES = [
  "/assets/heramino-blog-1.jpg",
  "/assets/heramino-blog-2.jpg",
  "/assets/heramino-blog-3.jpg",
  "/assets/heramino-blog-4.jpg",
];

function resolveHomepageBlogImage(
  media: BlogPost["featuredImage"],
  fallbackIndex: number
): string {
  const src = resolveBlogMediaUrl(media);
  const fallback = HOMEPAGE_BLOG_IMAGES[fallbackIndex % HOMEPAGE_BLOG_IMAGES.length];
  if (!src || src === "/placeholder-wide.svg") {
    return fallback;
  }
  const legacyMatch = src.match(/^\/blog-(\d+)\.jpg$/i);
  if (legacyMatch) {
    const idx = Math.max(0, Number(legacyMatch[1]) - 1);
    return HOMEPAGE_BLOG_IMAGES[idx % HOMEPAGE_BLOG_IMAGES.length];
  }
  return src;
}

interface BlogListingClientProps {
  initialPosts: BlogPost[];
}

export default function BlogListingClient({ initialPosts }: BlogListingClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Extract distinct categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    initialPosts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [initialPosts]);

  // First post is featured
  const featuredPost = initialPosts[0];
  const gridPool = initialPosts.slice(1);

  // Filter gridPool by category and live search query (featured post is NEVER in the grid)
  const filteredGridPosts = useMemo(() => {
    return gridPool.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" || p.category?.toLowerCase() === selectedCategory.toLowerCase();
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        p.title.toLowerCase().includes(query) ||
        (p.excerpt && p.excerpt.toLowerCase().includes(query)) ||
        (p.category && p.category.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [gridPool, selectedCategory, searchQuery]);

  const visiblePosts = filteredGridPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredGridPosts.length;

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setNewsletterEmail("");
      setTimeout(() => setNewsletterSubscribed(false), 5000);
    }
  };

  return (
    <div
      style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif", backgroundColor: "#FAF7F2" }}
      className="min-h-screen text-[#1C1410]"
    >
      {/* =========================================================================
          1. CLEAN IVORY TOP BAND: TITLE, CATEGORY PILLS & CARDLESS FEATURED SPLIT
          ========================================================================= */}
      <section className="bg-white pt-28 sm:pt-36 pb-14 sm:pb-20 px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto w-full">
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Blog" },
              ]}
            />
          </div>

          {/* Clean Editorial Heading + Search */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-7">
            <h1
              style={{ color: "#1C1410" }}
              className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.025em] leading-[1.08]"
            >
              Blog &amp;{" "}
              <span
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="italic font-normal text-[#9A7B56]"
              >
                articles
              </span>
            </h1>

            {/* Subtle Live Search Input */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6E655D]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(6);
                }}
                placeholder="Search articles..."
                className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#E4DDD3] focus:border-[#9A7B56] text-xs sm:text-sm text-[#1C1410] placeholder-[#8C837A] outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E655D] hover:text-[#1C1410] cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills directly beneath heading (matching reference) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 scrollbar-none">
            {categories.map((cat) => {
              const isSelected = selectedCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleCount(6);
                  }}
                  style={
                    isSelected
                      ? { backgroundColor: "#1C1410", color: "#FAF7F2" }
                      : undefined
                  }
                  className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? "font-semibold"
                      : "bg-white text-[#5C534A] hover:text-[#1C1410] border border-[#E4DDD3] hover:border-[#9A7B56]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Cardless 12-Col Featured Split (matching reference) */}
          {featuredPost && (
            <Link
              href={`/blog/${featuredPost.slug ?? featuredPost.id}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-stretch"
            >
              {/* Left Rounded Image (7 cols) */}
              <div className="lg:col-span-7 relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#EFEBE4]">
                <img
                  src={resolveHomepageBlogImage(featuredPost.featuredImage, 0)}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Right Content (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between py-1">
                <div>
                  <span
                    style={{ backgroundColor: "#F4F1EA", color: "#5C544D" }}
                    className="inline-flex items-center px-3 py-1 rounded-md text-[11px] font-medium mb-4"
                  >
                    {featuredPost.category || "Metabolic Research"}
                  </span>

                  <h2
                    style={{ color: "#1C1410" }}
                    className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-tight leading-[1.18] mb-4 group-hover:opacity-75 transition-opacity"
                  >
                    {featuredPost.title}
                  </h2>

                  {featuredPost.excerpt && (
                    <p
                      style={{ color: "#6E655D" }}
                      className="text-sm leading-[1.65] line-clamp-4"
                    >
                      {featuredPost.excerpt}
                    </p>
                  )}
                </div>

                <div className="pt-6">
                  <span
                    style={{ backgroundColor: "#1C1410", color: "#FAF7F2" }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-xs font-semibold tracking-wide group-hover:bg-[#2A1F19] transition-colors"
                  >
                    <span>Read more</span>
                  </span>
                </div>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* =========================================================================
          2. WARM CREAM LOWER GRID BAND: "LATEST INSIGHTS AND TRENDS"
          ========================================================================= */}
      <section className="bg-[#FAF7F2] border-t border-[#E4DDD3] py-14 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto w-full">
          {/* Section Header with dot eyebrow */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#5C534A] font-medium mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1C1410]" />
                <span>Blog and articles</span>
              </div>
              <h2
                style={{ color: "#1C1410" }}
                className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.02em] leading-[1.12]"
              >
                Latest insights and{" "}
                <span
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  className="italic font-normal text-[#9A7B56]"
                >
                  trends
                </span>
              </h2>
            </div>

            <span className="text-xs text-[#6E655D] font-medium">
              {filteredGridPosts.length} Research {filteredGridPosts.length === 1 ? "Article" : "Articles"}
            </span>
          </div>

          {filteredGridPosts.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-20 px-4 rounded-2xl bg-white border border-[#E4DDD3]">
              <FlaskConical className="w-10 h-10 text-[#9A7B56] mb-3" strokeWidth={1.5} />
              <h3
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="text-2xl text-[#1C1410] mb-1"
              >
                No matching monographs found
              </h3>
              <p className="text-xs sm:text-sm text-[#6E655D] max-w-sm mb-5">
                No articles match your current search query &quot;{searchQuery}&quot; in {selectedCategory}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                style={{ backgroundColor: "#1C1410", color: "#FAF7F2" }}
                className="px-6 py-2.5 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              {/* Minimalist Cardless 3-Column Grid (matching reference) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                {visiblePosts.map((post, idx) => {
                  const postImageUrl = resolveHomepageBlogImage(post.featuredImage, idx + 1);
                  return (
                    <Link
                      key={post.id}
                      href={`/blog/${post.slug ?? post.id}`}
                      className="group flex flex-col"
                    >
                      {/* Clean Rounded Image */}
                      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#EFEBE4] mb-4">
                        <img
                          src={postImageUrl}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                      </div>

                      {/* Tag Pill */}
                      {post.category && (
                        <span
                          style={{ backgroundColor: "#EFEBE4", color: "#5C544D" }}
                          className="self-start inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium mb-2.5"
                        >
                          {post.category}
                        </span>
                      )}

                      {/* Title */}
                      <h3
                        style={{ color: "#1C1410" }}
                        className="text-base sm:text-lg font-semibold leading-snug tracking-tight line-clamp-2 group-hover:text-[#9A7B56] transition-colors mb-2"
                      >
                        {post.title}
                      </h3>

                      {/* Concise Excerpt */}
                      {post.excerpt && (
                        <p className="text-xs sm:text-sm text-[#6E655D] leading-relaxed line-clamp-2">
                          {post.excerpt}
                        </p>
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Load More Button */}
              {hasMore && (
                <div className="mt-12 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    style={{ backgroundColor: "#1C1410", color: "#FAF7F2" }}
                    className="px-7 py-3 rounded-lg text-xs font-semibold tracking-wide hover:bg-[#2A1F19] transition-colors cursor-pointer"
                  >
                    Load More ({filteredGridPosts.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* =========================================================================
          3. HERAMINO RESEARCH DISPATCH (DARK ESPRESSO BAND)
          ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#0E0A08] text-[#F5F1EB] border-t border-[#D2B48C]/15">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1C1410] border border-[#D2B48C]/25 text-[#D2B48C] text-[10.5px] uppercase tracking-[0.18em] font-semibold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D2B48C]" />
            <span>Heramino Research Dispatch</span>
          </div>

          <h2
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            className="text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#F5F1EB] tracking-tight mb-3"
          >
            Receive Peer-Reviewed Peptide Monographs
          </h2>

          <p className="text-sm sm:text-base text-[#CFC8C0] max-w-xl mx-auto mb-8 leading-relaxed">
            Subscribe to our scientific bulletin for synthesis analyses, HPLC purity benchmarks, and analytical protocols delivered directly to your inbox.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex items-center relative">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="researcher@institution.edu"
              required
              className="w-full pl-5 pr-28 py-3.5 rounded-full bg-[#16110E] border border-[#D2B48C]/25 focus:border-[#D2B48C] text-xs sm:text-sm text-[#F5F1EB] placeholder-[#8C837A] outline-none transition-all"
            />
            <button
              type="submit"
              style={{ backgroundColor: "#F5F1EB", color: "#1A1715" }}
              className="absolute right-1.5 px-5 py-2 rounded-full hover:bg-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Subscribe
            </button>
          </form>

          {newsletterSubscribed && (
            <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#D2B48C] font-semibold">
              <Check className="w-4 h-4" />
              <span>Thank you. You have been added to the research dispatch.</span>
            </div>
          )}

          <p className="text-[11px] text-[#8C837A] mt-4">
            Strictly Research Use Only &bull; No marketing spam &bull; Unsubscribe anytime
          </p>
        </div>
      </section>

      {/* =========================================================================
          4. BLOG RESEARCH & METHODOLOGY FAQ SECTION
          ========================================================================= */}
      <FAQSection
        id="blog-faq"
        badgeText="Scientific & Literature FAQ"
        title={
          <>
            Research Inquiries &amp; <br />
            Methodology
          </>
        }
        subtitle="Key scientific guidance regarding peptide analytical literature, HPLC chromatogram interpretation, and laboratory compliance standards."
        calloutTitle="Have a Specific Literature Question?"
        calloutText="Can't find the citation or synthesis protocol you need? Send an inquiry directly to our scientific writing and technical review team."
        calloutButtonText="Contact Science Team"
        calloutButtonLink="/contact-us"
      />

      {/* RUO FOOTER DISCLAIMER */}
      <section className="py-8 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#F2ECE4] border-t border-[#1A1715]/10">
        <div className="max-w-7xl mx-auto rounded-2xl bg-white border border-[#1A1715]/10 p-5 sm:p-6 text-xs text-[#5C544D] leading-relaxed">
          <p>
            <strong className="text-[#1A1715] font-semibold uppercase mr-1.5 tracking-wide">
              Research Use Only (RUO) Notice:
            </strong>
            The educational materials, biochemical pathways, and analytical monographs published in the Heramino Knowledge Base are prepared solely for qualified scientific researchers and academic institutions. Products referenced are designated strictly for in vitro laboratory research and are not approved for human or veterinary diagnostic or therapeutic applications.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
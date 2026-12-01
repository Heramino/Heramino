"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Plus } from "lucide-react";
import type { BlogPost } from "@/lib/types/blog";
import { formatBlogDate, resolveBlogMediaUrl } from "@/lib/types/blog";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";

const HOMEPAGE_BLOG_IMAGES = [
  "/assets/heramino-blog-1.jpg",
  "/assets/heramino-blog-2.jpg",
  "/assets/heramino-blog-3.jpg",
  "/assets/heramino-blog-4.jpg",
];

function resolveArticleImage(src: string | undefined, fallbackIndex = 0): string {
  const fallback = HOMEPAGE_BLOG_IMAGES[fallbackIndex % HOMEPAGE_BLOG_IMAGES.length];
  if (!src || src === "/placeholder-wide.svg") return fallback;
  const match = src.match(/^\/blog-(\d+)\.jpg$/i);
  if (match) {
    const idx = Math.max(0, Number(match[1]) - 1);
    return HOMEPAGE_BLOG_IMAGES[idx % HOMEPAGE_BLOG_IMAGES.length];
  }
  return src;
}

interface ModernBlogArticleProps {
  post: BlogPost;
  allPosts: BlogPost[];
  slug: string;
}

export default function ModernBlogArticle({ post, allPosts, slug }: ModernBlogArticleProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const tocItems = React.useMemo(() => {
    const list: { id: string; label: string }[] = [];
    (post.structuredSections ?? []).forEach((sec) => {
      list.push({ id: sec.id, label: sec.heading });
    });
    if (post.limitations && post.limitations.length > 0) {
      list.push({ id: "section-limitations", label: "Research Scope & Limitations" });
    }
    if (post.conclusion) {
      list.push({ id: "section-conclusion", label: "Conclusion" });
    }
    if (post.faqs && post.faqs.length > 0) {
      list.push({ id: "section-faqs", label: "Frequently Asked Questions" });
    }
    if (post.references && post.references.length > 0) {
      list.push({ id: "section-references", label: "References" });
    }
    return list;
  }, [post]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100;
      const top = el.getBoundingClientRect().top - document.body.getBoundingClientRect().top - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const relatedPosts = React.useMemo(() => {
    const matching = allPosts.filter(
      (p) => (p.slug ?? p.id) !== slug && p.category?.toLowerCase() === post.category?.toLowerCase()
    );
    const fallbacks = allPosts.filter(
      (p) => (p.slug ?? p.id) !== slug && !matching.some((m) => m.id === p.id)
    );
    return [...matching, ...fallbacks].slice(0, 3);
  }, [allPosts, post.category, slug]);

  const rawHeroUrl = resolveBlogMediaUrl(post.featuredImage);
  const imageUrl = resolveArticleImage(rawHeroUrl, 0);
  const nextStory = post.nextRead ?? (relatedPosts[0] ? { slug: relatedPosts[0].slug ?? String(relatedPosts[0].id), title: relatedPosts[0].title } : undefined);
  const pullQuoteText = post.keyTakeaways?.[0]?.text || post.introScope;

  return (
    <div
      style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif", backgroundColor: "#FAF7F2" }}
      className="min-h-screen text-[#1C1410]"
    >
      {/* =========================================================================
          1. EDITORIAL TOP BAR: BREADCRUMBS & "NEXT MONOGRAPH"
          ========================================================================= */}
      <div className="bg-white pt-24 sm:pt-28 pb-4 px-4 sm:px-8 lg:px-14 border-b border-[#E4DDD3]/70">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56] hover:text-[#1C1410] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Archive</span>
            </Link>
            <span className="text-[#D2B48C]">/</span>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/blog" },
                { label: post.category || "Article" },
              ]}
            />
          </div>

          {nextStory && (
            <Link
              href={`/blog/${nextStory.slug}`}
              className="hidden md:block text-right group max-w-[260px]"
            >
              <span className="block text-[9.5px] uppercase tracking-[0.2em] text-[#8C837A]">
                Next Monograph
              </span>
              <span className="block text-xs font-semibold text-[#1C1410] group-hover:text-[#9A7B56] transition-colors line-clamp-1">
                {nextStory.title}
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* =========================================================================
          2. CENTERED EDITORIAL HEADER (BOXED TAG, SERIF H1, SLASH META, DROP-CAP)
          ========================================================================= */}
      <article className="bg-white">
        <header className="pt-12 sm:pt-16 pb-10 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            {post.category && (
              <div className="inline-block border border-[#1C1410] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1C1410] mb-6">
                {post.category}
              </div>
            )}

            <h1
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              className="text-3xl sm:text-5xl lg:text-[54px] font-normal text-[#1C1410] leading-[1.1] tracking-tight mb-5"
            >
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10.5px] uppercase tracking-[0.18em] text-[#8C837A]">
              <span>
                By <strong className="text-[#1C1410] font-semibold">Heramino Research Team</strong>
              </span>
              {post.publishedAt && (
                <>
                  <span>/</span>
                  <span>{formatBlogDate(post.publishedAt)}</span>
                </>
              )}
              {post.readTime && (
                <>
                  <span>/</span>
                  <span>{post.readTime}</span>
                </>
              )}
            </div>
          </div>

          {/* Drop-Cap Opening Lead */}
          {(post.shortAnswer || post.excerpt) && (
            <div className="max-w-2xl mx-auto mt-10 sm:mt-12">
              <p className="text-[15px] sm:text-base text-[#3D352E] leading-[1.85] first-letter:float-left first-letter:text-5xl sm:first-letter:text-[56px] first-letter:leading-[0.82] first-letter:mr-3.5 first-letter:mt-1.5 first-letter:font-serif first-letter:font-semibold first-letter:text-[#1C1410]">
                {post.shortAnswer || post.excerpt}
              </p>
            </div>
          )}

          {/* Editorial Pull-Quote */}
          {pullQuoteText && (
            <blockquote className="max-w-xl mx-auto mt-10 sm:mt-12 pl-6 sm:pl-8 relative">
              <span
                aria-hidden="true"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="absolute -top-3 left-0 text-5xl text-[#D2B48C] leading-none select-none"
              >
                &ldquo;
              </span>
              <p
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="text-xl sm:text-2xl text-[#1C1410] leading-[1.35] italic"
              >
                {pullQuoteText}
              </p>
              <footer className="mt-3 text-[10px] uppercase tracking-[0.2em] text-[#8C837A]">
                Heramino Analytical Standard
              </footer>
            </blockquote>
          )}
        </header>

        {/* =======================================================================
            3. WIDE EDITORIAL FEATURED IMAGE + CAPTION
            ======================================================================= */}
        <figure className="max-w-5xl mx-auto px-4 sm:px-6 my-4 sm:my-8">
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/10] overflow-hidden rounded-xl bg-[#EFEBE4]">
            <img
              src={imageUrl}
              alt={
                post.featuredImage && typeof post.featuredImage === "object" && post.featuredImage.alt
                  ? post.featuredImage.alt
                  : `${post.title} laboratory research figure`
              }
              className="w-full h-full object-cover object-center"
            />
          </div>
          <figcaption className="mt-3 text-center text-[10px] uppercase tracking-[0.22em] text-[#8C837A]">
            Laboratory Analytical Figure &bull; HPLC Verification &amp; Research Standard
          </figcaption>
        </figure>

        {/* =======================================================================
            4. CENTERED LONG-FORM BODY STREAM (max-w-2xl)
            ======================================================================= */}
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
          {/* Minimal Inline Section Jump-List */}
          {tocItems.length > 0 && (
            <nav
              aria-label="In this article"
              className="py-5 border-y border-[#E4DDD3]"
            >
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A7B56] mb-3">
                In This Monograph
              </span>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {tocItems.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="text-xs text-[#5C534A] hover:text-[#1C1410] transition-colors text-left cursor-pointer"
                  >
                    <span className="text-[#9A7B56] mr-1.5 font-medium">0{idx + 1}.</span>
                    <span className="underline decoration-[#E4DDD3] underline-offset-4 hover:decoration-[#9A7B56]">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </nav>
          )}

          {/* Intro & Research Scope */}
          {post.introScope && (
            <p className="text-[15px] sm:text-base text-[#3D352E] leading-[1.85]">
              {post.introScope}
            </p>
          )}

          {/* Key Takeaways Hairline Ledger */}
          {post.keyTakeaways && post.keyTakeaways.length > 1 && (
            <section className="py-6 border-y border-[#E4DDD3] space-y-3">
              <h2
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="text-2xl font-normal text-[#1C1410]"
              >
                Key Laboratory Findings
              </h2>
              <ul className="space-y-2.5 text-sm text-[#4A4139] leading-relaxed">
                {post.keyTakeaways.map((item, idx) => (
                  <li key={item.id ?? idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9A7B56] mt-2 shrink-0" />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Structured Sections */}
          {(post.structuredSections ?? []).map((sec, sIdx) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-28 space-y-5">
              <h2
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="text-2xl sm:text-3xl font-normal text-[#1C1410] leading-snug pt-2"
              >
                {sec.heading}
              </h2>

              {sec.content && (
                <p className="text-[15px] sm:text-base text-[#3D352E] leading-[1.85]">
                  {sec.content}
                </p>
              )}

              {(sec.subsections ?? []).map((sub, subIdx) => (
                <div key={subIdx} className="space-y-2 pt-1">
                  <h3 className="text-base sm:text-lg font-semibold text-[#1C1410] tracking-tight">
                    {sub.heading}
                  </h3>
                  <p className="text-[15px] sm:text-base text-[#3D352E] leading-[1.85]">
                    {sub.content}
                  </p>
                </div>
              ))}

              {sec.table && (
                <div className="my-6 rounded-xl overflow-hidden border border-[#E4DDD3] bg-[#FAF7F2]">
                  {sec.table.caption && (
                    <div className="px-4 py-3 bg-[#F2ECE4] border-b border-[#E4DDD3] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#1C1410]">
                      {sec.table.caption}
                    </div>
                  )}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-white text-[#1C1410] font-semibold border-b border-[#E4DDD3]">
                        <tr>
                          {sec.table.headers.map((h, hIdx) => (
                            <th key={hIdx} className="p-3 sm:p-4 whitespace-nowrap">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E4DDD3] text-[#4A4139]">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-white/60">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="p-3 sm:p-4">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {sec.image && (
                <figure className="my-6">
                  <div className="rounded-xl overflow-hidden bg-[#EFEBE4]">
                    <img
                      src={resolveArticleImage(sec.image.url, sIdx + 1)}
                      alt={sec.image.alt}
                      className="w-full h-[240px] sm:h-[320px] object-cover"
                    />
                  </div>
                  {sec.image.caption && (
                    <figcaption className="mt-2.5 text-center text-[10.5px] uppercase tracking-[0.14em] text-[#8C837A]">
                      {sec.image.caption}
                    </figcaption>
                  )}
                </figure>
              )}
            </section>
          ))}

          {/* Limitations */}
          {post.limitations && post.limitations.length > 0 && (
            <section id="section-limitations" className="scroll-mt-28 space-y-3 pt-4 border-t border-[#E4DDD3]">
              <h2
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="text-2xl sm:text-3xl font-normal text-[#1C1410]"
              >
                Research Scope &amp; Limitations
              </h2>
              <ul className="space-y-2 list-disc list-inside text-sm text-[#4A4139] leading-relaxed">
                {post.limitations.map((lim, idx) => (
                  <li key={idx}>{lim}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Conclusion */}
          {post.conclusion && (
            <section id="section-conclusion" className="scroll-mt-28 space-y-3 pt-4 border-t border-[#E4DDD3]">
              <h2
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="text-2xl sm:text-3xl font-normal text-[#1C1410]"
              >
                Conclusion &amp; Research Bottom Line
              </h2>
              <p className="text-[15px] sm:text-base text-[#3D352E] leading-[1.85]">
                {post.conclusion}
              </p>
            </section>
          )}

          {/* RUO Notice (Warm Parchment instead of bright yellow) */}
          <section
            id="section-ruo"
            className="scroll-mt-28 rounded-xl bg-[#F2ECE4] border border-[#D2B48C]/45 p-6 space-y-2"
          >
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7B56] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9A7B56]" />
              <span>Research Use Only (RUO) Notice</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#4A4139] leading-relaxed">
              {post.ruoStatement ||
                "All peptide compounds, molecular pathways, and chemical structures discussed in this article are presented exclusively for in vitro laboratory research and academic study. Heramino does not provide dosing, reconstitution protocols, therapeutic guidance, or human administration information under any circumstances."}
            </p>
          </section>

          {/* Editorial FAQ Accordion */}
          {post.faqs && post.faqs.length > 0 && (
            <section id="section-faqs" className="scroll-mt-28 pt-4">
              <h2
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="text-2xl sm:text-3xl font-normal text-[#1C1410] mb-5"
              >
                Frequently Asked Questions
              </h2>
              <div className="border-t border-b border-[#E4DDD3] divide-y divide-[#E4DDD3]">
                {post.faqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div key={faq.id ?? index}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className="w-full text-left py-4 flex items-center justify-between gap-4 cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span className="text-sm font-medium text-[#1C1410] leading-snug">
                          {faq.question}
                        </span>
                        <Plus
                          className={`w-4 h-4 text-[#9A7B56] shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-45" : ""
                          }`}
                        />
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden min-h-0">
                          <p className="pb-4 text-xs sm:text-sm text-[#5C534A] leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Primary Scientific References */}
          {post.references && post.references.length > 0 && (
            <section id="section-references" className="scroll-mt-28 pt-4 space-y-3">
              <h2
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="text-2xl font-normal text-[#1C1410]"
              >
                Primary Scientific References
              </h2>
              <ol className="space-y-2.5 list-none p-0">
                {post.references.map((ref, idx) => (
                  <li
                    key={ref.id ?? idx}
                    className="py-2.5 border-b border-[#E4DDD3]/70 text-xs text-[#5C534A] flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="text-[#9A7B56] font-semibold shrink-0">[{idx + 1}]</span>
                      <span className="leading-relaxed">{ref.citationText}</span>
                    </div>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="text-[#9A7B56] hover:text-[#1C1410] shrink-0"
                      title="View primary publication"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Centered CTA Pill + Centered Author Signature (matching reference) */}
          <div className="pt-8 text-center space-y-4">
            <Link
              href="/shop"
              style={{ backgroundColor: "#1C1410", color: "#FAF7F2" }}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-[#2A1F19] transition-colors"
            >
              <span>Explore Research Catalog</span>
            </Link>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C837A]">
              ≥99% HPLC Verified &bull;{" "}
              <Link href="/certificates" className="underline hover:text-[#1C1410]">
                Verify Lot COA Reports
              </Link>
            </p>
          </div>

          <div className="pt-10 mt-10 border-t border-[#E4DDD3] text-center">
            <div className="w-12 h-12 rounded-full bg-[#1C1410] mx-auto mb-3 flex items-center justify-center overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icon.png" alt="Heramino Research Team" className="w-6 h-6 object-contain invert" />
            </div>
            <p
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              className="text-lg font-medium text-[#1C1410]"
            >
              Heramino Research Team
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C837A] mt-0.5">
              Reviewed by In-House Research Chemists &bull; support@heraminolab.com
            </p>
          </div>
        </div>
      </article>

      {/* =========================================================================
          5. 4-COLUMN EDITORIAL MOSAIC STRIP (MATCHING REFERENCE BOTTOM)
          ========================================================================= */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-[#E4DDD3] bg-white">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {/* Col 1: Featured Dark Image Overlay Card */}
            {relatedPosts[0] && (
              <Link
                href={`/blog/${relatedPosts[0].slug ?? relatedPosts[0].id}`}
                className="group relative min-h-[280px] overflow-hidden flex flex-col justify-center items-center text-center p-8 bg-[#1C1410] text-[#FAF7F2]"
              >
                <img
                  src={resolveArticleImage(resolveBlogMediaUrl(relatedPosts[0].featuredImage), 1)}
                  alt={relatedPosts[0].title}
                  className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="relative z-10">
                  {relatedPosts[0].category && (
                    <span className="inline-block border border-[#FAF7F2]/70 px-3 py-0.5 text-[9.5px] uppercase tracking-[0.2em] mb-3">
                      {relatedPosts[0].category}
                    </span>
                  )}
                  <h3
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    className="text-xl font-normal leading-snug line-clamp-2 mb-2"
                  >
                    {relatedPosts[0].title}
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#D2B48C]">
                    Heramino Research
                  </span>
                </div>
              </Link>
            )}

            {/* Col 2: Two-Row Minimal Editorial Stack */}
            <div className="bg-[#FAF7F2] border-y sm:border-y-0 sm:border-x border-[#E4DDD3] flex flex-col divide-y divide-[#E4DDD3] min-h-[280px]">
              {relatedPosts[1] && (
                <Link
                  href={`/blog/${relatedPosts[1].slug ?? relatedPosts[1].id}`}
                  className="flex-1 flex flex-col items-center justify-center text-center p-6 hover:bg-[#F2ECE4]/70 transition-colors"
                >
                  <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#9A7B56] mb-1.5">
                    Most Popular
                  </span>
                  <h4
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    className="text-lg text-[#1C1410] leading-snug line-clamp-2"
                  >
                    {relatedPosts[1].title}
                  </h4>
                </Link>
              )}
              {relatedPosts[2] && (
                <Link
                  href={`/blog/${relatedPosts[2].slug ?? relatedPosts[2].id}`}
                  className="flex-1 flex flex-col items-center justify-center text-center p-6 hover:bg-[#F2ECE4]/70 transition-colors"
                >
                  <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#9A7B56] mb-1.5">
                    Most Viewed
                  </span>
                  <h4
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    className="text-lg text-[#1C1410] leading-snug line-clamp-2"
                  >
                    {relatedPosts[2].title}
                  </h4>
                </Link>
              )}
            </div>

            {/* Col 3: Espresso / Champagne Topic Spotlight */}
            <Link
              href="/blog"
              className="group relative min-h-[280px] overflow-hidden flex flex-col justify-center items-center text-center p-8 bg-[#0E0A08] text-[#FAF7F2]"
            >
              <img
                src="/assets/heramino-blog-4.jpg"
                alt="Peptide Science Archive"
                className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="relative z-10">
                <span
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  className="block text-2xl sm:text-3xl text-[#D2B48C] italic mb-1"
                >
                  #PeptideScience
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#C4B8AD]">
                  {allPosts.length} Research Monographs
                </span>
              </div>
            </Link>

            {/* Col 4: Related Posts Text Index */}
            <div className="bg-white p-7 flex flex-col justify-center items-center text-center min-h-[280px] border-t lg:border-t-0 lg:border-l border-[#E4DDD3]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1C1410]">
                Related Posts
              </span>
              <span className="w-6 h-px bg-[#9A7B56] my-3" />
              <div className="space-y-4 w-full">
                {relatedPosts.slice(0, 2).map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.slug ?? rel.id}`}
                    className="block group"
                  >
                    <p
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      className="text-base text-[#1C1410] group-hover:text-[#9A7B56] transition-colors line-clamp-1"
                    >
                      {rel.title}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[9.5px] uppercase tracking-[0.18em] text-[#8C837A]">
                      <span>Read Monograph</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
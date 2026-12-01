"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { Menu, Search, User, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CartTriggerButton from "@/components/cart/CartTriggerButton";
import SearchOverlay from "@/components/nav/SearchOverlay";
import { useWishlistStore } from "@/lib/wishlist/store";
// Navigation structured data must point at this site, not at a hardcoded domain. `siteUrl` is
// derived from NEXT_PUBLIC_SITE_URL, the same source app/page.tsx and the sitemap already use,
// so these URLs follow the configured origin instead of being pinned to one host.
import { siteUrl } from "@/lib/siteUrl";

const NAV_LINKS = [
  { label: "Peptides", href: "/shop" },
  { label: "Calculator", href: "/peptide-calculator" },
  { label: "Lab Test", href: "/certificates" },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export interface NavCategoryProduct {
  name: string;
  slug: string;
  image: string | null;
  price: number;
}

export interface NavCategory {
  id: string;
  name: string;
  slug: string;
  products: NavCategoryProduct[];
}

interface SiteNavProps {
  categories?: NavCategory[];
  wishlistCount?: number;
  wishlistProductIds?: string[];
  isAffiliate?: boolean;
}

export default function SiteNav({
  wishlistProductIds = [],
}: SiteNavProps) {
  const setWishlistKeys = useWishlistStore((s) => s.setKeys);
  const wishlistSignature = wishlistProductIds.join(",");
  useEffect(() => {
    setWishlistKeys(wishlistSignature ? wishlistSignature.split(",") : []);
  }, [wishlistSignature, setWishlistKeys]);

  const pathname = usePathname();
  const { status } = useSession();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  const lastScrollY = useRef(0);
  const navRef = useRef<HTMLDivElement>(null);
  const mobileMenuOpenRef = useRef(false);

  useEffect(() => {
    mobileMenuOpenRef.current = mobileMenuOpen;
    if (mobileMenuOpen) {
      setIsVisible(true);
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Global keyboard shortcut to open search (Ctrl+K or Cmd+K) & Escape to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Hide nav on deliberate downward scroll, re-reveal on upward scroll (Desktop only)
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (typeof window !== "undefined" && window.innerWidth < 768) {
        setIsVisible(true);
        return;
      }

      if (!ticking) {
        requestAnimationFrame(() => {
          if (mobileMenuOpenRef.current) {
            setIsVisible(true);
            ticking = false;
            return;
          }
          const currentScrollY = window.scrollY;
          setIsScrolled(currentScrollY > 40);
          if (pathname?.startsWith("/shop") || currentScrollY <= 80) {
            setIsVisible(true);
          } else {
            const delta = currentScrollY - lastScrollY.current;
            if (Math.abs(delta) > 25) {
              setIsVisible(delta < 0);
            }
          }
          lastScrollY.current = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };
    if (pathname?.startsWith("/shop")) {
      setIsVisible(true);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Auth pages render their own layout
  if (pathname.startsWith("/login") || pathname.startsWith("/register")) {
    return null;
  }

  return (
    <>
      {/* Schema.org SiteNavigationElement for Google Sitelinks & AEO Discovery */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: [
              {
                "@type": "SiteNavigationElement",
                position: 1,
                name: "Peptides",
                description: "High-purity research peptides verified by third-party HPLC testing.",
                url: `${siteUrl}/shop`,
              },
              {
                "@type": "SiteNavigationElement",
                position: 2,
                name: "Peptide Reconstitution Calculator",
                description: "Interactive dosage and bacteriostatic water reconstitution calculator.",
                url: `${siteUrl}/peptide-calculator`,
              },
              {
                "@type": "SiteNavigationElement",
                position: 3,
                name: "Lab Test",
                description: "Batch-specific HPLC and mass spectrometry lab testing certificates.",
                url: `${siteUrl}/certificates`,
              },
              {
                "@type": "SiteNavigationElement",
                position: 4,
                name: "About",
                description: "American research peptide supplier committed to verified analytical purity.",
                url: `${siteUrl}/about-us`,
              },
              {
                "@type": "SiteNavigationElement",
                position: 5,
                name: "Contact",
                description: "Contact Heramino customer and laboratory support.",
                url: `${siteUrl}/contact-us`,
              },
            ],
          }),
        }}
      />

      {/* Dimmed backdrop when mobile menu is open */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] bg-black/45 backdrop-blur-xs pointer-events-auto lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Full-Width Dark Translucent Navbar + Top Announcement Strip */}
      <header
        className={`fixed top-0 inset-x-0 z-[90] pointer-events-none transition-transform duration-300 ${
          isVisible ? "translate-y-0 opacity-100" : "md:-translate-y-28 md:opacity-0 translate-y-0 opacity-100"
        }`}
      >
        {/* Top Utility Strip */}
        <div
          style={{ backgroundColor: "#0A0807" }}
          className="w-full border-b border-white/10 pointer-events-auto"
        >
          <div className="max-w-7xl mx-auto h-8 px-3 sm:px-6 flex items-center justify-center gap-2 sm:gap-5 text-[9px] sm:text-[10.5px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#F5F1EB]/85 whitespace-nowrap overflow-hidden">
            <span>Third-Party Documented</span>
            <span className="text-[#D2B48C]/60" aria-hidden="true">•</span>
            <span>Batch Traceability</span>
            <span className="hidden xs:inline text-[#D2B48C]/60" aria-hidden="true">•</span>
            <span className="hidden xs:inline">Research Use Only</span>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <nav
          ref={navRef}
          aria-label="Primary"
          style={{
            backgroundColor: isScrolled ? "rgba(14, 10, 8, 0.96)" : "rgba(14, 10, 8, 0.92)",
          }}
          className={`w-full pointer-events-auto border-b border-white/10 backdrop-blur-xl transition-colors duration-300 ${
            isScrolled ? "shadow-[0_10px_30px_rgba(0,0,0,0.4)]" : ""
          }`}
        >
          <div className="max-w-7xl w-full mx-auto h-16 sm:h-[68px] px-4 sm:px-8 grid grid-cols-2 lg:grid-cols-3 items-center">
            {/* Left Zone: Heramino Logo */}
            <div className="flex items-center">
              <Link
                href="/"
                aria-label="Heramino — Home"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center shrink-0 group touch-manipulation cursor-pointer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/email/logo.png"
                  alt="Heramino"
                  className="h-9 sm:h-10 w-auto object-contain opacity-95 transition-transform group-hover:scale-[1.03]"
                />
              </Link>
            </div>

            {/* Center Zone (Desktop): Editorial Serif Links */}
            <ul
              role="list"
              className="hidden lg:flex items-center justify-center gap-8 xl:gap-11 font-cormorant text-[16px] tracking-[0.02em] text-white/85"
            >
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`transition-colors whitespace-nowrap py-1 ${
                        active ? "text-white font-semibold" : "text-white/80 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Right Zone: Search, Account | Bag (+ Mobile Menu Toggle) */}
            <div className="flex items-center justify-end gap-1.5 sm:gap-2.5 text-white/85">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                aria-label="Open search"
                title="Search catalog (Ctrl+K)"
                className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.4} />
              </button>

              <Link
                href={status === "authenticated" ? "/account" : "/login"}
                onClick={() => setMobileMenuOpen(false)}
                aria-label={status === "authenticated" ? "Account" : "Sign in"}
                className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <User className="w-[18px] h-[18px]" strokeWidth={1.4} />
              </Link>

              <span className="hidden sm:block h-5 w-px bg-white/20 mx-0.5" aria-hidden="true" />

              <CartTriggerButton className="p-2 rounded-full !text-white/85 hover:!text-white hover:bg-white/10 transition-colors cursor-pointer" />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileMenuOpen((prev) => !prev);
                }}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
                className="lg:hidden p-2 rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-[18px] h-[18px]" strokeWidth={1.5} />
                ) : (
                  <Menu className="w-[18px] h-[18px]" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Dark Glass Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="lg:hidden pointer-events-auto mt-2 mx-3 sm:mx-6 max-w-md ml-auto rounded-2xl bg-[#05121A]/95 backdrop-blur-xl border border-white/15 shadow-[0_18px_45px_rgba(0,0,0,0.45)] p-5 flex flex-col gap-3 font-cormorant text-base tracking-[0.03em] text-white/90"
            >
              {NAV_LINKS.map((link, idx) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-1.5 hover:text-white transition-colors ${
                    idx < NAV_LINKS.length - 1 ? "border-b border-white/10" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Global Search Overlay */}
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}

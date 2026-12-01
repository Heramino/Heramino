"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Plus,
  Send,
  FlaskConical,
  Activity,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  Play,
  Pause,
  Info,
  GraduationCap,
  Volume2,
  VolumeX,
  Search,
  Menu,
  X,
  ShieldCheck,
  FileCheck2,
  Hexagon,
  Target,
  ThermometerSnowflake,
  User,
  ShoppingBag,
} from "lucide-react";
import Footer from "@/components/Footer";
import ScrollMotion from "@/components/home/ScrollMotion";
import ScrambleText from "@/components/home/ScrambleText";
import CountUp from "@/components/home/CountUp";
import ScrollTextReveal from "@/components/home/ScrollTextReveal";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ShopMockProduct } from "@/lib/shopCardProduct";
import CategoriesSection, { type CategoryCardData } from "@/components/CategoriesSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import BlogSection, { type BlogPostCardData } from "@/components/BlogSection";
import BestSellingProducts from "@/components/BestSellingProducts";
import MilitaryDiscountSection from "@/components/MilitaryDiscountSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/contact/ContactSection";
import FluidVialVisual from "@/components/home/FluidVialVisual";
import HangingSpraysVisual from "@/components/home/HangingSpraysVisual";
import InteractiveBrandChamber from "@/components/home/InteractiveBrandChamber";
import KeyPillarsSection from "@/components/home/KeyPillarsSection";
import CoaWaveSection from "@/components/home/CoaWaveSection";
import { useCartStore } from "@/lib/cart/store";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Hero gutter rail. The ring marks the current entry; later entries are greyed. */
const HERO_SECTIONS = [
  { label: "Intro", href: "#sec1" },
  { label: "Expertise", href: "#sec3" },
  { label: "Technology", href: "#sec6" },
  { label: "Services", href: "#sec5" },
  { label: "Contacts", href: "#sec11" },
] as const;

/**
 * Nodes on the nested-ring diagram (00:03 - 00:05), each sitting on one ring's arc.
 *
 * The rings share no centre, so these are solved per ring rather than by one angle sweep:
 * innermost (59,31) r25, third (55,38) r34, second (51.5,44.5) r42.5, outer (50,50) r50 —
 * all in percentages of the square. Moving a ring means re-solving the dots that ride it.
 */
const ORBIT_NODES = [
  { label: "Sequence\nSpecification", left: "61%", top: "6%" },
  { label: "Solid-Phase\nSynthesis", left: "72%", top: "20%" },
  { label: "HPLC\nPurification", left: "31%", top: "20%" },
  { label: "Mass\nConfirmation", left: "66%", top: "41%" },
  { label: "Lyophilisation\nand Sealing", left: "4%", top: "56%" },
  { label: "COA and Lot Release", left: "30%", top: "78%" },
] as const;

interface HomeClientProps {
  products: ShopMockProduct[];
  categories: CategoryCardData[];
  posts: BlogPostCardData[];
}

export default function HomeClient({ products, categories, posts }: HomeClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const openCart = useCartStore((state) => state.openCart);

  // Refresh ScrollTrigger after initial DOM layout settles
  useEffect(() => {
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => clearTimeout(refreshTimer);
  }, []);

  // Dynamic Hero Section Indicator (0-4)
  const [activeHeroSection, setActiveHeroSection] = useState(0);

  // Top header sound & menu state

  // Interactive Team Member Card
  const [activeTeamIndex, setActiveTeamIndex] = useState(0);

  // Hero Flagship Compound Dossier Selector
  const [activeHeroCompound, setActiveHeroCompound] = useState(0);
  const heroCompounds = [
    {
      name: "Retatrutide",
      dose: "10 mg",
      purity: "99.4% HPLC",
      method: "LC-MS Confirmed",
      storage: "2–8 °C Lyophilised",
      category: "Triple-Receptor Agonist",
      href: "/shop?q=Retatrutide",
    },
    {
      name: "BPC-157",
      dose: "5 mg",
      purity: "99.6% HPLC",
      method: "LC-MS Confirmed",
      storage: "2–8 °C Lyophilised",
      category: "Pentadecapeptide",
      href: "/shop?q=BPC-157",
    },
    {
      name: "Semaglutide",
      dose: "5 mg",
      purity: "99.5% HPLC",
      method: "LC-MS Confirmed",
      storage: "2–8 °C Lyophilised",
      category: "GLP-1 Analog",
      href: "/shop?q=Semaglutide",
    },
  ];

  // Bento Accordion Item active
  const [activeBentoItem, setActiveBentoItem] = useState<number | null>(0);

  // Section 4 Bento Water Splash & Vial Drop State & Refs
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const splashContainerRef = useRef<HTMLDivElement>(null);
  const splashVideoRef = useRef<HTMLVideoElement>(null);
  const replayDropRef = useRef<() => void>(() => {});

  const handleReplayDrop = () => {
    replayDropRef.current();
  };

  const timelineSteps = [
    {
      title: "Solid-phase synthesis builds the peptide chain one amino acid at a time.",
      subtitle: "Step 01 - SPPS Assembly",
    },
    {
      title: "The finished chain is cleaved from the resin and precipitated for purification.",
      subtitle: "Step 02 - Cleavage and Workup",
    },
    {
      title: "Reverse-phase HPLC separates the target peptide from synthesis by-products.",
      subtitle: "Step 03 - HPLC Purification",
    },
    {
      title: "Mass spectrometry confirms molecular weight against the expected sequence.",
      subtitle: "Step 04 - Mass Confirmation",
    },
    {
      title: "The purified fraction is freeze-dried to a stable powder and sealed under vacuum.",
      subtitle: "Step 05 - Lyophilisation",
    },
    {
      title: "Each lot is assigned a number and released with its own Certificate of Analysis.",
      subtitle: "Step 06 - COA Release",
    },
  ];

  const stackedCards = [
    {
      title: "Solid-Phase Lyophilized Vials",
      category: "Vacuum Borosilicate",
      badge: "≥99% Lot-Tested",
      image: "/assets/amino-based-water-swirl-poster.webp",
      video: "/assets/amino-based-water-swirl-web.mp4",
      desc: "Vacuum-sealed under nitrogen atmosphere to eliminate oxidation and preserve 24+ month peptide integrity.",
      href: "/shop",
      btnText: "Explore Vials",
      iconType: "flask",
      isFluidAnimated: true,
    },
    {
      title: "Calibrated Metered Nasal Sprays",
      category: "Intranasal Aerosol",
      badge: "0.1ml Precision Mist",
      image: "/assets/format_sprays_suspended_lineup.jpg",
      desc: "Engineered intranasal delivery systems for mucosal neuropeptide and cognitive research sequences.",
      href: "/shop?category=nasal-sprays",
      btnText: "Explore Sprays",
      iconType: "activity",
      isFluidAnimated: false,
      isHangingAnimated: true,
    },
    {
      title: "Synergistic Multi-Peptide Blends",
      category: "Concentrate Matrix",
      badge: "GHK-Cu · BPC · TB · KPV",
      image: "/assets/format_blend_klow_stone.jpg",
      desc: "Multi-sequence research formulations combining complementary peptides into unified research concentrates.",
      href: "/shop",
      btnText: "Explore Blends",
      iconType: "sparkles",
      isFluidAnimated: false,
    },
  ];

  const deckRef = useRef<HTMLElement>(null);
  const scienceRef = useRef<HTMLElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const heroArmRef = useRef<HTMLDivElement>(null);
  const contactSectionRef = useRef<HTMLElement>(null);
  const contactHeadingRef = useRef<HTMLHeadingElement>(null);
  const contactConRef = useRef<HTMLSpanElement>(null);
  const contactTacRef = useRef<HTMLSpanElement>(null);
  const contactTusRef = useRef<HTMLSpanElement>(null);
  const contactCardRef = useRef<HTMLDivElement>(null);
  const labRef = useRef<HTMLElement>(null);
  const labBannerRef = useRef<HTMLDivElement>(null);
  const labCardRef = useRef<HTMLDivElement>(null);
  const labTextRef = useRef<HTMLDivElement>(null);
  const labPurityRef = useRef<HTMLSpanElement>(null);
  const advantagesRef = useRef<HTMLElement>(null);
  const webinarsRef = useRef<HTMLElement>(null);
  const teamRef = useRef<HTMLElement>(null);
  const marqueeSectionRef = useRef<HTMLElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const wordOrbitSectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = marqueeSectionRef.current;
      const track = marqueeTrackRef.current;
      if (!section || !track) return;

      gsap.fromTo(
        track,
        { xPercent: 0 },
        {
          xPercent: -25,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        }
      );
    },
    { scope: marqueeSectionRef }
  );

  // Orbiting word-pill cards staggered scroll-scrub around the centered editorial statement
  useGSAP(
    () => {
      const section = wordOrbitSectionRef.current;
      if (!section) return;

      const pills = gsap.utils.toArray<HTMLElement>(".word-orbit-pill", section);
      if (!pills.length) return;

      gsap.fromTo(
        pills,
        { opacity: 0, y: 18, scale: 0.88 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            end: "center 45%",
            scrub: 0.65,
          },
        }
      );
    },
    { scope: wordOrbitSectionRef }
  );

  const [activeDeckIndex, setActiveDeckIndex] = useState(0);

  const handleDeckCardSelect = (targetIndex: number) => {
    setActiveDeckIndex(targetIndex);
    const section = deckRef.current;
    if (!section) return;
    const cards = gsap.utils.toArray<HTMLElement>(".deck-card", section);
    if (!cards.length) return;

    cards.forEach((card, idx) => {
      if (idx < targetIndex) {
        gsap.to(card, { yPercent: -130, opacity: 0, pointerEvents: "none", duration: 0.45, ease: "power2.inOut" });
      } else if (idx === targetIndex) {
        gsap.to(card, { zIndex: 30, yPercent: 0, scale: 1.0, rotate: 0, opacity: 1, pointerEvents: "auto", duration: 0.45, ease: "power2.out" });
      } else if (idx === targetIndex + 1) {
        gsap.to(card, { zIndex: 20, yPercent: 0, scale: 0.96, rotate: 5, opacity: 1, pointerEvents: "none", duration: 0.45, ease: "power2.out" });
      } else {
        gsap.to(card, { zIndex: 10, yPercent: 0, scale: 0.92, rotate: -4, opacity: 1, pointerEvents: "none", duration: 0.45, ease: "power2.out" });
      }
    });
  };

  /**
   * Scroll drivers for interactive sections.
   * Gated cleanly by screen width so desktop gets cinematic pinned scrub
   * and mobile gets frictionless responsive transitions without lockup.
   */
  const DESKTOP_MOTION = "(min-width: 768px)";
  const MOBILE_MOTION = "(max-width: 767px)";

  // --- Service cards: travel bottom-to-top through the marquee, tilting as they rise. ---
  useGSAP(
    () => {
      const section = deckRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".deck-card", section);
        if (cards.length === 0) return;

        // Authentic 3D Stacked Deck setup matching video 06.40s - 07.20s:
        // Card 0 (front): z-index 30, rotation -1deg, scale 1.0
        // Card 1 (middle): z-index 20, rotation +7deg (peeking right), scale 0.96
        // Card 2 (back): z-index 10, rotation -5deg (peeking left), scale 0.92
        gsap.set(cards[0], { zIndex: 30, yPercent: 0, rotate: -1, scale: 1.0, opacity: 1 });
        if (cards[1]) {
          gsap.set(cards[1], { zIndex: 20, yPercent: 0, rotate: 7, scale: 0.96, opacity: 1 });
        }
        if (cards[2]) {
          gsap.set(cards[2], { zIndex: 10, yPercent: 0, rotate: -5, scale: 0.92, opacity: 1 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => "+=" + cards.length * 520,
            refreshPriority: 3,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: true,
            fastScrollEnd: true,
            preventOverlaps: true,
            invalidateOnRefresh: true,
          },
        });

        // Step 1: Card 0 peels away UPWARDS; Card 1 straightens up to foreground; Card 2 shifts
        tl.to(
          cards[0],
          { yPercent: -140, rotate: -2, opacity: 0, pointerEvents: "none", ease: "power2.inOut", duration: 1 },
          0
        );
        if (cards[1]) {
          tl.to(
            cards[1],
            { rotate: -1, scale: 1.0, ease: "power2.out", duration: 0.8 },
            0.2
          );
        }
        if (cards[2]) {
          tl.to(
            cards[2],
            { rotate: 5, scale: 0.96, ease: "power2.out", duration: 0.8 },
            0.2
          );
        }

        // Step 2: Card 1 peels away UPWARDS; Card 2 straightens up to foreground
        if (cards[1]) {
          tl.to(
            cards[1],
            { yPercent: -140, rotate: -2, opacity: 0, pointerEvents: "none", ease: "power2.inOut", duration: 1 },
            1.2
          );
        }
        if (cards[2]) {
          tl.to(
            cards[2],
            { rotate: 0, scale: 1.0, ease: "power2.out", duration: 0.8 },
            1.4
          );
          // Step 3: Card 2 peels away UPWARDS
          tl.to(
            cards[2],
            { yPercent: -140, rotate: -2, opacity: 0, pointerEvents: "none", ease: "power2.inOut", duration: 1 },
            2.4
          );
        }

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set(cards, { clearProps: "all" });
        };
      });

      mm.add(MOBILE_MOTION, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".deck-card", section);
        if (cards.length === 0) return;

        gsap.set(cards[0], { zIndex: 30, yPercent: 0, rotate: -1, scale: 1.0, opacity: 1 });
        if (cards[1]) gsap.set(cards[1], { zIndex: 20, yPercent: 0, rotate: 5, scale: 0.96, opacity: 1 });
        if (cards[2]) gsap.set(cards[2], { zIndex: 10, yPercent: 0, rotate: -4, scale: 0.92, opacity: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => "+=" + cards.length * 360,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.3,
            fastScrollEnd: true,
            preventOverlaps: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextIndex = Math.min(cards.length - 1, Math.floor(self.progress * cards.length));
              setActiveDeckIndex(nextIndex);
            },
          },
        });

        tl.to(cards[0], { yPercent: -130, opacity: 0, pointerEvents: "none", ease: "power2.inOut", duration: 1 }, 0);
        if (cards[1]) tl.to(cards[1], { rotate: 0, scale: 1.0, ease: "power2.out", duration: 0.8 }, 0.2);
        if (cards[2]) tl.to(cards[2], { rotate: 4, scale: 0.96, ease: "power2.out", duration: 0.8 }, 0.2);

        if (cards[1]) {
          tl.to(cards[1], { yPercent: -130, opacity: 0, pointerEvents: "none", ease: "power2.inOut", duration: 1 }, 1.2);
        }
        if (cards[2]) {
          tl.to(cards[2], { rotate: 0, scale: 1.0, ease: "power2.out", duration: 0.8 }, 1.4);
          tl.to(cards[2], { yPercent: -130, opacity: 0, pointerEvents: "none", ease: "power2.inOut", duration: 1 }, 2.4);
        }

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set(cards, { clearProps: "all" });
        };
      });

      return () => mm.revert();
    },
    { scope: deckRef }
  );

  // --- Science timeline: the active node walks the rail as the pinned section scrubs. ---
  useGSAP(
    () => {
      const section = scienceRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      const count = timelineSteps.length;

      const dots = section.querySelectorAll<HTMLElement>(".timeline-dot");
      const descs = section.querySelectorAll<HTMLElement>(".timeline-desc");
      const stepEls = section.querySelectorAll<HTMLElement>(".timeline-step");

      const updateStep = (idx: number) => {
        dots.forEach((dot, i) => {
          if (i === idx) {
            dot.className = "timeline-dot w-4 h-4 rounded-full transition-all duration-300 bg-purple-600 ring-8 ring-purple-100 scale-125";
          } else {
            dot.className = "timeline-dot w-4 h-4 rounded-full transition-all duration-300 bg-gray-300 group-hover:bg-gray-500";
          }
        });
        descs.forEach((desc, i) => {
          if (i === idx) {
            desc.className = "timeline-desc text-xs sm:text-sm leading-relaxed transition-colors duration-300 text-[#0F0F11] font-semibold";
          } else {
            desc.className = "timeline-desc text-xs sm:text-sm leading-relaxed transition-colors duration-300 text-[#71717A] font-normal group-hover:text-[#0F0F11]";
          }
        });
      };

      // Universal tap/click handler for all screen sizes
      stepEls.forEach((el, i) => {
        el.onclick = () => updateStep(i);
      });

      // Desktop: Pinned scrub animation
      mm.add(DESKTOP_MOTION, () => {
        let lastStep = -1;
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => "+=" + count * 340,
          refreshPriority: 2,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          fastScrollEnd: true,
          preventOverlaps: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const next = Math.min(count - 1, Math.floor(self.progress * count));
            if (next !== lastStep) {
              lastStep = next;
              updateStep(next);
            }
          },
        });

        return () => trigger.kill();
      });

      // Mobile: Scroll-driven step activation as each step passes center screen
      mm.add("(max-width: 767px)", () => {
        const triggers: ScrollTrigger[] = [];
        stepEls.forEach((el, i) => {
          const st = ScrollTrigger.create({
            trigger: el,
            start: "top center+=80",
            end: "bottom center-=80",
            onEnter: () => updateStep(i),
            onEnterBack: () => updateStep(i),
          });
          triggers.push(st);
        });
        return () => {
          triggers.forEach((t) => t.kill());
        };
      });

      return () => mm.revert();
    },
    { scope: scienceRef }
  );

  /*
    --- Hero arm: reaches in holding the vial, then withdraws the way it came. ---

    The arm enters frame from the upper right, so both the entrance and the exit travel that
    axis: it drops down-and-left into place on load, and on scroll it retreats up-and-right,
    carrying the vial out of shot. Entrance and exit are separate — the first is time-based
    and plays once, the second is scrubbed so the retreat tracks the wheel exactly.
  */
  useGSAP(
    () => {
      const arm = heroArmRef.current;
      if (!arm) return;

      const mm = gsap.matchMedia();

      mm.add("all", () => {
        // When loaded, the robotic claw is securely holding the peptide.
        // As the user scrolls, the claw retracts up & to the right along the arm's axis.
        const exit = gsap.fromTo(
          arm,
          { xPercent: 0, yPercent: 0, rotate: 0, opacity: 1 },
          {
            xPercent: 36,
            yPercent: -56,
            rotate: 6,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: arm.closest("section") ?? arm,
              start: "top top",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );

        return () => {
          exit.scrollTrigger?.kill();
          exit.kill();
          gsap.set(arm, {
            clearProps: "opacity,transform,transformOrigin,scale,translate,rotate",
          });
        };
      });

      return () => mm.revert();
    },
    { scope: heroArmRef }
  );

  /*
    --- Orbit: rings grow and nodes arrive one by one, scrubbed against scroll. ---

    This replaces a one-shot whileInView fade, which had two faults: it completed inside
    about 400px and then never moved again, and the first node fired while the section was
    still below the fold, so it was always already present.

    The start state is applied here rather than in the markup. If this never runs — no JS,
    reduced motion, a thrown error — the diagram stays fully drawn instead of invisible.
  */
  useGSAP(
    () => {
      const orbit = orbitRef.current;
      if (!orbit) return;

      const mm = gsap.matchMedia();

      mm.add("all", () => {
        const rings = gsap.utils.toArray<HTMLElement>(".orbit-ring", orbit);
        const nodes = gsap.utils.toArray<HTMLElement>(".orbit-node", orbit);
        if (!rings.length && !nodes.length) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: orbit,
            // A fixed scroll distance rather than a viewport-relative end: it keeps the
            // build spread over ~750px on every screen height, so the dots arrive one at a
            // time as you travel the section instead of all landing in the first few px.
            start: "top 78%",
            end: "+=750",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        /*
          The hidden state is applied up front with set(), NOT via fromTo().

          In a scrubbed timeline parked at progress 0, a staggered fromTo only renders its
          "from" values for the tween that has already begun; targets whose turn has not
          come keep their natural state. That left five of the six dots fully visible until
          the playhead reached them, so they appeared immediately and then popped.
        */
        gsap.set(rings, { scale: 0.72, opacity: 0, transformOrigin: "60% 30%" });
        gsap.set(nodes, { opacity: 0, scale: 0.55, transformOrigin: "0% 50%" });

        // Rings open outward from the innermost disc.
        tl.to(
          [...rings].reverse(),
          { scale: 1, opacity: 1, duration: 0.5, stagger: 0.18, ease: "power2.out" },
          0
        );

        // Then the dots land in reading order, each one overlapping the last.
        tl.to(
          nodes,
          { opacity: 1, scale: 1, duration: 0.42, stagger: 0.26, ease: "back.out(2)" },
          0.35
        );

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          /*
            Clear ONLY what this timeline wrote. clearProps:"all" empties the whole inline
            style attribute, which also takes the left/top React set for each node's position
            — React will not re-apply them because its props never changed, so under
            StrictMode's mount/cleanup/mount the dots all collapse onto the origin.
          */
          gsap.set([...rings, ...nodes], {
            clearProps: "opacity,transform,transformOrigin,scale,translate,rotate",
          });
        };
      });

      return () => mm.revert();
    },
    { scope: orbitRef }
  );



  /*
    --- Section 7: Why Researchers Choose Us entrance reveal (00:14 - 00:16) ---
    Matches the reference video choreography:
    - "Our Advantages" headline enters with blur-to-clear fade.
    - 3 cards rise into view with staggered upward glide (y: 80 -> 0, opacity: 0 -> 1).
  */
  useGSAP(
    () => {
      const section = advantagesRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION, () => {
        const title = section.querySelector(".advantages-title");
        const cards = gsap.utils.toArray<HTMLElement>(".advantage-card", section);

        if (title) {
          gsap.fromTo(
            title,
            { filter: "blur(8px)", opacity: 0, y: 20 },
            {
              filter: "blur(0px)",
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 92%",
                toggleActions: "play none none none",
                once: true,
              },
            }
          );
        }

        if (cards.length) {
          gsap.fromTo(
            cards,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.06,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 92%",
                toggleActions: "play none none none",
                once: true,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: advantagesRef }
  );

  /*
    --- Section 8: Laboratory device banner + Chromatogram HUD Card (00:16 - 00:19) ---
    Matches the exact video scroll choreography:
    - As the user scrolls into the section, the background laboratory banner slides in from right to left into position.
    - As scrolling continues, the small Chromatogram HUD card slides up above that banner into the right column.
    - Purity counter dynamically counts from 95.2% up to 99.8% scrubbed against scroll.
    - Fully bidirectional: smoothly reverses when scrolling upward.
  */
  useGSAP(
    () => {
      const section = labRef.current;
      const banner = labBannerRef.current;
      const card = labCardRef.current;
      const text = labTextRef.current;
      if (!section || !banner || !card) return;

      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION, () => {
        // Dynamically compute the horizontal distance so the card starts at the extreme left side,
        // placed directly over the Certificate of Analysis card
        const computeStartX = () => {
          if (!text || !card) return -720;
          const textInner = text.querySelector(".max-w-lg") || text;
          const currentCardX = (gsap.getProperty(card, "x") as number) || 0;
          const currentTextX = (gsap.getProperty(text, "x") as number) || 0;
          const naturalCardLeft = card.getBoundingClientRect().left - currentCardX;
          const naturalTextLeft = textInner.getBoundingClientRect().left - currentTextX;
          const diff = naturalTextLeft - naturalCardLeft;
          return diff < -200 ? diff : -720;
        };

        // Initial state:
        // 1. Banner starts shifted to the right-bottom corner, sliding diagonally up into place as user scrolls
        gsap.set(banner, { x: 140, y: 120, opacity: 0.85, willChange: "transform, opacity" });
        // 2. Headline on the left starts slightly below
        if (text) gsap.set(text, { y: 40, opacity: 0.9, willChange: "transform, opacity" });
        // 3. Small chromatogram card starts at the extreme left side, right over the Certificate of Analysis text
        gsap.set(card, {
          x: computeStartX(),
          y: 0,
          scale: 1,
          opacity: 1,
          transformOrigin: "center center",
          willChange: "transform, opacity",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=750",
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: true,
            fastScrollEnd: true,
            preventOverlaps: true,
            invalidateOnRefresh: true,
          },
        });

        // Stage 1: Laboratory banner slides dynamically from the right-bottom corner up to its rest position
        tl.to(
          banner,
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
          },
          0
        );

        // Stage 1b: Left headline rises into place alongside the banner
        if (text) {
          tl.to(
            text,
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              ease: "power2.out",
            },
            0.05
          );
        }

        // Stage 2: Small HUD card slides across the banner all the way from the extreme left side to the right side
        tl.fromTo(
          card,
          {
            x: () => computeStartX(),
            y: 0,
            scale: 1,
            opacity: 1,
          },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.75,
            ease: "power2.inOut",
          },
          0.1
        );

        // Stage 2: Purity counter dynamically counts up scrubbed to scroll
        const countObj = { val: 95.5 };
        tl.to(
          countObj,
          {
            val: 99.8,
            duration: 0.65,
            ease: "none",
            onUpdate: () => {
              if (labPurityRef.current) {
                labPurityRef.current.textContent = countObj.val.toFixed(1);
              }
            },
          },
          0.05
        );

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set([banner, card, text].filter(Boolean), { clearProps: "all" });
        };
      });

      mm.add(MOBILE_MOTION, () => {
        gsap.set(banner, { x: 40, y: 50, opacity: 0.9 });
        gsap.set(card, { y: 60, scale: 0.95, opacity: 0 });
        if (text) gsap.set(text, { y: 25, opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            end: "bottom 35%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(banner, { x: 0, y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }, 0);
        if (text) {
          tl.to(text, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }, 0.05);
        }
        tl.to(card, { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: "power2.out" }, 0.3);

        const countObj = { val: 95.5 };
        tl.to(
          countObj,
          {
            val: 99.8,
            duration: 0.4,
            ease: "none",
            onUpdate: () => {
              if (labPurityRef.current) {
                labPurityRef.current.textContent = countObj.val.toFixed(1);
              }
            },
          },
          0.35
        );

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set([banner, card, text].filter(Boolean), { clearProps: "all" });
        };
      });

      return () => mm.revert();
    },
    { scope: labRef }
  );

  // --- Section 4 Bento: Water Splash & Vial Plunge Video (Auto-Playing on Mobile & Viewport) ---
  useEffect(() => {
    const video = splashVideoRef.current;
    const container = splashContainerRef.current;
    if (!video) return;

    // Mobile WebKit requirement: explicit DOM properties for autoplay
    video.muted = true;
    (video as any).defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const playVideo = () => {
      video.play().catch(() => {});
    };

    playVideo();
    video.addEventListener("loadedmetadata", playVideo, { once: true });
    video.addEventListener("canplay", playVideo, { once: true });

    replayDropRef.current = () => {
      video.currentTime = 0;
      playVideo();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            playVideo();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (container) observer.observe(container);

    return () => {
      observer.disconnect();
      video.removeEventListener("loadedmetadata", playVideo);
      video.removeEventListener("canplay", playVideo);
    };
  }, []);



  // Section 11 Contact Us animation is handled independently by Framer Motion in <ContactSection />
  const teamMembers = [
    {
      name: "Juliet Walker",
      role: "Research Director",
      bio: "Directs solid-phase peptide synthesis (SPPS) protocols, sequence fidelity assurance, and mass spectrometry validation.",
      avatar: "/assets/team_juliet.jpg",
    },
    {
      name: "Dr. Sarah Mitchell",
      role: "Chief Scientific Officer",
      bio: "Oversees analytical chromatography, purity verification protocols, and custom synthesis research programs.",
      avatar: "/assets/team_sarah.jpg",
    },
    {
      name: "Laura Anderson",
      role: "Research Support Lead",
      bio: "Leads client support, research protocol documentation, and coordinates Certificate of Analysis issuance.",
      avatar: "/assets/team_laura.jpg",
    },
    {
      name: "Dr. Emily Davis",
      role: "Lead Analytical Chemist",
      bio: "Specializes in high-performance liquid chromatography (HPLC) peak deconvolution and electrospray ionization mass spec.",
      avatar: "/assets/team_emily.jpg",
    },
  ];

  // --- Section 9: Educational Webinars - entrance reveal animation ---
  useGSAP(
    () => {
      const section = webinarsRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        const title = section.querySelector("h2");
        const cards = gsap.utils.toArray<HTMLElement>(".webinar-card", section);

        if (title) {
          gsap.fromTo(
            title,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        if (cards.length) {
          gsap.fromTo(
            cards,
            { y: 48, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.14,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 75%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: webinarsRef }
  );

  // --- Section 10: Our Team - entrance reveal animation ---
  useGSAP(
    () => {
      const section = teamRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        const title = section.querySelector("h2");
        const cards = gsap.utils.toArray<HTMLElement>(".team-card", section);

        if (title) {
          gsap.fromTo(
            title,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        if (cards.length) {
          gsap.fromTo(
            cards,
            { y: 35, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.1,
              duration: 0.75,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 75%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: teamRef }
  );

  const FAQ_ITEMS = [
    {
      question: "What is the purity standard of your research peptides?",
      answer:
        "Every batch is verified by independent third-party laboratories using reverse-phase HPLC and mass spectrometry to a minimum of 99% purity. Full, unedited chromatograms and mass spectral reports ship with each order and are archived in our public lot library.",
    },
    {
      question: "How do I verify the Certificate of Analysis (COA) for my lot?",
      answer:
        "Locate the batch number printed on your vial label or packing documentation, then enter it into our online COA directory. You will immediately access the unedited analytical HPLC chromatogram, mass confirmation, and purity signoff for that exact lot.",
    },
    {
      question: "Where are your peptides synthesized and tested?",
      answer:
        "All research compounds are synthesized in state-of-the-art United States laboratories using automated solid-phase peptide synthesis (SPPS). Purification, lyophilization, and release testing all run under strict US process controls with full batch traceability.",
    },
    {
      question: "How are research peptides packaged and shipped?",
      answer:
        "Peptides ship as vacuum-sealed, lyophilized powder in sterile glass vials. Orders are packed in thermal-insulated containers with cooling elements and dispatched via expedited courier within 24 hours to preserve biochemical integrity.",
    },
    {
      question: "Are these compounds approved for human consumption?",
      answer:
        "No. Heramino compounds are manufactured strictly for laboratory, in-vitro, and chemical analytical research by qualified scientific professionals. They are never intended for human, clinical, or therapeutic applications.",
    },
  ];

  return (
    <main ref={containerRef} className="homepage-ondo relative w-full bg-[#FAF7F2] font-sans p-0 text-[#1A1715]">
      <ScrollMotion containerRef={containerRef} />

      <div className="relative w-full overflow-x-clip bg-[#FAF7F2]">

        {/* ========================================================================= */}
        {/* SECTION 1: ESPRESSO-TO-BRONZE EDITORIAL HERO (3-VIAL STUDIO COMPOSITION) */}
        {/* ========================================================================= */}
        <section
          id="sec1"
          style={{ backgroundColor: "#0E0A08", color: "#F5F1EB" }}
          className="relative pt-28 sm:pt-32 min-h-[560px] sm:min-h-[660px] lg:min-h-[720px] flex items-center overflow-hidden"
        >
          {/* 3-Vial Studio Photography Background + Overhead Lamp (Unified Blur-to-Crisp Entrance on Refresh) */}
          <motion.div
            initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-24 sm:top-[100px] bottom-0 z-0 pointer-events-none select-none overflow-hidden"
          >
            {/* Single Aligned Image: 3 Heramino TB-500 10mg Vials + Cylindrical Overhead Lamp */}
            <Image
              src="/assets/heramino-hero-tb500-lamp-soft.jpg"
              alt="Heramino Research Peptides — TB-500 10mg Studio Vial Trio"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[72%_bottom] md:object-contain md:object-right-bottom brightness-[0.86] contrast-[1.06]"
            />

            {/* 1. Initial Dim-Off Veil on Lamp Zone (starts unlit on refresh, powers on smoothly) */}
            <motion.div
              initial={{ opacity: 0.72 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: "easeOut" }}
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(ellipse 40% 36% at 64% 15%, rgba(8,6,5,0.92) 0%, rgba(8,6,5,0.5) 55%, rgba(8,6,5,0) 85%)",
              }}
              className="hidden md:block absolute inset-0 pointer-events-none"
            />

            {/* 2. Soft Radial Lamp-Light Glow (no sharp edges or lines — organic warm radial bloom) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: [0, 0.85, 0.38], scale: [0.85, 1.06, 1] }}
              transition={{ duration: 1.15, delay: 0.2, times: [0, 0.45, 1], ease: "easeOut" }}
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(ellipse 52% 48% at 50% 28%, rgba(255, 226, 175, 0.8) 0%, rgba(210, 180, 140, 0.36) 44%, rgba(210, 180, 140, 0) 78%)",
              }}
              className="hidden md:block absolute top-[2%] right-[19%] lg:right-[21%] w-72 h-72 pointer-events-none mix-blend-screen blur-2xl"
            />

            {/* Subtle warm espresso studio toning so bright vial labels sit naturally in low-key lighting */}
            <div
              className="absolute inset-0 bg-[#0E0A08]/12 mix-blend-multiply"
              aria-hidden="true"
            />
            {/* Wide, feathered fade merging #0E0A08 espresso-black into the right studio scene */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #0E0A08 0%, #0E0A08 26%, rgba(14,10,8,0.94) 36%, rgba(14,10,8,0.68) 46%, rgba(14,10,8,0.22) 56%, rgba(14,10,8,0) 68%)",
              }}
            />
            {/* Very subtle top hairline blend so overhead lamp housing stays crisp */}
            <div
              className="absolute inset-x-0 top-0 h-4"
              style={{
                background:
                  "linear-gradient(180deg, rgba(14,10,8,0.4) 0%, rgba(14,10,8,0) 100%)",
              }}
            />
            {/* Mobile full-width readability scrim */}
            <div
              className="absolute inset-0 lg:hidden"
              style={{
                background:
                  "linear-gradient(90deg, rgba(14,10,8,0.94) 0%, rgba(14,10,8,0.75) 50%, rgba(14,10,8,0.35) 85%, rgba(14,10,8,0.2) 100%)",
              }}
            />
          </motion.div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-md lg:max-w-[460px] flex flex-col items-start"
            >
              {/* Display Editorial Serif Headline (Two-Tone Ivory & Champagne Gold) */}
              <h1
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="font-normal text-[44px] sm:text-[66px] lg:text-[76px] leading-[0.98] tracking-[-0.02em] text-[#F5F1EB]"
              >
                <span className="block">Research,</span>
                <span className="block text-[#D2B48C]">Refined.</span>
              </h1>

              {/* Short Champagne Gold Accent Rule */}
              <div className="w-7 h-[2px] bg-[#D2B48C] mt-5 mb-5" aria-hidden="true" />

              {/* Editorial Subcopy */}
              <p
                style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif" }}
                className="text-sm sm:text-[15px] leading-[1.6] font-normal text-[#CFC8C0] max-w-[39ch]"
              >
                Precision compounds with documented quality, clear batch visibility, and a modern research-first presentation.
              </p>

              {/* Warm Ivory Primary CTA */}
              <Link
                href="/shop"
                style={{
                  backgroundColor: "#F5F1EB",
                  color: "#1A1715",
                  fontFamily: "var(--font-opensans), system-ui, sans-serif",
                }}
                className="mt-7 inline-flex items-center gap-4 px-7 py-3.5 rounded-[2px] hover:bg-white transition-colors text-[13px] font-semibold tracking-[0.02em] group"
              >
                <span>Explore Compounds</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
              </Link>

              {/* Bottom-Left 3-Item Trust Triad */}
              <div
                style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif" }}
                className="mt-10 sm:mt-16 flex flex-wrap items-center gap-5 sm:gap-10"
              >
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-[#F5F1EB]/90 shrink-0" strokeWidth={1.25} />
                  <span className="text-[11px] font-normal leading-[1.3] text-[#CFC8C0]">
                    Third-Party
                    <br />
                    Tested
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FileCheck2 className="w-6 h-6 text-[#F5F1EB]/90 shrink-0" strokeWidth={1.25} />
                  <span className="text-[11px] font-normal leading-[1.3] text-[#CFC8C0]">
                    Batch
                    <br />
                    Traceability
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FlaskConical className="w-6 h-6 text-[#F5F1EB]/90 shrink-0" strokeWidth={1.25} />
                  <span className="text-[11px] font-normal leading-[1.3] text-[#CFC8C0]">
                    Research
                    <br />
                    Use Only
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 2: CROSSING DIAGONAL MARQUEE RIBBONS                              */}
        {/* ========================================================================= */}
        <section
          id="sec2"
          data-motion-owner="true"
          style={{ backgroundColor: "#FAF7F2" }}
          className="relative w-full py-16 sm:py-20 md:py-24 overflow-hidden select-none"
          aria-label="Heramino quality and analytical standards"
        >
          <div className="relative flex items-center justify-center h-24 sm:h-28 md:h-32">
            {/* Back Ribbon — Tilted upward left-to-right (Champagne Gold) */}
            <div
              aria-hidden="true"
              style={{ backgroundColor: "#D2B48C" }}
              className="absolute w-[115%] -rotate-[2.8deg] py-3 sm:py-3.5 md:py-4 shadow-sm z-10 overflow-hidden"
            >
              <div className="animate-marquee-reverse flex items-center">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    style={{ color: "#1C1410" }}
                    className="flex items-center gap-7 sm:gap-10 mx-4 sm:mx-6 text-sm sm:text-base md:text-lg font-sans font-semibold tracking-[0.02em] shrink-0"
                  >
                    <span>Batch Documented</span>
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 text-[#1C1410] shrink-0">
                      <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
                    </svg>
                    <span>Solid-Phase Synthesis</span>
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 text-[#1C1410] shrink-0">
                      <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
                    </svg>
                    <span>Cold-Chain Shipped</span>
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 text-[#1C1410] shrink-0">
                      <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>

            {/* Front Ribbon — Tilted downward left-to-right (Deep Espresso) */}
            <div
              aria-hidden="true"
              style={{ backgroundColor: "#1C1410" }}
              className="absolute w-[115%] rotate-[2.8deg] py-3 sm:py-3.5 md:py-4 shadow-[0_10px_28px_rgba(14,10,8,0.28)] z-20 overflow-hidden"
            >
              <div className="animate-marquee flex items-center">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    style={{ color: "#F5F1EB" }}
                    className="flex items-center gap-7 sm:gap-10 mx-4 sm:mx-6 text-sm sm:text-base md:text-lg font-sans font-medium tracking-[0.02em] shrink-0"
                  >
                    <span>Analytical Precision</span>
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 text-[#D2B48C] shrink-0">
                      <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
                    </svg>
                    <span>Sequence Fidelity</span>
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 text-[#D2B48C] shrink-0">
                      <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
                    </svg>
                    <span>Purity ≥99%</span>
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 text-[#D2B48C] shrink-0">
                      <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
                    </svg>
                    <span>HPLC Verified</span>
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 text-[#D2B48C] shrink-0">
                      <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BEST SELLING / FEATURED RESEARCH PRODUCTS (EXACT REFERENCE DESIGN)        */}
        {/* ========================================================================= */}
        <BestSellingProducts products={products} />

        {/* ========================================================================= */}
        {/* SECTION 3: ANALYTICAL STANDARDS (CLEAN 2-CARD EDITORIAL LAYOUT)           */}
        {/* ========================================================================= */}
        <section
          id="sec3"
          data-motion-owner="true"
          className="stats-section py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#FAF7F2] border-b border-[#1A1715]/10 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Highlighted Metric + Mission + Pill CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 flex flex-col justify-between gap-10 py-2"
            >
              {/* Top Metric & Summary */}
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="flex -space-x-3 shrink-0">
                    <div className="w-11 h-11 rounded-full bg-[#D2B48C]/35 border-2 border-[#FAF7F2] flex items-center justify-center text-[#1A1715]">
                      <FlaskConical className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <div className="w-11 h-11 rounded-full bg-[#1A1715] border-2 border-[#FAF7F2] flex items-center justify-center text-[#F5F1EB]">
                      <ShieldCheck className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                  </div>
                  <div>
                    <div
                      style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif" }}
                      className="text-[26px] font-semibold leading-none tracking-tight text-[#1A1715]"
                    >
                      <CountUp value={99} suffix="%+" />
                    </div>
                    <div className="mt-1 text-[12px] font-medium text-[#6E675F]">
                      Verified Purity
                    </div>
                  </div>
                </div>

                <p className="text-[15px] leading-[1.6] text-[#6E675F] max-w-[30ch]">
                  Providing documented analytical testing and batch-level transparency for every compound.
                </p>
              </div>

              {/* Bottom Heading & Dark Pill CTA */}
              <div className="flex flex-col items-start">
                <h2 className="text-[19px] sm:text-[20px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#1A1715] max-w-[24ch]">
                  See every analytical standard behind our batches
                </h2>
                <Link
                  href="/certificates"
                  className="mt-5 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#1F1D1B] hover:bg-[#11100F] text-[#F5F1EB] text-[13px] font-medium transition-colors group"
                >
                  <span>View Lab Reports</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={1.6} />
                </Link>
              </div>
            </motion.div>

            {/* Right Column: 2 Contrasting Analytical Cards (Warm Ivory + Deep Sage) */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {/* Card 1: Warm Ivory (#F4F1EC) */}
              <Link
                href="/certificates"
                className="rounded-[22px] bg-[#F4F1EC] border border-[#1A1715]/8 p-7 sm:p-8 min-h-[290px] sm:min-h-[320px] flex flex-col justify-between shadow-[0_6px_28px_rgba(26,23,21,0.03)] hover:shadow-[0_12px_34px_rgba(26,23,21,0.07)] transition-shadow group"
              >
                <div className="text-[#3E5850]">
                  <Activity className="w-8 h-8" strokeWidth={1.4} />
                </div>
                <div className="mt-8">
                  <h3
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    className="text-[26px] sm:text-[28px] font-medium tracking-[-0.01em] text-[#1A1715] mb-2"
                  >
                    HPLC Purity Testing
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#5C5852]">
                    Reverse-phase chromatography isolates and quantifies target peptide purity to ≥99% on every lot before release.
                  </p>
                  <div className="mt-5 flex justify-end">
                    <span className="w-10 h-10 rounded-full bg-[#3E5850] text-[#F4F1EC] flex items-center justify-center group-hover:scale-105 transition-transform">
                      <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                    </span>
                  </div>
                </div>
              </Link>

              {/* Card 2: Deep Muted Sage (#3E5850) */}
              <Link
                href="/certificates"
                className="rounded-[22px] bg-[#3E5850] border border-[#3E5850] p-7 sm:p-8 min-h-[290px] sm:min-h-[320px] flex flex-col justify-between shadow-[0_6px_28px_rgba(26,23,21,0.06)] hover:shadow-[0_14px_36px_rgba(62,88,80,0.22)] transition-shadow group"
              >
                <div className="text-[#F5F3EE]">
                  <FileCheck2 className="w-8 h-8" strokeWidth={1.4} />
                </div>
                <div className="mt-8">
                  <h3
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    className="text-[26px] sm:text-[28px] font-medium tracking-[-0.01em] text-[#F5F3EE] mb-2"
                  >
                    Mass Spectrometry
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#DCE3DF]">
                    High-resolution molecular weight confirmation verifies exact amino acid sequence identity with full COA traceability.
                  </p>
                  <div className="mt-5 flex justify-end">
                    <span className="w-10 h-10 rounded-full bg-[#ECEEEB] text-[#3E5850] flex items-center justify-center group-hover:scale-105 transition-transform">
                      <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 4: BENTO 3D CELLULAR & RECEPTOR CARDS (00:05 - 00:07)              */}
        {/* ========================================================================= */}
        {/* SECTION 4: BENTO 3D CELLULAR & RECEPTOR CARDS (00:05 - 00:07)              */}
        {/* ========================================================================= */}
        <section id="sec4" data-motion-owner="true" className="py-14 sm:py-20 md:py-28 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#F2ECE4] border-b border-[#1A1715]/10 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              
              {/* Left Column: Amino Based Semaglutide Vial Water Splash Plunge */}
              <div
                ref={splashContainerRef}
                className="lg:col-span-5 rounded-[28px] shadow-sm relative overflow-hidden min-h-[340px] sm:min-h-[460px] lg:min-h-[580px] border border-[#D2B48C]/20 p-6 flex flex-col justify-between group bg-[#14110E]"
              >
                {/* 1. Crisp 1080p 60FPS Hardware-Accelerated Video Surface */}
                <video
                  ref={splashVideoRef}
                  src="/assets/heramino-retatrutide-hand.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Slide-down Scientific Info Drawer */}
                <AnimatePresence>
                  {infoModalOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      className="absolute top-16 right-6 left-6 z-20 bg-white/95 backdrop-blur-xl border border-white/80 p-4 rounded-2xl shadow-xl"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F0F11]">Semaglutide 10mg Solution Spec</span>
                        <button
                          type="button"
                          onClick={() => setInfoModalOpen(false)}
                          className="text-gray-400 hover:text-black cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[#52525B] leading-relaxed mb-3">
                        Instant aqueous dissolution in sterile bacteriostatic water. High-affinity peptide integrity maintained at physiologic equilibrium.
                      </p>
                      <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-600 bg-gray-50/80 p-2.5 rounded-lg border border-gray-100">
                        <div><span className="font-semibold text-gray-900">HPLC Purity:</span> &ge;99.8%</div>
                        <div><span className="font-semibold text-gray-900">Dosage:</span> 10 mg / vial</div>
                        <div><span className="font-semibold text-gray-900">Dissolution:</span> &lt; 15 sec</div>
                        <div><span className="font-semibold text-gray-900">Lot Release:</span> HPLC + MS</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right Column: Top (Headline + Molecule Card) & Bottom (3-Row Feature List) */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-10">
                
                {/* Top Half: Left Headline + Right Molecule Card */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  
                  {/* Headline & Explore Retatrutide CTA */}
                  <div
                    style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif" }}
                    className="md:col-span-6 flex flex-col items-start justify-center pt-2"
                  >
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56] mb-3">
                      RETATRUTIDE · TRIPLE-AGONIST RESEARCH
                    </span>
                    <h3
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      className="text-2xl sm:text-[30px] font-normal text-[#1A1715] leading-[1.16] tracking-[-0.01em] mb-5"
                    >
                      Driven by analytical rigor and batch-level purity verification.
                    </h3>
                    <Link
                      href="/shop"
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#1A1715] hover:bg-[#3E5850] text-[#F5F1EB] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors shadow-sm group"
                    >
                      <span>Explore Compounds</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" strokeWidth={1.6} />
                    </Link>
                  </div>

                  {/* Espresso Studio HPLC & Reconstitution Card */}
                  <div
                    data-parallax="-4"
                    className="md:col-span-6 rounded-[24px] p-5 sm:p-6 flex flex-col justify-between shadow-sm relative overflow-hidden bg-cover bg-center min-h-[275px] border border-[#D2B48C]/25 bg-[#0E0A08]"
                    style={{ backgroundImage: "url(/assets/heramino-guide-hplc.jpg)" }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(14,10,8,0.28) 0%, rgba(14,10,8,0.78) 100%)",
                      }}
                    />

                    <div className="flex justify-end items-start z-10">
                      <span className="px-3 py-1 rounded-full bg-[#0E0A08]/80 backdrop-blur-md border border-[#D2B48C]/35 text-[#D2B48C] text-[10px] font-semibold uppercase tracking-[0.14em]">
                        ≥99% HPLC
                      </span>
                    </div>

                    <div className="my-auto" />

                    {/* Floating Dark Glass Spec Badge */}
                    <motion.div
                      animate={{ y: [-3, 3, -3] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="relative z-10 bg-[#16110E]/90 backdrop-blur-md border border-[#D2B48C]/25 p-4 rounded-2xl shadow-lg flex flex-col gap-2.5 max-w-[235px]"
                    >
                      <h4
                        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                        className="text-[17px] font-normal text-[#F5F1EB] leading-snug"
                      >
                        Lyophilized stability &amp; cold-chain integrity
                      </h4>
                      <Link
                        href="/peptide-calculator"
                        style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif" }}
                        className="self-start px-3.5 py-1.5 rounded-full bg-[#3E5850] hover:bg-[#4D6C62] text-[#F5F1EB] text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors"
                      >
                        Reconstitution Guide
                      </Link>
                    </motion.div>
                  </div>

                </div>

                {/* Bottom Half: Interactive Diagnostic Topics (Heramino Sage & Espresso Theme) */}
                <div
                  style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif" }}
                  className="border-t border-[#1A1715]/10 pt-5"
                >
                  {(() => {
                    const DIAGNOSTIC_TOPICS = [
                      {
                        title: "Independent Verification",
                        metric: "≥99.8% HPLC Certified",
                        desc: "Dual-method ISO/IEC 17025 accredited HPLC testing guarantees baseline purity with zero detectable residual solvents.",
                        tags: ["ISO/IEC 17025", "Dual-Lab Verified"],
                        ctaLabel: "View Sample HPLC",
                        ctaHref: "/certificates",
                      },
                      {
                        title: "Cold-Chain Fulfillment",
                        metric: "<24h US Cold-Chain",
                        desc: "Same-day temperature-buffered cold-chain dispatch from our US facility for orders placed before 2:00 PM EST.",
                        tags: ["Domestic US Synthesis", "Express Transit"],
                        ctaLabel: "Shop Compounds",
                        ctaHref: "/shop",
                      },
                      {
                        title: "Research Excellence",
                        metric: "100% Traceable COAs",
                        desc: "Scannable vial batch numbers map directly to raw electrospray ionization mass spectrometry (ESI-MS) sequence reports.",
                        tags: ["ESI-MS Verified", "Public Database"],
                        ctaLabel: "Open COA Portal",
                        ctaHref: "/certificates",
                      },
                    ];

                    const activeIndex = activeBentoItem ?? 0;
                    const currentTopic = DIAGNOSTIC_TOPICS[activeIndex] || DIAGNOSTIC_TOPICS[0];

                    return (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-start">
                        {/* Left Column: 3 Selectable Topic Rows (5 cols) */}
                        <div className="md:col-span-5 flex flex-col space-y-2">
                          {DIAGNOSTIC_TOPICS.map((item, idx) => {
                            const isActive = activeIndex === idx;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setActiveBentoItem(idx)}
                                className={`w-full flex items-center justify-between p-2.5 sm:p-3 rounded-xl text-left transition-all duration-200 border cursor-pointer group ${
                                  isActive
                                    ? "bg-[#3E5850]/10 border-[#3E5850]/40 shadow-2xs"
                                    : "bg-white/75 hover:bg-white border-[#1A1715]/10 hover:border-[#3E5850]/30"
                                }`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <div
                                    className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                                      isActive
                                        ? "border-[#3E5850] bg-[#3E5850] text-[#F5F1EB]"
                                        : "border-[#1A1715]/20 bg-white text-[#6E675F] group-hover:border-[#3E5850] group-hover:text-[#3E5850]"
                                    }`}
                                  >
                                    <Plus
                                      className={`w-3 h-3 transition-transform duration-200 ease-out ${
                                        isActive ? "rotate-45" : "rotate-0"
                                      }`}
                                    />
                                  </div>
                                  <h4
                                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                                    className={`text-[17px] sm:text-[18px] transition-colors ${
                                      isActive ? "text-[#1A1715] font-semibold" : "text-[#1A1715]/80"
                                    }`}
                                  >
                                    {item.title}
                                  </h4>
                                </div>
                                <div
                                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                                    isActive ? "bg-[#3E5850]" : "bg-transparent"
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>

                        {/* Right Column: Compact Active Detail Panel (7 cols) */}
                        <div className="md:col-span-7 bg-white/95 backdrop-blur-md rounded-2xl border border-[#1A1715]/10 p-4 sm:p-5 shadow-2xs">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activeIndex}
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.2, ease: "easeOut" }}
                              className="flex flex-col justify-between"
                            >
                              {/* Top Row: Metric Badge & Tags */}
                              <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#3E5850]/10 border border-[#3E5850]/25 text-[#2F453E] text-[11px] font-semibold">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#3E5850] animate-pulse" />
                                  {currentTopic.metric}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  {currentTopic.tags.map((tag, tIdx) => (
                                    <span
                                      key={tIdx}
                                      className="text-[10px] text-[#5C544D] font-medium px-2 py-0.5 rounded-md bg-[#F4F1EC] border border-[#1A1715]/8 hidden sm:inline"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              {/* Concise 2-line Description */}
                              <p className="text-xs sm:text-[13.5px] text-[#5C544D] leading-relaxed mb-3.5">
                                {currentTopic.desc}
                              </p>

                              {/* Bottom Row: CTA Link */}
                              <div className="flex items-center justify-between pt-2.5 border-t border-[#1A1715]/8">
                                <Link
                                  href={currentTopic.ctaHref}
                                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1A1715] hover:bg-[#3E5850] text-[#F5F1EB] text-[11px] font-medium tracking-wide transition-colors group shadow-2xs"
                                >
                                  <span>{currentTopic.ctaLabel}</span>
                                  <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </Link>

                                <span className="text-[10px] text-[#8C837A] font-medium">
                                  Topic 0{activeIndex + 1}/03
                                </span>
                              </div>
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </div>
                    );
                  })()}
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* CREAM SERIF TRUST MARQUEE STRIP (ABOVE KEY PILLARS)                       */}
        {/* ========================================================================= */}
        <section
          ref={marqueeSectionRef}
          aria-label="Heramino Laboratory Standards"
          data-motion-owner="true"
          style={{
            backgroundColor: "#DDD3C4",
            borderColor: "rgba(26, 23, 21, 0.14)",
          }}
          className="relative w-full py-4 sm:py-5 border-y overflow-hidden select-none"
        >
          {/* Left & Right Soft Edge Fades */}
          <div
            aria-hidden="true"
            style={{
              background: "linear-gradient(90deg, #DDD3C4 0%, rgba(221, 211, 196, 0) 100%)",
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10"
          />
          <div
            aria-hidden="true"
            style={{
              background: "linear-gradient(270deg, #DDD3C4 0%, rgba(221, 211, 196, 0) 100%)",
            }}
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10"
          />

          <div ref={marqueeTrackRef} className="flex items-center will-change-transform">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                style={{ color: "#1C1410" }}
                className="flex items-center gap-7 sm:gap-9 mx-4 font-serif text-base sm:text-lg font-normal tracking-wide shrink-0 whitespace-nowrap"
              >
                <span>≥99% HPLC Purity</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#1C1410" aria-hidden="true" className="shrink-0">
                  <path d="M12 2 Q12 12 22 12 Q12 12 12 22 Q12 12 2 12 Q12 12 12 2 Z" />
                </svg>
                <span>Lot-Specific COAs</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#1C1410" aria-hidden="true" className="shrink-0">
                  <path d="M12 2 Q12 12 22 12 Q12 12 12 22 Q12 12 2 12 Q12 12 12 2 Z" />
                </svg>
                <span>Cold-Chain 2–8°C</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#1C1410" aria-hidden="true" className="shrink-0">
                  <path d="M12 2 Q12 12 22 12 Q12 12 12 22 Q12 12 2 12 Q12 12 12 2 Z" />
                </svg>
                <span>USA-Synthesised</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#1C1410" aria-hidden="true" className="shrink-0">
                  <path d="M12 2 Q12 12 22 12 Q12 12 12 22 Q12 12 2 12 Q12 12 12 2 Z" />
                </svg>
                <span>Same-Day Dispatch</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#1C1410" aria-hidden="true" className="shrink-0">
                  <path d="M12 2 Q12 12 22 12 Q12 12 12 22 Q12 12 2 12 Q12 12 12 2 Z" />
                </svg>
                <span>24/7 Lab Support</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#1C1410" aria-hidden="true" className="shrink-0">
                  <path d="M12 2 Q12 12 22 12 Q12 12 12 22 Q12 12 2 12 Q12 12 12 2 Z" />
                </svg>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 5: KEY PILLARS INTERACTIVE SHOWCASE                               */}
        {/* ========================================================================= */}
        <KeyPillarsSection />

        {/* ========================================================================= */}
        {/* WORD-BY-WORD SCRUB REVEAL + ORBITING WORD-PILL CARDS (REFERENCE 00:12)    */}
        {/* ========================================================================= */}
        <section
          ref={wordOrbitSectionRef}
          data-motion-owner="true"
          className="relative py-16 sm:py-28 md:py-40 px-4 sm:px-6 md:px-12 bg-[#FAF7F2] border-t border-[#1A1715]/10 overflow-hidden"
        >
          <div className="relative max-w-4xl mx-auto py-8 sm:py-14">
            {/* Orbiting Staggered Word-Pill Cards (Desktop Perimeter) */}
            <div className="word-orbit-pill hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#1A1715]/10 shadow-sm text-[12px] font-medium text-[#1A1715] absolute -top-4 left-[18%]">
              <span className="w-2 h-2 rounded-full bg-[#3E5850]" />
              <span>≥99% Purity</span>
            </div>
            <div className="word-orbit-pill hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#1A1715]/10 shadow-sm text-[12px] font-medium text-[#1A1715] absolute top-2 right-[12%]">
              <span className="w-2 h-2 rounded-full bg-[#D2B48C]" />
              <span>Batch COA</span>
            </div>
            <div className="word-orbit-pill hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#1A1715]/10 shadow-sm text-[12px] font-medium text-[#1A1715] absolute top-[46%] -left-10 lg:-left-16">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>HPLC Verified</span>
            </div>
            <div className="word-orbit-pill hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#1A1715]/10 shadow-sm text-[12px] font-medium text-[#1A1715] absolute top-[44%] -right-8 lg:-right-14">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Mass Spec</span>
            </div>
            <div className="word-orbit-pill hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#1A1715]/10 shadow-sm text-[12px] font-medium text-[#1A1715] absolute -bottom-3 left-[26%]">
              <span className="w-2 h-2 rounded-full bg-sky-500" />
              <span>Cold-Chain</span>
            </div>
            <div className="word-orbit-pill hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#1A1715]/10 shadow-sm text-[12px] font-medium text-[#1A1715] absolute -bottom-2 right-[16%]">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <span>USA Synthesized</span>
            </div>

            {/* Centered Large Word-by-Word Scrub Statement */}
            <div className="text-center max-w-3xl mx-auto">
              <ScrollTextReveal
                text="Heramino empowers researchers with verified molecular purity like never before. Explore compounds backed by third-party HPLC and mass spectrometry for uncompromised scientific precision."
                highlightWords={["verified", "molecular", "purity", "third-party", "HPLC", "mass", "spectrometry", "uncompromised"]}
                highlightColor="#3E5850"
                className="text-2xl sm:text-3xl md:text-[40px] font-serif font-normal leading-[1.32] tracking-[-0.015em] text-[#1A1715]"
                start="top 82%"
                end="top 28%"
              />
            </div>

            {/* Mobile/Tablet Word-Pill Wrap */}
            <div className="mt-8 flex md:hidden flex-wrap items-center justify-center gap-2.5">
              {[
                { label: "≥99% Purity", dot: "bg-[#3E5850]" },
                { label: "Batch COA", dot: "bg-[#D2B48C]" },
                { label: "HPLC Verified", dot: "bg-emerald-500" },
                { label: "Mass Spec", dot: "bg-amber-500" },
                { label: "Cold-Chain", dot: "bg-sky-500" },
                { label: "USA Synthesized", dot: "bg-rose-400" },
              ].map((pill) => (
                <span
                  key={pill.label}
                  className="word-orbit-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#1A1715]/10 shadow-xs text-[11px] font-medium text-[#1A1715]"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${pill.dot}`} />
                  <span>{pill.label}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 7: RESEARCH CATEGORIES (SELECT BY CATEGORY)                       */}
        {/* ========================================================================= */}
        <section
          id="sec7"
          ref={advantagesRef}
          data-motion-owner="true"
          className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#FAF7F2] border-t border-b border-[#1A1715]/10 overflow-x-clip"
        >
          <div className="max-w-7xl mx-auto">
            <CategoriesSection />
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 8: COA THREE-STEP WAVE TIMELINE (ISOLATE · VERIFY · RELEASE)      */}
        {/* ========================================================================= */}
        <CoaWaveSection />

        {/* ========================================================================= */}
        {/* SECTION: MILITARY & VETERAN RESEARCH DISCOUNT                              */}
        {/* ========================================================================= */}
        <MilitaryDiscountSection />

        {/* ========================================================================= */}
        {/* SECTION 9: RESEARCH GUIDES (HERAMINO ESPRESSO DOSSIER SHOWCASE)           */}
        {/* ========================================================================= */}
        <section
          id="sec-webinars"
          ref={webinarsRef}
          data-motion-owner="webinars"
          style={{ backgroundColor: "#0E0A08", borderColor: "rgba(210, 180, 140, 0.14)" }}
          className="pt-14 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 md:px-12 lg:px-20 border-t overflow-hidden"
        >
          <div className="max-w-7xl mx-auto">
            {/* Compact Editorial Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#D2B48C] mb-2.5">
                  <GraduationCap className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                  <span>Technical Documentation · Lab Protocols</span>
                </div>
                <h2
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  className="text-2xl sm:text-3xl lg:text-[40px] font-normal tracking-[-0.015em] leading-[1.1] text-[#F5F1EB]"
                >
                  Analytical Guides &amp;{" "}
                  <span className="italic text-[#D2B48C]">Handling Protocols</span>
                </h2>
              </div>

              <Link
                href="/blog"
                style={{
                  backgroundColor: "#F5F1EB",
                  color: "#1A1715",
                  fontFamily: "var(--font-opensans), system-ui, sans-serif",
                }}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-[2px] text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-white transition-colors shrink-0 self-start lg:self-end group"
              >
                <span>Explore All Guides</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" strokeWidth={1.6} />
              </Link>
            </div>

            {/* 3 Compact Dark Espresso Protocol Cards (Horizontal Swipe on Mobile, 3-Col Grid on md+) */}
            <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-5 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0">
              {[
                {
                  num: "PROTOCOL 01",
                  tag: "COA Verification",
                  img: "/assets/heramino-guide-coa.jpg",
                  title: "How to Read a Certificate of Analysis",
                  desc: "What each section of a COA means, and which chromatographic figures matter.",
                  href: "/certificates",
                },
                {
                  num: "PROTOCOL 02",
                  tag: "Chromatography",
                  img: "/assets/heramino-guide-hplc.jpg",
                  title: "What ≥99% HPLC Purity Means",
                  desc: "How reverse-phase purity is quantified, and why the remaining fraction matters.",
                  href: "/certificates",
                },
                {
                  num: "PROTOCOL 03",
                  tag: "Lab Handling",
                  img: "/assets/heramino-guide-storage.jpg",
                  title: "Reconstitution and Storage",
                  desc: "Handling lyophilized peptides under cold-chain conditions for reproducible runs.",
                  href: "/peptide-calculator",
                },
              ].map((guide, idx) => (
                <Link
                  key={idx}
                  href={guide.href}
                  className="webinar-card group w-[78vw] max-w-[300px] md:w-auto md:max-w-none shrink-0 snap-center md:snap-align-none rounded-[16px] bg-[#16110E] border border-[#D2B48C]/15 hover:border-[#D2B48C]/45 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 shadow-[0_10px_28px_rgba(0,0,0,0.24)]"
                >
                  {/* Compact Top Studio Image with Protocol Pill */}
                  <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-[#0E0A08]">
                    <Image
                      src={guide.img}
                      alt={guide.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105 brightness-90"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(14,10,8,0.12) 0%, rgba(22,17,14,0.85) 100%)",
                      }}
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#0E0A08]/80 backdrop-blur-md border border-[#D2B48C]/25 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#D2B48C]">
                      {guide.num}
                    </span>
                  </div>

                  {/* Compact Card Body */}
                  <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
                    <div>
                      <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#D2B48C]/90">
                        {guide.tag}
                      </span>
                      <h3
                        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                        className="mt-1 text-xl sm:text-[22px] font-normal leading-[1.2] text-[#F5F1EB] group-hover:text-[#D2B48C] transition-colors"
                      >
                        {guide.title}
                      </h3>
                      <p
                        style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif" }}
                        className="mt-2 text-[12.5px] leading-[1.5] text-[#CFC8C0]/85 line-clamp-2"
                      >
                        {guide.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#F5F1EB]/85 group-hover:text-white transition-colors">
                        Read Protocol
                      </span>
                      <span className="w-8 h-8 rounded-full bg-[#3E5850] text-[#F5F1EB] group-hover:bg-[#D2B48C] group-hover:text-[#1A1715] flex items-center justify-center transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* WHY CHOOSE US SECTION (ACCORDING TO REFERENCE DESIGN)                       */}
        {/* ========================================================================= */}
        <WhyChooseUsSection />

        {/* ========================================================================= */}
        {/* SECTION 10: BLOG SECTION (PRACTICAL READS / REFERENCE DESIGN)              */}
        {/* ========================================================================= */}
        <BlogSection posts={posts} />

        {/* ========================================================================= */}
        {/* SECTION 10: FREQUENTLY ASKED QUESTIONS (ACCORDION & CALLOUT)              */}
        {/* ========================================================================= */}
        <FAQSection
          id="sec10"
          faqs={FAQ_ITEMS}
          calloutButtonLink="#sec11"
        />

        {/* ========================================================================= */}
        {/* SECTION 10.5: INTERACTIVE BRAND ORB CHAMBER                               */}
        {/* ========================================================================= */}
        <InteractiveBrandChamber />

        {/* ========================================================================= */}
        {/* SECTION 11: CONTACT US (Framer Motion whileInView Stagger Animation)      */}
        {/* ========================================================================= */}
        <ContactSection id="sec11" />

        {/* Full-Screen High-Definition Scientific Simulation Video Modal */}
        <AnimatePresence>
          {videoModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-xl"
              onClick={() => setVideoModalOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.92, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.92, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl bg-[#0B0D13] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/40">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                    <div>
                      <h4 className="text-sm font-semibold text-white tracking-wide">
                        Aqueous Cellular Dispersal & Bio-Synthesis Dynamics
                      </h4>
                      <p className="text-[11px] text-gray-400">
                        High-resolution molecular stability & hydration kinetic model
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(false)}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Video / Visual Player */}
                <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                  <video
                    src="/assets/heramino-retatrutide-hand.mp4"
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Modal Footer Specs */}
                <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-3.5 bg-white/5 border-t border-white/10 text-xs text-gray-300">
                  <div className="flex items-center gap-4">
                    <span>Batch: <strong className="text-white font-mono">LOT-AM-2026-X</strong></span>
                    <span>Purity: <strong className="text-emerald-400">99.8% HPLC</strong></span>
                    <span>Equilibrium: <strong className="text-white">37.0°C</strong></span>
                  </div>
                  <Link
                    href="/certificates"
                    className="px-4 py-1.5 rounded-full bg-white hover:bg-gray-100 text-[#0F0F11] font-semibold text-[11px] uppercase tracking-wider transition-colors"
                  >
                    Verify Lot COA
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ========================================================================= */}
        {/* SECTION 12: SUBMERGED HERAMINO LOGO FOOTER                                */}
        {/* ========================================================================= */}
        <Footer giantText="Heramino" brandTitle="Heramino" scrollReveal={true} />

      </div>
    </main>
  );
}

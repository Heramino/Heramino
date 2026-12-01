"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";

export default function AgeGate() {
  const [hasHydrated, setHasHydrated] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDenied, setIsDenied] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
    const isVerified = document.cookie.includes("age_verified=true");
    if (!isVerified) {
      setIsVisible(true);
    }
  }, []);

  // Lock scroll and pause videos globally while the gate is visible.
  useEffect(() => {
    const videos = document.querySelectorAll("video");
    if (isVisible) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      videos.forEach((v) => v.pause());
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      videos.forEach((v) => v.play().catch(() => {}));
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isVisible]);

  const handleConfirm = () => {
    document.cookie = "age_verified=true; max-age=31536000; path=/";
    setIsVisible(false);
  };

  const handleDeny = () => {
    setIsDenied(true);
  };

  const handleGoBack = () => {
    setIsDenied(false);
  };

  if (!hasHydrated) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="heramino-shared-chrome fixed inset-0 z-[999999] flex items-center justify-center p-3 sm:p-6 bg-[#1C1410]/80 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 14, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative w-full max-w-[940px] bg-[#FAF7F2] rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_28px_80px_rgba(20,14,10,0.55)] border border-[#1A1715]/15 my-auto"
          >
            <AnimatePresence mode="wait">
              {!isDenied ? (
                <div className="grid grid-cols-1 md:grid-cols-[42%_58%] min-h-[470px]">
                  {/* Left Column: Heramino Editorial Laboratory Visual */}
                  <div className="relative min-h-[220px] md:min-h-[470px] bg-[#1C1410] overflow-hidden flex flex-col justify-between p-6 sm:p-8 text-[#FAF7F2]">
                    <Image
                      src="/assets/heramino-hero-vials-espresso.jpg"
                      alt="Heramino laboratory-verified research peptides"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover object-center opacity-85"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-b from-[#1C1410]/70 via-[#1C1410]/20 to-[#1C1410]/85 pointer-events-none"
                    />

                    {/* Top Brand Logo */}
                    <div className="relative z-10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/email/logo.png"
                        alt="Heramino"
                        className="h-9 w-auto object-contain"
                      />
                    </div>

                    {/* Bottom Laboratory Standards Callout */}
                    <div className="relative z-10 pt-8">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#C8A878] font-semibold mb-1.5">
                        Laboratory Standards
                      </p>
                      <p className="font-editorial-serif text-2xl sm:text-[28px] font-normal leading-tight text-[#FAF7F2]">
                        ≥99% HPLC
                        <span className="block text-lg sm:text-xl text-[#E6DDD1]/90">
                          Third-Party Verified
                        </span>
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.12em] text-[#E6DDD1]/85">
                        <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs">
                          Lot COAs
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs">
                          RUO Only
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Verification Copy & Actions */}
                  <div className="p-6 sm:p-9 lg:p-11 flex flex-col justify-between text-left bg-[#FAF7F2]">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE9DF] border border-[#9A7B56]/30 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3E5850] mb-4">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#9A7B56]" />
                        21+ Restricted Access
                      </span>

                      <h2 className="font-editorial-serif text-3xl sm:text-4xl lg:text-[40px] font-normal text-[#1A1715] leading-[1.08] tracking-tight">
                        Age &amp; Research
                        <span className="block italic">Verification</span>
                      </h2>

                      <div className="w-12 h-px bg-[#9A7B56] my-5" />

                      <div className="rounded-lg bg-[#F3EEE6] border border-[#1A1715]/10 p-4 space-y-2.5 mb-7">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1715]">
                          In-Vitro Research Use Only
                        </p>
                        <p className="text-xs sm:text-[13px] text-[#5C544D] leading-relaxed">
                          All compounds supplied by Heramino are strictly for{" "}
                          <em>in-vitro</em> laboratory research and analytical calibration. They are not for human consumption, clinical use, or dietary supplementation.
                        </p>
                        <p className="text-xs sm:text-[13px] font-semibold text-[#1A1715] leading-relaxed pt-1">
                          Confirm you are 21 years or older and accessing this catalogue solely for qualified research.
                        </p>
                      </div>

                      {/* Buttons Row */}
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={handleConfirm}
                          className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#3E5850] hover:bg-[#2F453E] active:scale-[0.99] text-[#FAF7F2] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] transition-all shadow-sm cursor-pointer"
                        >
                          <span>I Am 21 or Older</span>
                          <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white/25 group-hover:translate-x-0.5 transition-all">
                            <ArrowRight className="w-3.5 h-3.5 text-[#FAF7F2]" />
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={handleDeny}
                          className="px-5 py-3 rounded-full border border-[#1A1715]/20 bg-white hover:bg-[#EFE9DF] active:scale-98 text-[#1A1715] text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer"
                        >
                          Under 21
                        </button>
                      </div>
                    </div>

                    {/* Footer Legal Terms Link */}
                    <p className="text-[10px] uppercase tracking-[0.1em] text-[#7B746C] mt-7 pt-4 border-t border-[#1A1715]/10">
                      By entering, you agree to our{" "}
                      <Link
                        href="/terms-and-conditions"
                        className="text-[#1A1715] hover:text-[#3E5850] underline underline-offset-2 transition-colors"
                      >
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/terms-and-conditions"
                        className="text-[#1A1715] hover:text-[#3E5850] underline underline-offset-2 transition-colors"
                      >
                        Research Use Policy
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              ) : (
                /* Denied State */
                <motion.div
                  key="denied"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-8 sm:p-14 text-center max-w-lg mx-auto bg-[#FAF7F2]"
                >
                  <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#EFE9DF] border border-[#9A7B56]/30 flex items-center justify-center text-[#9A7B56]">
                    <Lock className="w-6 h-6" />
                  </div>

                  <h3 className="font-editorial-serif text-2xl sm:text-3xl font-normal text-[#1A1715] mb-3">
                    Access Restricted
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5C544D] leading-relaxed mb-7">
                    You must be at least 21 years of age to access this website and purchase laboratory research peptides.
                  </p>

                  <button
                    type="button"
                    onClick={handleGoBack}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#1A1715]/20 bg-white hover:bg-[#EFE9DF] text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1715] transition-all cursor-pointer"
                  >
                    Go Back
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

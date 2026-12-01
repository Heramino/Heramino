"use client";

import React from "react";
import Link from "next/link";
import { Crown, Gift, Star } from "lucide-react";

const PERK_ITEMS = [
  {
    icon: Star,
    title: "Earn Points",
    subtitle: "For every dollar spent",
  },
  {
    icon: Gift,
    title: "Unlock Rewards",
    subtitle: "Exclusive discounts & kits",
  },
  {
    icon: Crown,
    title: "VIP Access",
    subtitle: "Early access to new batches",
  },
];

/**
 * Horizontal loyalty & lab-rewards banner placed after the FAQ section on product pages.
 */
export default function LoyaltyRewardsStrip() {
  return (
    <section
      aria-label="Heramino Loyalty Program"
      className="heramino-shared-chrome bg-[#FAF7F2] px-4 sm:px-6 lg:px-10 py-10 sm:py-14 border-t border-[#1A1715]/10"
    >
      <div className="max-w-7xl lg:max-w-[1440px] mx-auto rounded-[8px] overflow-hidden bg-[#F3EEE6] border border-[#1A1715]/10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Warm Espresso Card */}
        <div className="lg:col-span-5 bg-[#1C1410] text-[#FAF7F2] p-7 sm:p-10 rounded-[8px] flex flex-col justify-center">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#C8A878] font-medium mb-2">
            Loyalty Program
          </p>
          <h2 className="font-editorial-serif text-2xl sm:text-[32px] font-normal leading-[1.15] text-[#FAF7F2]">
            Good choices
            <br />
            deserve rewards.
          </h2>
          <p className="mt-3 text-xs sm:text-[13px] text-[#E6DDD1]/85 leading-relaxed max-w-sm">
            Earn points on every order and unlock exclusive perks.
          </p>
          <Link
            href="/register"
            className="mt-6 inline-flex w-fit items-center justify-center px-6 py-2.5 rounded-[4px] bg-[#C8A878] hover:bg-[#D4B78B] text-[#1C1410] text-xs font-semibold tracking-wide transition-colors"
          >
            Join Now
          </Link>
        </div>

        {/* Right 3-Column Perks */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#1A1715]/10 items-center py-6 sm:py-8 px-4 sm:px-6">
          {PERK_ITEMS.map(({ icon: Icon, title, subtitle }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center px-4 py-5 sm:py-2"
            >
              <div className="w-11 h-11 rounded-full bg-[#9A7B56] text-[#FAF7F2] flex items-center justify-center mb-3.5 shadow-2xs">
                <Icon className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <h3 className="text-xs sm:text-[13px] font-semibold text-[#1A1715] tracking-wide">
                {title}
              </h3>
              <p className="mt-1 text-[11px] sm:text-xs text-[#6E655D] leading-snug max-w-[160px]">
                {subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

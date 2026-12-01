"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  Droplets,
  FileSpreadsheet,
  FlaskConical,
  RotateCcw,
  Scale,
  ShieldCheck,
  Sun,
  ThermometerSnowflake,
  Wind,
} from "lucide-react";
import FAQSection from "@/components/FAQSection";
import { CALCULATOR_FAQS } from "@/lib/calculatorFaqs";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import SyringePistonVisualizer from "@/components/calculator/SyringePistonVisualizer";

const MASS_PRESETS = [2, 3, 5, 10, 15, 30];
const VOLUME_PRESETS = [1, 2, 3];

const CHART_ROWS = [
  { mass: 2, vol: 1, mgml: "2.00", mcgml: "2,000", perTenth: "200 mcg" },
  { mass: 2, vol: 2, mgml: "1.00", mcgml: "1,000", perTenth: "100 mcg" },
  { mass: 2, vol: 3, mgml: "0.67", mcgml: "667", perTenth: "66.7 mcg" },
  { mass: 3, vol: 1, mgml: "3.00", mcgml: "3,000", perTenth: "300 mcg" },
  { mass: 3, vol: 2, mgml: "1.50", mcgml: "1,500", perTenth: "150 mcg" },
  { mass: 3, vol: 3, mgml: "1.00", mcgml: "1,000", perTenth: "100 mcg" },
  { mass: 5, vol: 1, mgml: "5.00", mcgml: "5,000", perTenth: "500 mcg" },
  { mass: 5, vol: 2, mgml: "2.50", mcgml: "2,500", perTenth: "250 mcg" },
  { mass: 5, vol: 3, mgml: "1.67", mcgml: "1,667", perTenth: "166.7 mcg" },
  { mass: 10, vol: 1, mgml: "10.00", mcgml: "10,000", perTenth: "1,000 mcg" },
  { mass: 10, vol: 2, mgml: "5.00", mcgml: "5,000", perTenth: "500 mcg" },
  { mass: 10, vol: 3, mgml: "3.33", mcgml: "3,333", perTenth: "333.3 mcg" },
  { mass: 15, vol: 1, mgml: "15.00", mcgml: "15,000", perTenth: "1,500 mcg" },
  { mass: 15, vol: 2, mgml: "7.50", mcgml: "7,500", perTenth: "750 mcg" },
  { mass: 15, vol: 3, mgml: "5.00", mcgml: "5,000", perTenth: "500 mcg" },
  { mass: 30, vol: 1, mgml: "30.00", mcgml: "30,000", perTenth: "3,000 mcg" },
  { mass: 30, vol: 2, mgml: "15.00", mcgml: "15,000", perTenth: "1,500 mcg" },
  { mass: 30, vol: 3, mgml: "10.00", mcgml: "10,000", perTenth: "1,000 mcg" },
];

type GuideTab = "procedure" | "matrix" | "storage" | "glossary";

export default function PeptideCalculatorClient() {
  const [mass, setMass] = useState<number>(5);
  const [volume, setVolume] = useState<number>(2);
  const [activeGuide, setActiveGuide] = useState<GuideTab>("procedure");

  const isValid = !isNaN(mass) && !isNaN(volume) && mass > 0 && volume > 0;
  const mgPerMl = isValid ? mass / volume : 0;
  const mcgPerMl = isValid ? mgPerMl * 1000 : 0;

  const handleReset = () => {
    setMass(5);
    setVolume(2);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1715] selection:bg-[#EFEAE0] selection:text-[#1C1410]">
      {/* ===================================================================== */}
      {/* 1. ASYMMETRIC SPLIT HERO (LEFT EDITORIAL + RIGHT WARM DESK VISUAL)    */}
      {/* ===================================================================== */}
      <section className="pt-28 sm:pt-32 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-8 max-w-7xl lg:max-w-[1400px] mx-auto">
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Research Tools", href: "/blog" },
              { label: "Reconstitution Calculator" },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFEAE0] border border-[#9A7B56]/30 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9A7B56]" />
              Heramino Analytical Tool
            </span>

            <h1 className="font-editorial-serif text-4xl sm:text-5xl lg:text-[54px] font-normal text-[#1A1715] leading-[1.04] tracking-tight">
              Peptide Concentration Calculator
            </h1>

            <p className="text-xs sm:text-sm text-[#5C544D] leading-[1.7]">
              Dissolving a lyophilized peptide in a measured diluent volume establishes working strength. Enter <strong className="text-[#1A1715]">vial mass (mg)</strong> and <strong className="text-[#1A1715]">diluent volume (mL)</strong> to compute concentration in <strong className="text-[#1A1715]">mg/mL</strong> and <strong className="text-[#1A1715]">mcg/mL</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-[#EFEAE0]/70 border border-[#9A7B56]/30 text-[11px] text-[#4A433D] leading-snug">
                <strong className="block text-[#1C1410] uppercase tracking-wider mb-1">
                  RUO Only
                </strong>
                Strictly for in-vitro laboratory work. No clinical or dosing guidance.
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-[#1A1715]/10 text-[11px] text-[#5C544D] leading-snug">
                <strong className="block text-[#3E5850] uppercase tracking-wider mb-1">
                  Math Scope
                </strong>
                Pure concentration arithmetic: mass ÷ diluent volume.
              </div>
            </div>
          </div>

          {/* Right Column: Framed Warm Calculator Desk Still Life */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[16/9] rounded-[24px] sm:rounded-[30px] overflow-hidden border border-[#1A1715]/12 shadow-[0_24px_60px_rgba(28,20,16,0.14)] bg-[#1C1410]">
              <Image
                src="/assets/calculator/heramino-warm-calculator-hero.png"
                alt="Heramino Warm Laboratory Calculator & Reconstitution Desk"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 780px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1410]/45 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-[#1C1410]/85 backdrop-blur-md border border-[#D2B48C]/30 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D2B48C]">
                  Heramino Laboratory Standard
                </span>
                <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[#1C1410]/85 backdrop-blur-md border border-white/15 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]">
                  Bacteriostatic Diluent Math
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. TWO-COLUMN CALCULATOR WORKBENCH (DARK CONSOLE + SYRINGE STAGE)     */}
      {/* ===================================================================== */}
      <section
        id="calculator"
        className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl lg:max-w-[1400px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Console: Dark Espresso Inputs & Live Concentration Readout */}
          <div
            style={{ backgroundColor: "#1C1410", borderColor: "rgba(210, 180, 140, 0.2)" }}
            className="lg:col-span-5 rounded-[24px] border p-6 sm:p-8 text-[#FAF7F2] flex flex-col justify-between gap-7 shadow-[0_20px_50px_rgba(28,20,16,0.16)]"
          >
            <div>
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#D2B48C]/15 border border-[#D2B48C]/30 flex items-center justify-center text-[#D2B48C]">
                    <Calculator className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-editorial-serif text-xl sm:text-2xl font-normal text-[#FAF7F2] leading-none">
                      Concentration Console
                    </h2>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#D2B48C]">
                      Live Calculation
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-[10.5px] font-semibold uppercase tracking-wider text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Input 1: Vial Mass */}
              <div className="mt-6 space-y-2.5">
                <label
                  htmlFor="calc-mass"
                  className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#CFC8C0]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5 text-[#D2B48C]" />
                    Vial Mass (mg)
                  </span>
                  <span className="text-[#D2B48C]">{mass || 0} mg</span>
                </label>
                <input
                  id="calc-mass"
                  type="number"
                  min={0.1}
                  step="any"
                  value={Number.isNaN(mass) ? "" : mass}
                  onChange={(e) => setMass(parseFloat(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-[#FAF7F2] text-sm font-semibold focus:outline-none focus:border-[#D2B48C]"
                />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {MASS_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setMass(preset)}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        mass === preset
                          ? "bg-[#D2B48C] text-[#1C1410]"
                          : "bg-white/10 text-[#CFC8C0] hover:bg-white/20"
                      }`}
                    >
                      {preset} mg
                    </button>
                  ))}
                </div>
              </div>

              {/* Input 2: Diluent Volume */}
              <div className="mt-6 space-y-2.5">
                <label
                  htmlFor="calc-volume"
                  className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#CFC8C0]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-[#D2B48C]" />
                    Diluent Volume (mL)
                  </span>
                  <span className="text-[#D2B48C]">{volume || 0} mL</span>
                </label>
                <input
                  id="calc-volume"
                  type="number"
                  min={0.1}
                  step="any"
                  value={Number.isNaN(volume) ? "" : volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-[#FAF7F2] text-sm font-semibold focus:outline-none focus:border-[#D2B48C]"
                />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {VOLUME_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setVolume(preset)}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        volume === preset
                          ? "bg-[#D2B48C] text-[#1C1410]"
                          : "bg-white/10 text-[#CFC8C0] hover:bg-white/20"
                      }`}
                    >
                      {preset} mL
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Output Box */}
            <div className="rounded-2xl bg-black/30 border border-[#D2B48C]/25 p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#CFC8C0]">
                    mg per mL
                  </span>
                  <div className="mt-1 text-2xl sm:text-3xl font-semibold text-[#D2B48C]">
                    {isValid ? mgPerMl.toFixed(2) : "—"}
                  </div>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#CFC8C0]">
                    mcg per mL
                  </span>
                  <div className="mt-1 text-2xl sm:text-3xl font-semibold text-[#FAF7F2]">
                    {isValid ? Math.round(mcgPerMl).toLocaleString() : "—"}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 text-[11px] text-[#CFC8C0]">
                {isValid
                  ? `${mass} mg ÷ ${volume} mL = ${mgPerMl.toFixed(2)} mg/mL (${Math.round(mcgPerMl).toLocaleString()} mcg/mL)`
                  : "Enter positive numbers for both vial mass and diluent volume."}
              </div>
            </div>
          </div>

          {/* Right Stage: Syringe Piston Calibration Visualizer */}
          <div className="lg:col-span-7 bg-white rounded-[24px] border border-[#1A1715]/10 p-5 sm:p-8 shadow-[0_14px_40px_rgba(28,20,16,0.05)] flex flex-col justify-center">
            <SyringePistonVisualizer
              massMg={mass}
              volumeMl={volume}
              onMassChange={(m) => setMass(m)}
              onVolumeChange={(v) => setVolume(v)}
            />
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. INTERACTIVE BENCH REFERENCE MANUAL (TABBED SIDEBAR + STAGE)        */}
      {/* ===================================================================== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl lg:max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sticky Left Module Switcher */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <div className="bg-[#EFEAE0]/80 border border-[#1A1715]/10 rounded-2xl p-6">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A7B56] mb-1.5">
                Bench Reference
              </span>
              <h2 className="font-editorial-serif text-2xl sm:text-3xl font-normal text-[#1A1715] mb-5">
                Reconstitution Manual
              </h2>

              <div className="flex flex-col gap-2">
                {(
                  [
                    {
                      id: "procedure",
                      num: "01",
                      title: "Procedure & Common Mistakes",
                      icon: FlaskConical,
                    },
                    {
                      id: "matrix",
                      num: "02",
                      title: "18-Row Concentration Matrix",
                      icon: FileSpreadsheet,
                    },
                    {
                      id: "storage",
                      num: "03",
                      title: "Storage & Degradation",
                      icon: ThermometerSnowflake,
                    },
                    {
                      id: "glossary",
                      num: "04",
                      title: "Analytical Glossary",
                      icon: CheckCircle2,
                    },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = activeGuide === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveGuide(tab.id)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${
                        active
                          ? "bg-[#1C1410] border-[#1C1410] text-[#FAF7F2] shadow-xs"
                          : "bg-white/80 border-[#1A1715]/10 text-[#4A433D] hover:bg-white hover:text-[#1C1410]"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? "text-[#D2B48C]" : "text-[#9A7B56]"
                        }`}
                      />
                      <div className="min-w-0">
                        <span
                          className={`block text-[9.5px] font-semibold uppercase tracking-widest ${
                            active ? "text-[#D2B48C]" : "text-[#8C7B68]"
                          }`}
                        >
                          Module {tab.num}
                        </span>
                        <span className="block text-xs font-semibold truncate">{tab.title}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Dynamic Stage */}
          <div className="lg:col-span-8 bg-white rounded-[24px] border border-[#1A1715]/10 p-6 sm:p-10 shadow-2xs">
            {activeGuide === "procedure" && (
              <div className="space-y-8">
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56]">
                    Three Physical Steps
                  </span>
                  <h3 className="font-editorial-serif text-2xl sm:text-3xl font-normal text-[#1A1715] mt-1">
                    Prep, Transfer &amp; Gentle Dissolution
                  </h3>
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      {
                        step: "01 · Prep",
                        body: "Allow the sealed lyophilized vial to equilibrate to room temperature (20–30 min) and swab the rubber stopper with sterile alcohol.",
                      },
                      {
                        step: "02 · Transfer",
                        body: "Draw the measured diluent volume into a sterile syringe and angle the needle along the interior glass wall to release gently.",
                      },
                      {
                        step: "03 · Dissolve",
                        body: "Swirl slowly until the lyophilized cake dissolves completely. Never shake or vortex vigorously to avoid peptide shear.",
                      },
                    ].map((card) => (
                      <div
                        key={card.step}
                        className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#1A1715]/10 space-y-2"
                      >
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#3E5850]">
                          {card.step}
                        </div>
                        <p className="text-xs text-[#5C544D] leading-relaxed">{card.body}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-[#1A1715]/10">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-[#1A1715] mb-3">
                    Five Common Errors That Compromise a Vial
                  </h4>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#5C544D]">
                    <li>• <strong>Shaking instead of swirling:</strong> Mechanical shear causes foaming and structural aggregation.</li>
                    <li>• <strong>Blasting diluent straight onto the cake:</strong> Direct jet impact damages delicate peptide bonds.</li>
                    <li>• <strong>Using tap or non-sterile water:</strong> Introduces microbes and trace ions that degrade solutions.</li>
                    <li>• <strong>Decimal-place confusion (mg vs mcg):</strong> 1 mg equals 1,000 mcg — always check unit labels.</li>
                    <li>• <strong>Repeated freeze-thaw cycles:</strong> Aliquot working volumes instead of refreezing reconstituted vials.</li>
                  </ul>
                </div>
              </div>
            )}

            {activeGuide === "matrix" && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56]">
                      Interactive Lookup Table
                    </span>
                    <h3 className="font-editorial-serif text-2xl sm:text-3xl font-normal text-[#1A1715] mt-1">
                      Standard Concentration Reference
                    </h3>
                  </div>
                  <span className="text-[11px] text-[#6E655D]">
                    Click any row to load into calculator
                  </span>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-[#1A1715]/10">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#EFEAE0] text-[#1C1410] uppercase tracking-wider text-[10.5px]">
                      <tr>
                        <th className="py-3 px-4">Vial Mass</th>
                        <th className="py-3 px-4">Diluent</th>
                        <th className="py-3 px-4">mg / mL</th>
                        <th className="py-3 px-4">mcg / mL</th>
                        <th className="py-3 px-4">Per 0.1 mL</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1A1715]/10">
                      {CHART_ROWS.map((row, idx) => {
                        const isSelected = mass === row.mass && volume === row.vol;
                        return (
                          <tr
                            key={idx}
                            onClick={() => {
                              setMass(row.mass);
                              setVolume(row.vol);
                            }}
                            className={`cursor-pointer transition-colors ${
                              isSelected
                                ? "bg-[#3E5850]/10 font-semibold text-[#1C1410]"
                                : "hover:bg-[#FAF7F2] text-[#4A433D]"
                            }`}
                          >
                            <td className="py-2.5 px-4">{row.mass} mg</td>
                            <td className="py-2.5 px-4">{row.vol} mL</td>
                            <td className="py-2.5 px-4">{row.mgml} mg/mL</td>
                            <td className="py-2.5 px-4">{row.mcgml} mcg/mL</td>
                            <td className="py-2.5 px-4 text-[#9A7B56]">{row.perTenth}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeGuide === "storage" && (
              <div className="space-y-6">
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56]">
                    Thermal Stability
                  </span>
                  <h3 className="font-editorial-serif text-2xl sm:text-3xl font-normal text-[#1A1715] mt-1">
                    Storage &amp; Degradation Controls
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#1A1715]/10 space-y-2">
                    <ThermometerSnowflake className="w-5 h-5 text-[#3E5850]" />
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#1A1715]">
                      Dry Lyophilized (-20°C)
                    </div>
                    <p className="text-xs text-[#5C544D] leading-relaxed">
                      Sealed dry vials remain stable for 24–36 months at -20°C (or -80°C archival).
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#1A1715]/10 space-y-2">
                    <Sun className="w-5 h-5 text-[#9A7B56]" />
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#1A1715]">
                      Reconstituted (2–8°C)
                    </div>
                    <p className="text-xs text-[#5C544D] leading-relaxed">
                      Keep aqueous solutions refrigerated away from UV light and use within 21–28 days.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#1A1715]/10 space-y-2">
                    <Wind className="w-5 h-5 text-[#1C1410]" />
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#1A1715]">
                      Minimize Agitation
                    </div>
                    <p className="text-xs text-[#5C544D] leading-relaxed">
                      Avoid air exposure, repeated thermal cycling, and mechanical shaking.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeGuide === "glossary" && (
              <div className="space-y-5">
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56]">
                    Definitions
                  </span>
                  <h3 className="font-editorial-serif text-2xl sm:text-3xl font-normal text-[#1A1715] mt-1">
                    Key Reconstitution Terms
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      term: "Lyophilized Cake",
                      def: "Freeze-dried solid peptide powder sealed under vacuum for ambient transit stability.",
                    },
                    {
                      term: "Diluent",
                      def: "Sterile bacteriostatic water or reagent solvent used to dissolve dry peptide mass.",
                    },
                    {
                      term: "Working Concentration",
                      def: "Actual strength of the dissolved solution (mg/mL or mcg/mL) at the bench.",
                    },
                    {
                      term: "Aliquot",
                      def: "Measured sub-volume divided into single-use tubes to prevent repeat freeze-thaw cycles.",
                    },
                  ].map((item) => (
                    <div
                      key={item.term}
                      className="p-4 rounded-xl bg-[#FAF7F2] border border-[#1A1715]/10"
                    >
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1410] mb-1">
                        {item.term}
                      </h4>
                      <p className="text-xs text-[#5C544D] leading-relaxed">{item.def}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. UNIFIED FAQ & RUO NOTICE                                           */}
      {/* ===================================================================== */}
      <FAQSection
        id="faq-section"
        title={
          <>
            CALCULATOR FAQ,
            <br />
            ANSWERED CLEARLY
          </>
        }
        faqs={CALCULATOR_FAQS}
      />

      <section className="py-12 pb-28 sm:pb-36 px-4 sm:px-6 lg:px-8 bg-[#FAF7F2] border-t border-[#1A1715]/10">
        <div className="max-w-7xl lg:max-w-[1400px] mx-auto">
          <div className="bg-[#EFEAE0]/70 border border-[#9A7B56]/30 rounded-3xl p-6 sm:p-8 flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#9A7B56]/15 border border-[#9A7B56]/30 flex items-center justify-center text-[#9A7B56] shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold tracking-wider uppercase text-[#1A1715]">
                Laboratory Research Use Only (RUO) Notice
              </h4>
              <p className="text-xs sm:text-[13px] text-[#5C544D] leading-relaxed">
                All materials referenced on this page are intended strictly for laboratory and in-vitro research by qualified professionals. They are not drugs, dietary supplements, or cosmetics, and are never intended for human or animal consumption. This calculator performs concentration math only and provides no dosing or protocol advice.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

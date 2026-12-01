import Link from "next/link";
// Payload and the auth module are NOT imported statically — both throw at module scope when
// their secret is unset, which crashed this route. Loaded with `await import()` below.
import { IS_DESIGN_PREVIEW, noteDesignPreview } from "@/lib/preview/designPreview";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BadgePercent,
  BarChart3,
  CheckCircle2,
  Clock,
  DollarSign,
  FileText,
  Link2,
  LineChart,
  LogIn,
  ShieldCheck,
  TrendingUp,
  XCircle,
  FlaskConical,
  Sparkles,
} from "lucide-react";
import type { AffiliateSettings } from "@/lib/types/affiliate";
import ApplyForm from "@/components/affiliates/ApplyForm";
import AffiliateBenefitsSection from "@/components/affiliates/AffiliateBenefitsSection";
import AboutPageAnimator from "@/components/about/AboutPageAnimator";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import { siteUrl } from "@/lib/siteUrl";

const PAGE_URL = `${siteUrl}/affiliates`;
const TITLE = "Peptide Affiliate Program | 10% Commission | Heramino";
const DESCRIPTION =
  "Earn 10% commission promoting research-grade peptides. 30-day cookie, dual link and code tracking, $50 minimum payout, paid monthly. Apply free in minutes.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Peptide Affiliate Program | 10% Commission",
    description:
      "Earn 10% commission with a 30-day cookie, dual link and code attribution, a $50 minimum payout and monthly payments. Research use only positioning throughout.",
    url: PAGE_URL,
    siteName: "Heramino",
    type: "website",
    images: [{ url: `${siteUrl}/assets/heramino-green-lab-hero.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/heramino-green-lab-hero.png`],
  },
};

export const dynamic = "force-dynamic";

async function getAffiliateSettings(): Promise<AffiliateSettings> {
  const fallback: AffiliateSettings = {
    defaultCommissionRate: 10,
    defaultCommissionType: "percentage",
    defaultCookieDurationDays: 30,
    defaultPendingPeriodDays: 14,
    defaultMinimumPayoutThreshold: 50,
    defaultCommissionOn: "subtotal_after_coupon",
  };
  // Development with no PAYLOAD_SECRET: use the fallback settings this function already
  // defines. They are the page's own documented defaults, not invented values.
  if (IS_DESIGN_PREVIEW) {
    noteDesignPreview("app/affiliates/page.tsx");
    return fallback;
  }
  try {
    const { getPayload } = await import("payload");
    const { default: config } = await import("@payload-config");
    const payload = await getPayload({ config });
    const settings = await payload.findGlobal({ slug: "affiliate-settings" });
    return (settings as unknown as AffiliateSettings) ?? fallback;
  } catch (err) {
    console.error("Failed to load affiliate settings:", err);
    return fallback;
  }
}

const processSteps = [
  {
    number: "01",
    title: "Apply For Approval",
    description:
      "Submit the verified application form. There is no fee and no minimum follower requirement. We review each application against our Research Use Only content standards.",
  },
  {
    number: "02",
    title: "Receive Link & Code",
    description:
      "Upon approval, your partner portal issues an authenticated referral link and custom discount code. Both track independently and activate immediately.",
  },
  {
    number: "03",
    title: "Publish Compliant Content",
    description:
      "Share with your scientific readers, laboratory subscribers, or academic network. Official product photography and purity data sheets are provided.",
  },
  {
    number: "04",
    title: "Automated Monthly Payouts",
    description:
      "Commissions accrue in real time as orders settle. Once your balance clears the $50 threshold, payments disburse automatically each month.",
  },
];

const purposeFeatures = [
  {
    icon: TrendingUp,
    title: "Commission On Every Qualified Sale",
    description: "Earn predictable revenue on every verified peptide order, backed by solid-phase synthesis quality.",
  },
  {
    icon: BadgePercent,
    title: "Audience Discount Incentive",
    description: "Referred laboratory customers receive checkout savings, making your referral naturally compelling.",
  },
  {
    icon: LineChart,
    title: "Real-Time Analytical Tracking",
    description: "Observe real-time impressions, conversions, and settled commissions directly within your dashboard.",
  },
  {
    icon: DollarSign,
    title: "Reliable Monthly Disbursements",
    description: "Cleared balances are paid on an orderly monthly schedule with full reporting transparency.",
  },
];

const prohibitedPractices = [
  "No medical, therapeutic, diagnostic, or human-use claims regarding any research peptide",
  "No athletic performance enhancement, cosmetic, or weight-loss outcome framing",
  "No PPC bidding on “Heramino” or trademarked brand terms in paid search",
  "No unauthorized alteration of the Heramino seal, logos, or Certificate of Analysis files",
  "No therapeutic promises, health claims, or consumer ingestion recommendations",
  "No deceptive income representations or multi-tier recruitment tactics",
];

const contentStandards = [
  "Maintain an analytical, scientific tone strictly aligned with Research Use Only (RUO) standards",
  "Prominently disclose the affiliate relationship in accordance with FTC endorsement rules",
  "Direct traffic exclusively to active catalog items and lot-verified compound URLs",
  "Consistently reiterate that compounds are intended solely for in-vitro laboratory investigation",
  "Utilize only verified marketing materials and analytical documentation provided in your portal",
];

function buildJsonLd(
  settings: AffiliateSettings,
  commissionLabel: string,
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-US",
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Affiliate Program", item: PAGE_URL },
        ],
      },
      {
        "@type": "HowTo",
        "@id": `${PAGE_URL}#howto`,
        name: "How to join the Heramino affiliate program",
        description:
          "The four steps to join the Heramino research peptide affiliate program, from application through to monthly commission payout.",
        step: processSteps.map((step, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: step.title,
          text: step.description,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "What commission rate does the Heramino affiliate program pay?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `${commissionLabel} of order value on every qualifying sale, with no cap and no tiering. We track referrals through both your referral link, which carries a ${settings.defaultCookieDurationDays}-day cookie, and your personal discount code, which has no expiry.`,
            },
          },
          ...faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        ],
      },
    ],
  };
}

export default async function AffiliatesPage() {
  // Signed-in state is unavailable in preview mode — there is no session store to read — so
  // the page renders its signed-out view. Production behaviour is unchanged.
  let user: Awaited<ReturnType<typeof import("@/lib/auth/getPayloadUser").getPayloadUser>> | null = null;
  if (!IS_DESIGN_PREVIEW) {
    const { getPayloadUser } = await import("@/lib/auth/getPayloadUser");
    user = await getPayloadUser();
  }
  const settings = await getAffiliateSettings();
  let affiliate = null;
  if (user && !IS_DESIGN_PREVIEW) {
    // Dynamic: this module imports @payload-config at its top level.
    const { getAffiliateForUser } = await import("@/lib/affiliate/getAffiliateForUser");
    affiliate = await getAffiliateForUser(user.id);
  }

  const isPercentage = settings.defaultCommissionType === "percentage";
  const commissionLabel = isPercentage
    ? `${settings.defaultCommissionRate}%`
    : `$${settings.defaultCommissionRate}`;

  const exampleOrder = 200;
  const exampleCommission = isPercentage
    ? (exampleOrder * settings.defaultCommissionRate) / 100
    : settings.defaultCommissionRate;

  const avgOrder = 150;
  const perReferralCommission = isPercentage
    ? (avgOrder * settings.defaultCommissionRate) / 100
    : settings.defaultCommissionRate;

  const faqs = [
    {
      question: "How does the Heramino partner program work?",
      answer: `You apply, undergo content review, and receive your verified tracking link and custom coupon code. When researchers order within your ${settings.defaultCookieDurationDays}-day cookie window, you earn ${commissionLabel} commission.`,
    },
    {
      question: "How are commission disbursements processed?",
      answer: `Approved earnings are disbursed on a monthly cadence once your cleared balance reaches $${settings.defaultMinimumPayoutThreshold}, paid directly through your preferred payment option in the dashboard.`,
    },
    {
      question: "How long is the conversion holding window?",
      answer: `Referrals remain pending for ${settings.defaultPendingPeriodDays} days after delivery to accommodate returns or order adjustments, after which they are verified and included in the next monthly distribution.`,
    },
    {
      question: "Are scientific educators and boutique blogs eligible?",
      answer:
        "Yes. We welcome academic publishers, biochemistry newsletter writers, scientific podcasters, and analytical research portals. We review for scientific integrity and RUO compliance rather than raw follower count.",
    },
    {
      question: "How does dual attribution link and coupon tracking function?",
      answer:
        "Our attribution system monitors clicks via cookie and tracks custom coupon codes independently, ensuring you receive full credit whether a customer clicks your link or enters your code at checkout.",
    },
    {
      question: "What is the cookie attribution duration?",
      answer: `Your referral tracking link features a ${settings.defaultCookieDurationDays}-day persistent cookie window, ensuring that returning laboratory buyers within that month-long timeframe credit your account.`,
    },
    {
      question: "Can affiliates offer exclusive audience discount codes?",
      answer:
        "Yes. Every accepted partner is issued a personalized promotional discount code that gives referred researchers a discount while securing your attribution.",
    },
    {
      question: "How is attribution resolved when multiple channels interact?",
      answer:
        "Attribution defaults to the direct coupon code entered at purchase. If no code is entered, the active referral link cookie within the 30-day window receives the commission.",
    },
  ];

  return (
    <main
      style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif", backgroundColor: "#FAF7F2" }}
      className="min-h-screen text-[#1A1715]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(settings, commissionLabel, faqs)) }}
      />

      <AboutPageAnimator>
        {/* ========================================================= */}
        {/* 1. SPLIT ESPRESSO EDITORIAL HERO + COMMISSION CARD         */}
        {/* ========================================================= */}
        <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#0E0A08] text-[#F5F1EB] border-b border-[#D2B48C]/15 overflow-hidden">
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
                  { label: "Affiliate Program" },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Hero Copy */}
              <div className="lg:col-span-7">
                <div className="about-fade inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C1410] border border-[#D2B48C]/25 text-[#D2B48C] text-[10.5px] font-semibold uppercase tracking-[0.18em] mb-5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Heramino Research Partner Network</span>
                </div>

                <h1
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  className="about-fade text-4xl sm:text-5xl lg:text-[62px] text-[#F5F1EB] font-normal tracking-[-0.02em] leading-[1.04] mb-5"
                >
                  Peptide Research <span className="italic text-[#D2B48C]">Affiliate Program</span>
                </h1>

                <p className="about-fade text-[#CFC8C0] text-sm sm:text-base leading-[1.65] mb-8 max-w-xl">
                  Partner with a verified United States peptide synthesis supplier. Earn{" "}
                  <strong className="text-[#F5F1EB] font-semibold">{commissionLabel} commission</strong> on every
                  qualifying referral of{" "}
                  <Link href="/shop" className="text-[#D2B48C] underline underline-offset-4 hover:text-white">
                    ≥99% HPLC verified research peptides
                  </Link>
                  . Dual attribution tracks both your {settings.defaultCookieDurationDays}-day link and indefinite discount code.
                </p>

                <div className="about-fade flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <Link
                    href="#apply"
                    style={{ backgroundColor: "#F5F1EB", color: "#1A1715" }}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white transition-colors group"
                  >
                    <span>Apply to the Program</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <Link
                    href="/shop"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#16110E] hover:bg-[#1E1713] text-[#F5F1EB] border border-[#D2B48C]/25 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                  >
                    <FlaskConical className="w-4 h-4 text-[#D2B48C]" />
                    <span>Explore Research Catalog</span>
                  </Link>
                </div>
              </div>

              {/* Right Partner Metrics Dossier Card */}
              <div className="lg:col-span-5 rounded-[24px] bg-[#16110E] border border-[#D2B48C]/20 p-6 sm:p-8 shadow-2xl space-y-6">
                <div className="relative h-40 w-full rounded-2xl overflow-hidden border border-white/10">
                  <img
                    src="/assets/heramino-green-lab-hero.png"
                    alt="Heramino peptide research affiliate program"
                    className="w-full h-full object-cover object-center brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#16110E] via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#0E0A08]/80 border border-[#D2B48C]/30 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D2B48C]">
                    Zero Join Fee · RUO Compliant
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div className="rounded-xl bg-[#0E0A08] border border-white/10 p-4">
                    <span
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      className="block text-3xl text-[#D2B48C] leading-none"
                    >
                      {commissionLabel}
                    </span>
                    <span className="mt-1.5 block text-[10px] uppercase tracking-[0.14em] text-[#CFC8C0]">
                      Flat Commission
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#0E0A08] border border-white/10 p-4">
                    <span
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      className="block text-3xl text-[#F5F1EB] leading-none"
                    >
                      {settings.defaultCookieDurationDays} Days
                    </span>
                    <span className="mt-1.5 block text-[10px] uppercase tracking-[0.14em] text-[#CFC8C0]">
                      Cookie Window
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#0E0A08] border border-white/10 p-4">
                    <span
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      className="block text-3xl text-[#F5F1EB] leading-none"
                    >
                      ${settings.defaultMinimumPayoutThreshold}
                    </span>
                    <span className="mt-1.5 block text-[10px] uppercase tracking-[0.14em] text-[#CFC8C0]">
                      Min Payout
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#0E0A08] border border-white/10 p-4">
                    <span
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      className="block text-3xl text-[#D2B48C] leading-none"
                    >
                      Dual
                    </span>
                    <span className="mt-1.5 block text-[10px] uppercase tracking-[0.14em] text-[#CFC8C0]">
                      Link + Code Track
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. PROGRAM TERMS AT A GLANCE (Warm Cream Ledger Table)    */}
        {/* ========================================================= */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#FAF7F2]">
          <div className="about-fade max-w-7xl mx-auto">
            <div className="max-w-2xl mb-10">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56] mb-2">
                Operational Overview
              </div>
              <h2
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="text-3xl md:text-[42px] font-normal text-[#1A1715] tracking-tight mb-3 leading-[1.1]"
              >
                Program Terms at a Glance
              </h2>
              <p className="text-[#5C544D] text-sm md:text-base leading-relaxed">
                Clear and transparent guidelines for academic publishers, scientific creators, and laboratory affiliates.
              </p>
            </div>

            <div className="overflow-x-auto rounded-[22px] border border-[#1A1715]/10 bg-white shadow-[0_8px_30px_rgba(26,23,21,0.04)]">
              <table className="w-full text-left text-sm">
                <tbody>
                  {[
                    ["Commission rate", `${commissionLabel} of order subtotal on every qualifying referral`],
                    ["Earnings cap", "None — unlimited scaling on high-volume laboratory orders"],
                    ["Cookie duration", `${settings.defaultCookieDurationDays} calendar days from initial referral click`],
                    ["Attribution model", "Independent referral link and coupon code tracking"],
                    ["Code expiration", "None — your custom discount code remains active indefinitely"],
                    ["Audience discount", "Referred buyers receive checkout savings automatically"],
                    ["Minimum payout threshold", `$${settings.defaultMinimumPayoutThreshold} minimum balance for release`],
                    ["Payout schedule", "Monthly automatic disbursements"],
                    ["Cost to join", "100% Free — no membership or software charges"],
                    ["Audience size requirement", "None — applications are evaluated on content compliance and fit"],
                    ["Review process", "Manual review by scientific partnership team against RUO criteria"],
                    ["Approved channels", "Research blogs, newsletters, academic portals, podcasts, laboratory communities"],
                    ["Prohibited promotion", "Human consumption claims, medical/diagnostic advice, branded PPC bidding"],
                  ].map(([term, detail], i) => (
                    <tr key={term} className={i % 2 === 1 ? "bg-[#FAF7F2]/80" : undefined}>
                      <th
                        scope="row"
                        className="px-6 py-3.5 font-semibold text-[#1A1715] align-top whitespace-nowrap border-b border-[#1A1715]/8 text-xs sm:text-sm"
                      >
                        {term}
                      </th>
                      <td className="px-6 py-3.5 text-[#5C544D] align-top border-b border-[#1A1715]/8 text-xs sm:text-sm">
                        {detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. WHO THIS PROGRAM IS BUILT FOR (Dark Espresso Band)     */}
        {/* ========================================================= */}
        <section className="relative bg-[#0E0A08] text-[#F5F1EB] py-20 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden border-y border-[#D2B48C]/15">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1C1410] border border-[#D2B48C]/25 text-[#D2B48C] text-[10.5px] font-semibold uppercase tracking-[0.16em] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Audience Alignment</span>
              </div>
              <h2
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="about-fade text-3xl sm:text-4xl lg:text-[48px] text-[#F5F1EB] font-normal tracking-tight mb-5 leading-[1.08]"
              >
                Engineered for Scientific Publishers &amp; <span className="italic text-[#D2B48C]">Research Creators</span>
              </h2>
              <p className="about-fade text-[#CFC8C0] text-sm sm:text-base leading-relaxed mb-4 max-w-xl">
                This program is built specifically for creators and institutions who communicate with audiences engaged in in-vitro biochemistry, solid-phase synthesis, and cellular receptor models.
              </p>
              <p className="about-fade text-[#CFC8C0] text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
                We provide a comprehensive framework ensuring all promotional content adheres to Research Use Only (RUO) boundaries: documented compliance rules, approved COA documentation, and reliable attribution.
              </p>

              <div className="about-fade">
                <Link
                  href="#apply"
                  style={{ backgroundColor: "#F5F1EB", color: "#1A1715" }}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white transition-colors"
                >
                  <span>Submit Partner Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="about-stagger grid grid-cols-1 sm:grid-cols-2 gap-4 order-1 lg:order-2">
              {purposeFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="about-stagger-item border border-[#D2B48C]/15 bg-[#16110E] rounded-[20px] p-6 hover:border-[#D2B48C]/40 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#3E5850] text-[#F5F1EB] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      className="font-normal text-xl text-[#F5F1EB] mb-1.5"
                    >
                      {feature.title}
                    </h3>
                    <p className="text-[#CFC8C0]/80 text-xs leading-relaxed">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. BENEFITS SECTION                                       */}
        {/* ========================================================= */}
        <AffiliateBenefitsSection
          cookieDurationDays={settings.defaultCookieDurationDays}
          minimumPayoutThreshold={settings.defaultMinimumPayoutThreshold}
        />

        {/* ========================================================= */}
        {/* 5. HOW IT WORKS (Four Sequential Laboratory Steps)        */}
        {/* ========================================================= */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#FAF7F2]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56] mb-2">
                Simple Onboarding
              </div>
              <h2
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="about-fade text-3xl md:text-[44px] font-normal text-[#1A1715] tracking-tight mb-3"
              >
                How to Join in Four Steps
              </h2>
              <p className="about-fade text-[#5C544D] text-sm md:text-base leading-relaxed">
                No complex integration required. Every application is reviewed against our laboratory content standards to protect partner compliance.
              </p>
            </div>

            <div className="about-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step) => (
                <div
                  key={step.number}
                  className="about-stagger-item bg-white border border-[#1A1715]/10 rounded-[22px] p-6 shadow-2xs hover:border-[#9A7B56]/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <span
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    className="text-4xl font-normal text-[#9A7B56] block mb-3 leading-none"
                  >
                    {step.number}
                  </span>
                  <h3 className="font-semibold text-[#1A1715] text-base mb-2">{step.title}</h3>
                  <p className="text-[#5C544D] text-xs sm:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 6. COMMISSION SIMULATION & STRUCTURE CARD                 */}
        {/* ========================================================= */}
        <section className="bg-[#F2ECE4] py-20 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 border-y border-[#1A1715]/10">
          <div className="max-w-7xl mx-auto">
            <div className="about-fade bg-[#0E0A08] rounded-[28px] sm:rounded-[36px] p-8 sm:p-12 md:p-16 text-[#F5F1EB] shadow-[0_24px_60px_rgba(14,10,8,0.22)] relative overflow-hidden border border-[#D2B48C]/20">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-8 h-px bg-[#D2B48C]" />
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#D2B48C] font-semibold">
                      Earning Potential
                    </span>
                  </div>
                  <h2
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#F5F1EB] mb-5 leading-tight"
                  >
                    Transparent Earning Structure
                  </h2>
                  <p className="text-[#CFC8C0] text-sm sm:text-base mb-8 leading-relaxed max-w-lg">
                    Partners earn {commissionLabel} commission on qualifying order values with zero caps and no arbitrary tiers. Below is an illustration to help model your projections.
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#16110E] border border-[#D2B48C]/15 rounded-2xl p-5">
                      <span
                        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                        className="block text-3xl text-[#F5F1EB] mb-1"
                      >
                        {settings.defaultCookieDurationDays}-Day
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#D2B48C] mb-1 block">
                        Cookie Window
                      </span>
                      <p className="text-[11px] text-[#8C837A] leading-relaxed">
                        Purchases made within 30 days of the referral click credit to your account.
                      </p>
                    </div>

                    <div className="bg-[#16110E] border border-[#D2B48C]/15 rounded-2xl p-5">
                      <span
                        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                        className="block text-3xl text-[#F5F1EB] mb-1"
                      >
                        Dual
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#D2B48C] mb-1 block">
                        Attribution
                      </span>
                      <p className="text-[11px] text-[#8C837A] leading-relaxed">
                        Referral link + custom discount code operate independently for 100% capture.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Calculator Card */}
                <div className="bg-[#16110E] border border-[#D2B48C]/20 rounded-[24px] p-6 sm:p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#8C837A]">
                      Sample Calculation
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#3E5850] text-[#F5F1EB]">
                      Live Rate
                    </span>
                  </div>

                  <div className="space-y-4 pb-6 border-b border-white/10">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs uppercase tracking-wider text-[#8C837A]">Order Value</span>
                      <span className="font-mono text-xl sm:text-2xl text-[#F5F1EB] font-bold">
                        ${exampleOrder.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between items-baseline">
                      <span className="text-xs uppercase tracking-wider text-[#D2B48C] font-semibold">
                        Your Commission ({commissionLabel})
                      </span>
                      <span
                        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                        className="text-4xl sm:text-5xl text-[#D2B48C]"
                      >
                        ${exampleCommission.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="pt-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#8C837A] block mb-3">
                      Estimated Monthly Volume (@ ${avgOrder} average order)
                    </span>
                    <div className="space-y-2.5">
                      {[10, 25, 50].map((referrals) => (
                        <div
                          key={referrals}
                          className="flex justify-between items-center px-4 py-2.5 rounded-xl bg-[#0E0A08] border border-white/10"
                        >
                          <span className="text-xs font-medium text-[#CFC8C0]">{referrals} referrals / mo</span>
                          <span className="font-mono text-sm sm:text-base font-bold text-[#D2B48C]">
                            ${(perReferralCommission * referrals).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[10px] text-[#8C837A] mt-3 leading-relaxed">
                      Projections are illustrative and do not guarantee specific income. Actual returns depend on your audience size, engagement, and order volumes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 7. CONTENT STANDARDS & COMPLIANCE (Dual Panels)           */}
        {/* ========================================================= */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#FAF7F2]">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-12">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56] mb-2">
                Compliance Protocol
              </div>
              <h2
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="about-fade text-3xl md:text-[42px] font-normal text-[#1A1715] tracking-tight mb-3"
              >
                Content Standards &amp; RUO Governance
              </h2>
              <p className="about-fade text-[#5C544D] text-sm md:text-base leading-relaxed">
                All compounds synthesized by Heramino are sold exclusively for laboratory in-vitro and biochemical investigation. Affiliate content must strictly adhere to these compliance parameters.
              </p>
            </div>

            <div className="about-stagger grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Prohibited Panel */}
              <div className="about-stagger-item bg-white rounded-[24px] p-7 sm:p-9 border border-[#1A1715]/10">
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-rose-50 flex items-center justify-center shrink-0 border border-rose-200">
                    <AlertTriangle className="w-5 h-5 text-rose-700" />
                  </div>
                  <div>
                    <h3
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      className="text-2xl font-normal text-[#1A1715]"
                    >
                      Prohibited Practices
                    </h3>
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider text-rose-700">Strictly Enforced</span>
                  </div>
                </div>
                <ul className="space-y-3.5">
                  {prohibitedPractices.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#5C544D] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Required Standards Panel */}
              <div className="about-stagger-item bg-[#3E5850] text-[#F5F1EB] rounded-[24px] p-7 sm:p-9">
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0 border border-white/20">
                    <ShieldCheck className="w-5 h-5 text-[#F5F1EB]" />
                  </div>
                  <div>
                    <h3
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      className="text-2xl font-normal text-[#F5F1EB]"
                    >
                      Content Standards
                    </h3>
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#D2B48C]">Required Practices</span>
                  </div>
                </div>
                <ul className="space-y-3.5">
                  {contentStandards.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D2B48C] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#DCE3DF] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 8. AFFILIATE TOOLKIT (4 Laboratory Resource Cards)        */}
        {/* ========================================================= */}
        <section className="bg-[#F2ECE4] py-20 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 border-t border-[#1A1715]/10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56] mb-2">
                Partner Assets
              </div>
              <h2
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="about-fade text-3xl md:text-[42px] font-normal text-[#1A1715] tracking-tight mb-3"
              >
                Your Complete Partner Toolkit
              </h2>
              <p className="about-fade text-[#5C544D] text-sm md:text-base leading-relaxed">
                Everything required to present verified peptide synthesis with complete analytical authority.
              </p>
            </div>

            <div className="about-stagger grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: BarChart3,
                  title: "Live Analytical Reporting",
                  desc: "Monitor visitor sessions, verified conversions, and monthly statements as they register.",
                },
                {
                  icon: Link2,
                  title: "Deep Link Generator",
                  desc: "Construct custom tracking URLs directly to specific peptide vials, lots, and category indices.",
                },
                {
                  icon: BadgePercent,
                  title: "Personalized Discount Code",
                  desc: "Issue direct checkout savings to your readers that credit commissions even without click tracking.",
                },
                {
                  icon: FileText,
                  title: "Verified Documentation & Creatives",
                  desc: "Access approved lot photographs, high-resolution vial assets, and verified HPLC/MS diagrams.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="about-stagger-item bg-white rounded-[22px] p-7 sm:p-8 border border-[#1A1715]/10 shadow-2xs hover:border-[#9A7B56]/50 hover:-translate-y-0.5 transition-all"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#F4F1EC] border border-[#1A1715]/8 flex items-center justify-center mb-5 text-[#3E5850]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      className="text-2xl font-normal text-[#1A1715] mb-1.5"
                    >
                      {card.title}
                    </h3>
                    <p className="text-[#5C544D] text-xs sm:text-sm leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 9. APPLICATION SECTION (#apply)                           */}
        {/* ========================================================= */}
        <section id="apply" className="bg-[#FAF7F2] py-20 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 scroll-mt-28 border-t border-[#1A1715]/10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7B56] mb-2">
                Join the Network
              </div>
              <h2
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                className="about-fade text-3xl sm:text-4xl lg:text-[42px] text-[#1A1715] font-normal tracking-tight mb-4"
              >
                Apply to the Partner Program
              </h2>
              <p className="about-fade text-[#5C544D] text-sm md:text-base leading-relaxed mb-8">
                Applications take approximately 2–3 minutes. If your readership values analytical purity (≥99% HPLC) and you can represent compounds within rigorous RUO standards, we invite you to apply.
              </p>

              <div className="about-stagger grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="about-stagger-item bg-white border border-[#1A1715]/10 rounded-2xl p-4 text-center">
                  <BadgePercent className="w-5 h-5 text-[#3E5850] mx-auto mb-1.5" />
                  <div
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    className="text-3xl font-normal text-[#1A1715]"
                  >
                    {commissionLabel}
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8C837A] mt-0.5">Commission</p>
                </div>
                <div className="about-stagger-item bg-white border border-[#1A1715]/10 rounded-2xl p-4 text-center">
                  <Clock className="w-5 h-5 text-[#3E5850] mx-auto mb-1.5" />
                  <div
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    className="text-3xl font-normal text-[#1A1715]"
                  >
                    {settings.defaultCookieDurationDays}d
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8C837A] mt-0.5">Cookie</p>
                </div>
                <div className="about-stagger-item bg-white border border-[#1A1715]/10 rounded-2xl p-4 text-center">
                  <DollarSign className="w-5 h-5 text-[#3E5850] mx-auto mb-1.5" />
                  <div
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    className="text-3xl font-normal text-[#1A1715]"
                  >
                    ${settings.defaultMinimumPayoutThreshold}
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8C837A] mt-0.5">Min Payout</p>
                </div>
              </div>
            </div>

            {/* Application Shell */}
            <div className="about-fade bg-white border border-[#1A1715]/10 rounded-[24px] p-6 sm:p-8 md:p-10 shadow-[0_16px_40px_rgba(26,23,21,0.06)]">
              {!user && (
                <div className="text-center py-4">
                  <div className="w-14 h-14 rounded-full bg-[#F4F1EC] border border-[#1A1715]/10 flex items-center justify-center text-[#3E5850] mx-auto mb-4">
                    <LogIn className="w-6 h-6" />
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    className="text-3xl text-[#1A1715] font-normal mb-2"
                  >
                    Create Account to Apply
                  </h3>
                  <p className="text-[#5C544D] text-sm mb-6 max-w-sm mx-auto">
                    To link your application to an authenticated partner dashboard, please sign in or register a free research account.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link
                      href="/register?callbackUrl=/affiliates"
                      style={{ backgroundColor: "#1C1410", color: "#F5F1EB" }}
                      className="px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity shadow-xs"
                    >
                      Create Partner Account
                    </Link>
                    <Link
                      href="/login?callbackUrl=/affiliates"
                      className="px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-[#1A1715] bg-[#F4F1EC] hover:bg-[#EAE3D9] border border-[#1A1715]/10 transition-colors"
                    >
                      Sign In
                    </Link>
                  </div>
                </div>
              )}

              {user && affiliate && (
                <div className="text-center py-4">
                  <div className="w-14 h-14 rounded-full bg-[#F4F1EC] border border-[#1A1715]/10 flex items-center justify-center text-[#3E5850] mx-auto mb-4">
                    <LineChart className="w-6 h-6" />
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    className="text-3xl text-[#1A1715] font-normal mb-2"
                  >
                    {affiliate.status === "approved" ? "Active Partner Account" : "Application Under Review"}
                  </h3>
                  <p className="text-[#5C544D] text-sm mb-6 max-w-sm mx-auto">
                    {affiliate.status === "approved" &&
                      "Access your live partner dashboard to generate tracking links and inspect analytical conversions."}
                    {affiliate.status === "pending" &&
                      "Your partner application is currently undergoing manual review by our compliance team."}
                    {affiliate.status === "suspended" &&
                      "Your partner account is currently suspended. Please contact institutional support."}
                    {affiliate.status === "rejected" &&
                      "Your partner application was not approved for content compliance at this time."}
                  </p>
                  {affiliate.status === "approved" && (
                    <Link
                      href="/affiliates/dashboard"
                      style={{ backgroundColor: "#3E5850", color: "#F5F1EB" }}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity shadow-xs"
                    >
                      <span>Open Partner Dashboard</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              )}

              {user && !affiliate && (
                <>
                  <div className="mb-6 pb-4 border-b border-[#1A1715]/10">
                    <h3
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      className="text-3xl text-[#1A1715] font-normal"
                    >
                      Partner Application
                    </h3>
                    <p className="text-xs text-[#5C544D] mt-1">
                      Applying as <strong className="text-[#1A1715]">{user.email}</strong>
                    </p>
                  </div>
                  <ApplyForm />
                </>
              )}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 10. FAQ SECTION                                           */}
        {/* ========================================================= */}
        <FAQSection
          badgeText="Affiliate Program FAQ"
          title={
            <>
              Frequently Asked <span className="text-[#9A7B56] italic font-normal">Questions</span>
            </>
          }
          subtitle="Key details regarding commission attribution, monthly disbursements, and content compliance."
          faqs={faqs}
        />

        {/* ========================================================= */}
        {/* 11. COMPLIANCE & LEGAL NOTICE                             */}
        {/* ========================================================= */}
        <section className="bg-[#F2ECE4] text-[#5C544D] py-12 px-4 sm:px-6 md:px-12 border-t border-[#1A1715]/10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="about-fade text-xs leading-relaxed">
              <strong className="text-[#1A1715] font-semibold">Research Use Only (RUO):</strong> All peptide formulations
              synthesized and distributed by Heramino are intended solely for in-vitro laboratory research, cellular
              assays, and analytical calibration. They are not pharmaceuticals, medical treatments, dietary supplements,
              or food additives, and are not intended for human or animal administration under any circumstances.
              Partners must fully abide by FTC disclosure guidelines and maintain accurate scientific attribution.
            </p>
          </div>
        </section>
      </AboutPageAnimator>

      <Footer />
    </main>
  );
}

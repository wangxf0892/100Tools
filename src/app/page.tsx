import type { Metadata } from "next";
import { Sparkles, Zap, Check, Star, Lock } from "lucide-react";
import ToolsSection from "@/components/ToolsSection";
import NewsletterCTA from "@/components/NewsletterCTA";

export const metadata: Metadata = {
  metadataBase: new URL("https://100tools.wangdadi.xyz"),
  title: {
    default: "100Tools — Instant AI Micro-tools for Creators, Gamers & Builders",
    template: "%s · 100Tools",
  },
  description:
    "Instant AI micro-tools for creators, gamers, and builders. One credit pack unlocks everything. New users get 5 free credits.",
  openGraph: {
    title: "100Tools",
    description: "Instant AI Micro-tools for Creators, Gamers & Builders",
    type: "website",
    url: "https://100tools.wangdadi.xyz",
    siteName: "100Tools",
  },
};

export default function Home() {
  return (
    <>
      {/* ===== Hero Section ===== */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 pb-12 sm:pb-20">
        {/* 背景光效 */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-3xl" />
          <div className="absolute top-20 right-10 w-[300px] h-[300px] bg-purple-500/10 dark:bg-purple-500/15 rounded-full blur-3xl" />
        </div>

        <div className="text-center max-w-4xl mx-auto">
          {/* Announcement pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-900 text-indigo-700 dark:text-indigo-400 text-xs font-medium mb-6">
            <Sparkles size={12} />
            Built for Creators, Gamers & Builders
          </div>

          {/* H1 */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white mb-5 leading-[1.05]">
            Instant{" "}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              AI Micro-tools
            </span>
            <br />
            for Creators, Gamers &amp; Builders
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto mb-8">
            Lightweight, focused, and instantly usable.{" "}
            <span className="inline-flex items-center gap-1.5 font-medium text-indigo-600 dark:text-indigo-400 mx-1">
              <Zap size={14} />
              Try free with 5 starter credits
            </span>
            — no credit card required.
          </p>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <a
              href="#pricing"
              className="px-7 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 font-medium transition-colors shadow-sm"
            >
              Get Starter Pack — $4.99
            </a>
            <a
              href="#tools"
              className="px-7 py-3.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium transition-colors"
            >
              Browse All Tools
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Check size={13} className="text-emerald-500" /> 5 free credits for new users
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check size={13} className="text-emerald-500" /> Credits never expire
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock size={13} className="text-indigo-500" /> Secure checkout by Creem
            </span>
          </div>
        </div>
      </section>

      {/* ===== Tools Grid ===== */}
      <ToolsSection />

      {/* ===== Pricing Section（供 Creem / Stripe 审核）===== */}
      <section id="pricing" className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-gradient-to-b from-white to-zinc-50 dark:from-zinc-950 dark:to-zinc-900/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">
              <Star size={12} />
              Simple &amp; Transparent Pricing
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
              One Credit Pack, Unlock Everything
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
              Pay once. Use forever. No subscriptions, no hidden fees.
            </p>
          </div>

          {/* 价格卡片 */}
          <div className="max-w-md mx-auto">
            <div className="relative rounded-3xl border-2 border-indigo-500 bg-white dark:bg-zinc-900 p-8 sm:p-10 shadow-xl shadow-indigo-500/5">
              {/* Most Popular 标签 */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="px-3 py-1 rounded-full bg-indigo-500 text-white text-xs font-semibold tracking-wide shadow-sm">
                  MOST POPULAR
                </span>
              </div>

              <div className="text-center mb-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Starter Credit Pack
                </div>
                <div className="flex items-baseline justify-center gap-1.5">
                  <span className="text-5xl sm:text-6xl font-bold text-zinc-900 dark:text-white">
                    $4.99
                  </span>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400">
                    / one-time
                  </span>
                </div>
                <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900/50 text-amber-700 dark:text-amber-400 text-xs font-medium">
                  <Zap size={12} /> 100 Usage Credits
                </div>
              </div>

              {/* 套餐说明（供审核关键文案） */}
              <p className="text-sm text-zinc-600 dark:text-zinc-400 text-center mb-6 leading-relaxed">
                Get <b className="text-zinc-900 dark:text-white">100 usage credits</b> for all AI
                tools on the 100Tools platform.{" "}
                <b className="text-zinc-900 dark:text-white">No recurring subscription.</b> Credits
                never expire.
              </p>

              {/* Features 列表 */}
              <ul className="space-y-3 mb-7">
                {[
                  "100 credits — good for 100+ tool uses",
                  "Works across all current & future 100Tools",
                  "Credits never expire, use at your own pace",
                  "Instant delivery to your account",
                  "Secure checkout powered by Creem",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                    <Check
                      size={16}
                      className="flex-shrink-0 text-emerald-500 mt-0.5"
                    />
                    {f}
                  </li>
                ))}
              </ul>

              {/* 充值按钮 —— Coming Soon 状态 */}
              <button
                disabled
                className="w-full py-3.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 font-medium text-sm cursor-not-allowed"
              >
                🔒 Coming Soon — Login to Buy
              </button>

              {/* 底部小字 */}
              <p className="mt-4 text-center text-xs text-zinc-400 dark:text-zinc-500">
                Questions?{" "}
                <a
                  href="/contact"
                  className="underline hover:text-zinc-600 dark:hover:text-zinc-300"
                >
                  Contact support
                </a>
                . See our{" "}
                <a
                  href="/terms"
                  className="underline hover:text-zinc-600 dark:hover:text-zinc-300"
                >
                  Terms
                </a>{" "}
                &amp;{" "}
                <a
                  href="/privacy"
                  className="underline hover:text-zinc-600 dark:hover:text-zinc-300"
                >
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Newsletter CTA ===== */}
      <div id="newsletter">
        <NewsletterCTA />
      </div>
    </>
  );
}

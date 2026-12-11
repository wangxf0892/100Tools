import { Sparkles, Zap } from "lucide-react";
import ToolsSection from "@/components/ToolsSection";
import NewsletterCTA from "@/components/NewsletterCTA";

export default function Home() {
  return (
    <>
      {/* ===== Hero Section ===== */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 pb-12 sm:pb-16">
        <div className="text-center max-w-4xl mx-auto">
          {/* Announcement pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-900 text-indigo-700 dark:text-indigo-400 text-xs font-medium mb-6">
            <Sparkles size={12} />
            Built for Creators & Gamers — 100+ tools coming soon
          </div>

          {/* H1 */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white mb-5 leading-[1.05]">
            Instant{" "}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              AI Micro-tools
            </span>
            <br />
            for Creators & Gamers
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto mb-8">
            每个工具都轻量、专注、开箱即用。
            <span className="inline-flex items-center gap-1.5 font-medium text-indigo-600 dark:text-indigo-400 mx-1">
              <Zap size={14} />
              Try free with 5 starter credits
            </span>
            — no credit card required.
          </p>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#tools"
              className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 font-medium transition-colors"
            >
              Browse All Tools
            </a>
            <a
              href="#newsletter"
              className="px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium transition-colors"
            >
              Get Early Access
            </a>
          </div>
        </div>
      </section>

      {/* ===== Tools Grid ===== */}
      <ToolsSection />

      {/* ===== Newsletter CTA ===== */}
      <div id="newsletter">
        <NewsletterCTA />
      </div>
    </>
  );
}

import Link from "next/link";
import { ArrowLeft, Sparkles, Zap, ChevronDown, HelpCircle, Lightbulb } from "lucide-react";
import type { Tool } from "@/config/tools";
import { toolsRegistry } from "@/config/tools";
import ToolCard from "./ToolCard";

/**
 * 工具页面通用容器
 * 任何具体工具只需把「核心交互表单」作为 children 传入即可
 *
 * 布局：
 *   ┌─────────────────────────────────┬───────────────────┐
 *   │ 主交互区（lg: 70%）              │ 侧栏（lg: 30%）    │
 *   │  ├ Header（标题/积分/描述）       │  Related Tools     │
 *   │  ├ children（具体工具组件）       │                   │
 *   │  ├ How to use steps              │                   │
 *   │  └ FAQ 手风琴                    │                   │
 *   └─────────────────────────────────┴───────────────────┘
 */
interface ToolLayoutProps {
  currentTool: Tool;
  children: React.ReactNode;
}

export default function ToolLayout({ currentTool, children }: ToolLayoutProps) {
  const seo = currentTool.seoContent;

  // 侧栏推荐：排除当前工具，取最多 5 个
  const relatedTools = toolsRegistry
    .filter((t) => t.slug !== currentTool.slug)
    .slice(0, 5);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Back link */}
      <Link
        href="/#tools"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft size={14} />
        All Tools
      </Link>

      {/* ======= 双栏主 Grid ======= */}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
        {/* ===== 左侧主交互区 ===== */}
        <div className="min-w-0">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {currentTool.badge && (
                <span
                  className={`text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    currentTool.badge === "Hot"
                      ? "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400"
                      : currentTool.badge === "New"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                        : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
                  }`}
                >
                  {currentTool.badge}
                </span>
              )}
              <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                {currentTool.category}
              </span>
              <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1">
                <Zap size={11} className="text-amber-500" />
                {currentTool.creditCost === 0
                  ? "Free"
                  : `${currentTool.creditCost} Credit${currentTool.creditCost > 1 ? "s" : ""} / use`}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3">
              {currentTool.name}
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {currentTool.longDescription ?? currentTool.description}
            </p>
          </div>

          {/* === 核心交互区（children）=== */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 mb-10">
            {children}
          </div>

          {/* === How to use === */}
          {seo?.howToUse && seo.howToUse.length > 0 && (
            <section className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb size={18} className="text-amber-500" />
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
                  How to use
                </h2>
              </div>
              <ol className="space-y-3">
                {seo.howToUse.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 text-xs font-semibold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed pt-0.5">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* === FAQ 手风琴（原生 details/summary，SEO 友好）=== */}
          {seo?.faqs && seo.faqs.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <HelpCircle size={18} className="text-indigo-500" />
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
                {seo.faqs.map((faq, i) => (
                  <details key={i} className="group" open={i === 0}>
                    <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer list-none text-sm font-medium text-zinc-900 dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors">
                      {faq.question}
                      <ChevronDown
                        size={16}
                        className="flex-shrink-0 text-zinc-400 group-open:rotate-180 transition-transform"
                      />
                    </summary>
                    <div className="px-5 pb-5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* ===== 右侧 Related Tools 侧栏 ===== */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles size={16} className="text-indigo-500" />
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
              Related Tools
            </h3>
          </div>
          <div className="space-y-4">
            {relatedTools.length === 0 ? (
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                More tools coming soon ✨
              </p>
            ) : (
              relatedTools.map((tool) => (
                <RelatedToolItem key={tool.slug} tool={tool} />
              ))
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

/** 侧栏迷你工具卡片 —— 比 ToolCard 更紧凑 */
function RelatedToolItem({ tool }: { tool: Tool }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group flex items-start gap-3 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-all"
    >
      <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 group-hover:bg-indigo-100 group-hover:text-indigo-600 dark:group-hover:bg-indigo-900/40 dark:group-hover:text-indigo-400 flex items-center justify-center transition-colors">
        <Sparkles size={16} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 mb-0.5">
          <h4 className="text-sm font-medium text-zinc-900 dark:text-white truncate">
            {tool.name}
          </h4>
          {tool.badge && (
            <span className="text-[9px] font-semibold uppercase px-1.5 py-px rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 flex-shrink-0">
              {tool.badge}
            </span>
          )}
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-snug">
          {tool.description}
        </p>
      </div>
    </Link>
  );
}

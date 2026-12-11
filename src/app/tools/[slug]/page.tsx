import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { toolsRegistry } from "@/config/tools";

interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

/** 为已知工具预渲染静态页面 */
export async function generateStaticParams() {
  return toolsRegistry.map((t) => ({ slug: t.slug }));
}

/**
 * 工具详情页占位 —— 后续每个工具会在各自的 client 组件里实现实际功能
 * 当前仅展示工具元信息 + "Coming Soon" 状态
 */
export default async function ToolDetailPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = toolsRegistry.find((t) => t.slug === slug);

  if (!tool) notFound();

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      {/* Back link */}
      <Link
        href="/#tools"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft size={14} />
        Back to all tools
      </Link>

      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          {tool.badge && (
            <span className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400">
              {tool.badge}
            </span>
          )}
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            {tool.category}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
          {tool.name}
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {tool.longDescription ?? tool.description}
        </p>
      </div>

      {/* Meta row */}
      <div className="flex items-center gap-6 py-5 border-y border-zinc-200 dark:border-zinc-800 mb-12">
        <div>
          <div className="text-xs text-zinc-500 dark:text-zinc-500 mb-1">Cost per use</div>
          <div className="font-semibold text-zinc-900 dark:text-white">
            {tool.creditCost === 0 ? "Free" : `${tool.creditCost} Credit${tool.creditCost > 1 ? "s" : ""}`}
          </div>
        </div>
        <div className="h-10 w-px bg-zinc-200 dark:bg-zinc-800" />
        <div>
          <div className="text-xs text-zinc-500 dark:text-zinc-500 mb-1">Tags</div>
          <div className="flex flex-wrap gap-1.5">
            {tool.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Coming Soon placeholder */}
      <div className="rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 p-12 text-center">
        <div className="inline-flex p-3 rounded-2xl bg-indigo-100 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 mb-4">
          <Sparkles size={28} />
        </div>
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">Coming Soon</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          该工具正在开发中，敬请期待 👀
        </p>
      </div>
    </div>
  );
}

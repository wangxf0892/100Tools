"use client";

import Link from "next/link";
import {
  Sparkles,
  Zap,
  Users,
  TrendingUp,
  Image,
  Gamepad2,
  Wrench,
  ArrowRight,
} from "lucide-react";
import type { ComponentType } from "react";
import type { Tool } from "@/config/tools";

/**
 * Lucide 图标名 → 组件映射
 * （tools.ts 里只存字符串，这里集中映射，避免动态 import）
 */
const iconMap: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  Users,
  TrendingUp,
  Image,
  Gamepad2,
  Sparkles,
  Wrench,
};

export default function ToolCard({ tool }: { tool: Tool }) {
  const Icon = iconMap[tool.icon] ?? Sparkles;

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group relative flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 overflow-hidden"
    >
      {/* 渐变高光背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-transparent dark:from-indigo-950/20 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      {/* 顶部区：Icon + Badge */}
      <div className="flex items-start justify-between mb-4 relative">
        <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 group-hover:bg-indigo-100 group-hover:text-indigo-600 dark:group-hover:bg-indigo-900/40 dark:group-hover:text-indigo-400 transition-colors">
          <Icon size={24} />
        </div>
        {tool.badge && (
          <span
            className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
              tool.badge === "Hot"
                ? "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400"
                : tool.badge === "New"
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                  : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
            }`}
          >
            {tool.badge}
          </span>
        )}
      </div>

      {/* 标题 + 描述 */}
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-1.5 relative">
        {tool.name}
      </h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4 relative flex-1">
        {tool.description}
      </p>

      {/* 底部：积分 + CTA */}
      <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800 relative">
        <div className="flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400">
          <Zap size={14} className="text-amber-500" />
          <span className="font-medium">
            {tool.creditCost === 0 ? "Free" : `${tool.creditCost} Credit${tool.creditCost > 1 ? "s" : ""}`}
          </span>
        </div>
        <div className="flex items-center gap-1 text-sm font-medium text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
          Try Now
          <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>
    </Link>
  );
}

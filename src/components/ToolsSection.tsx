"use client";

import { useState, useMemo } from "react";
import type { ToolCategory } from "@/config/tools";
import { toolsRegistry, categories } from "@/config/tools";
import ToolCard from "./ToolCard";

/**
 * 首页工具瀑布流区域
 * - 客户端组件：分类 Tabs 切换 + 响应式 Grid
 */
export default function ToolsSection() {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>("All");

  const filteredTools = useMemo(() => {
    if (activeCategory === "All") return toolsRegistry;
    return toolsRegistry.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const tabs: ToolCategory[] = ["All", ...categories];

  return (
    <section id="tools" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      {/* Section header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3">
          Explore AI Micro-Tools
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400">
          每个工具都轻量、专注、开箱即用。新用户送 5 credits，全部免费试。
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {tabs.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat
                ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid — 自适应列数 */}
      {filteredTools.length > 0 ? (
        <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-zinc-400 dark:text-zinc-500">
          该分类下暂无工具，敬请期待 ✨
        </div>
      )}
    </section>
  );
}

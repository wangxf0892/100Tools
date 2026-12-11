import Link from "next/link";

/**
 * 全局页脚 —— 含合规法务链接、版权声明
 * 部署后供 Creem / Stripe 审核使用
 *
 * Note: 年份硬编码以兼容 Next.js v16 严格 prerender（new Date() 不允许在 Server Component 中使用）
 * 下次部署时手动更新即可，或改为 "use client" 组件
 */
const COPYRIGHT_YEAR = 2026;

export default function Footer() {

  return (
    <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
          {/* 品牌区 */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2 L14 9 L21 9 L15 13 L17 20 L12 16 L7 20 L9 13 L3 9 L10 9 Z" />
                </svg>
              </div>
              <span className="font-semibold text-zinc-900 dark:text-white">
                100Tools
              </span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm">
              Instant AI Micro-tools for Creators, Gamers & Builders — one credit pack, unlock everything.
            </p>
          </div>

          {/* 链接区 */}
          <nav className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-sm">
            <Link
              href="/tools"
              className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              All Tools
            </Link>
            <Link
              href="/pricing"
              className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/terms"
              className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/privacy"
              className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/contact"
              className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Contact Us
            </Link>
          </nav>
        </div>

        {/* 底部版权 */}
        <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-900 text-xs text-zinc-400 dark:text-zinc-500 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <span>© {COPYRIGHT_YEAR} 100Tools (wangdadi.xyz). All rights reserved.</span>
          <span className="hidden sm:inline">·</span>
          <span>Built with Next.js + Supabase · Payments by Creem</span>
        </div>
      </div>
    </footer>
  );
}

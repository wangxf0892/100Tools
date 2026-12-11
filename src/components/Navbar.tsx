"use client";

import Link from "next/link";
import { useUser } from "@/context/UserContext";
import { Sparkles, Plus, LogOut, Coins } from "lucide-react";

/**
 * 全局顶部导航栏
 * - Logo: Wang's AI Toolbox
 * - 右侧：未登录显示 Sign In，已登录显示 Credits 徽标 + Top Up + Sign Out
 */
export default function Navbar() {
  const { user, credits, loading, signIn, signOut, setShowTopUpModal } = useUser();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/60 dark:border-zinc-800/60 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white group-hover:scale-105 transition-transform">
            <Sparkles size={18} />
          </div>
          <span className="font-semibold text-zinc-900 dark:text-white text-base tracking-tight">
            Wang&apos;s AI Toolbox
          </span>
        </Link>

        {/* 右侧操作区 */}
        <div className="flex items-center gap-2">
          {loading ? (
            <div className="h-8 w-24 rounded-lg bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
          ) : user ? (
            <>
              {/* Credits 徽标 */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-sm font-medium">
                <Coins size={14} className="text-amber-500" />
                <span>{credits}</span>
                <span className="text-zinc-500 dark:text-zinc-500 hidden sm:inline">Credits</span>
              </div>

              {/* Top Up 按钮 */}
              <button
                onClick={() => setShowTopUpModal(true)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
              >
                <Plus size={14} />
                <span className="hidden sm:inline">Top Up</span>
              </button>

              {/* Sign Out */}
              <button
                onClick={signOut}
                className="p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                title="Sign Out"
                aria-label="Sign Out"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <button
              onClick={signIn}
              className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-medium transition-colors"
            >
              Sign In
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}

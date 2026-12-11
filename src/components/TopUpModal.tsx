"use client";

import { useUser } from "@/context/UserContext";
import { X, Zap, CreditCard, Apple } from "lucide-react";
import { useEffect } from "react";

/**
 * 全局充值弹窗组件
 * - 由 UserContext.showTopUpModal 控制显示
 * - 点击按钮跳转到 Creem Checkout
 */
export default function TopUpModal() {
  const { showTopUpModal, setShowTopUpModal, user } = useUser();

  // ESC 关闭
  useEffect(() => {
    if (!showTopUpModal) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowTopUpModal(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [showTopUpModal, setShowTopUpModal]);

  if (!showTopUpModal) return null;

  const creemUrl = process.env.NEXT_PUBLIC_CREEM_CHECKOUT_URL;

  const handlePay = () => {
    if (!creemUrl) {
      alert("充值链接未配置，请联系管理员");
      return;
    }
    // 带上 user.id 作为 customer_id，以便 Creem Webhook 识别
    const separator = creemUrl.includes("?") ? "&" : "?";
    const url = user ? `${creemUrl}${separator}customer_id=${encodeURIComponent(user.id)}` : creemUrl;
    window.location.href = url;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={() => setShowTopUpModal(false)}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white dark:bg-zinc-900 shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 顶部渐变条 */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

        {/* 关闭按钮 */}
        <button
          onClick={() => setShowTopUpModal(false)}
          className="absolute right-4 top-4 p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          aria-label="关闭"
        >
          <X size={18} />
        </button>

        <div className="p-8 pt-10">
          {/* 标题 */}
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400">
              <Zap size={22} />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">
              Top Up Credits
            </h2>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
            Unlock all AI tools with one simple purchase
          </p>

          {/* 套餐卡片 */}
          <div className="relative mb-6 rounded-xl border-2 border-indigo-500 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Most Popular
              </span>
              <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/40 px-2 py-0.5 rounded-full">
                100 Credits
              </span>
            </div>
            <div className="flex items-baseline gap-1 mb-1">
              <span className="text-4xl font-bold text-zinc-900 dark:text-white">$4.99</span>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">/ one-time</span>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Pay once, use forever. Credits never expire.
            </p>
          </div>

          {/* 支付按钮 */}
          <button
            onClick={handlePay}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 font-medium text-base transition-colors"
          >
            <CreditCard size={18} />
            Pay with Card
          </button>

          <button
            onClick={handlePay}
            className="w-full mt-3 flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white font-medium text-base transition-colors"
          >
            <Apple size={18} />
            Pay with Apple Pay
          </button>

          {/* 底部说明 */}
          <p className="mt-5 text-center text-xs text-zinc-400 dark:text-zinc-500">
            Secure checkout powered by Creem · Instant delivery
          </p>
        </div>
      </div>
    </div>
  );
}

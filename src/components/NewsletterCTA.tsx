"use client";

import { useState, FormEvent } from "react";
import { Mail, CheckCircle2, Loader2 } from "lucide-react";

/**
 * 首页底部 Lead Magnet —— 邮箱订阅
 * - POST /api/newsletter
 * - 成功后显示 confirm 态
 */
export default function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage(data.already_subscribed ? "你已经在列表里了 🎉" : "订阅成功！我们上线新工具会第一时间通知你 🚀");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error ?? "订阅失败，请稍后再试");
      }
    } catch {
      setStatus("error");
      setMessage("网络异常，请检查后重试");
    }
  }

  return (
    <section className="w-full border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
        <Mail size={32} className="mx-auto mb-4 text-indigo-500" />
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3">
          Be the First to Know
        </h3>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8">
          输入邮箱，新工具上线时第一时间通知你。0 广告，随时退订。
        </p>

        {status === "success" ? (
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 font-medium">
            <CheckCircle2 size={18} />
            {message}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === "loading"}
              className="flex-1 px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {status === "loading" ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Subscribing…
                </>
              ) : (
                "Notify Me"
              )}
            </button>
          </form>
        )}

        {status === "error" && (
          <p className="mt-3 text-sm text-rose-500">{message}</p>
        )}

        <p className="mt-6 text-xs text-zinc-400 dark:text-zinc-500">
          已有 <b>0</b> 人订阅 · Powered by Supabase
        </p>
      </div>
    </section>
  );
}

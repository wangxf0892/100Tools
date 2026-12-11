import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Clock, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us · 100Tools",
  description:
    "Contact 100Tools support — we respond within 24-48 hours. Email: support@wangdadi.xyz",
  alternates: { canonical: "/contact" },
};

/**
 * 联系我们页面 —— 专业简洁的 Contact 页
 */
export default function ContactPage() {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      {/* Header */}
      <div className="mb-10">
        <Link
          href="/"
          className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white mb-4 inline-block transition-colors"
        >
          ← Back to 100Tools
        </Link>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3">
          Contact Us
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          We&apos;re here to help. Choose the channel that works best for you.
        </p>
      </div>

      {/* 联系卡片 Grid */}
      <div className="grid gap-4 sm:grid-cols-3 mb-12">
        {/* Email */}
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
          <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 mb-4 w-fit">
            <Mail size={22} />
          </div>
          <h3 className="font-semibold text-zinc-900 dark:text-white mb-1">Email</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3">
            Best for detailed questions, refund requests, and partnership inquiries.
          </p>
          <a
            href="mailto:support@wangdadi.xyz"
            className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline break-all"
          >
            support@wangdadi.xyz
          </a>
        </div>

        {/* Response Time */}
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
          <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mb-4 w-fit">
            <Clock size={22} />
          </div>
          <h3 className="font-semibold text-zinc-900 dark:text-white mb-1">Response Time</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3">
            We aim to reply to all inquiries within <b className="text-zinc-900 dark:text-white">24–48 hours</b>, Monday through Friday.
          </p>
          <p className="text-xs text-zinc-400 dark:text-zinc-500">
            Urgent payment issues are prioritized.
          </p>
        </div>

        {/* Office */}
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
          <div className="p-2.5 rounded-xl bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 mb-4 w-fit">
            <MapPin size={22} />
          </div>
          <h3 className="font-semibold text-zinc-900 dark:text-white mb-1">Company</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3">
            100Tools is operated by Wang&apos;s AI Toolbox, a remote-first team.
          </p>
          <p className="text-xs text-zinc-400 dark:text-zinc-500">
            Serving users worldwide · English &amp; 中文
          </p>
        </div>
      </div>

      {/* FAQ 快捷入口 */}
      <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 p-6">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-white mb-3">
          Common Topics — Check Here First
        </h2>
        <div className="grid gap-2 sm:grid-cols-2 text-sm">
          <Link
            href="/terms"
            className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            → Refund Policy &amp; Terms of Service
          </Link>
          <Link
            href="/privacy"
            className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            → Privacy Policy &amp; Data Practices
          </Link>
          <a
            href="mailto:support@wangdadi.xyz?subject=Account%20Issue"
            className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            → Account login or credit issues
          </a>
          <a
            href="mailto:support@wangdadi.xyz?subject=Bulk%20%2F%20API%20Partnership"
            className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            → Bulk credits or partnership
          </a>
        </div>
      </div>
    </div>
  );
}

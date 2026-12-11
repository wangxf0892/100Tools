import { Sparkles, Rocket, Coins, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-24 sm:py-32">
      <div className="max-w-3xl text-center">
        {/* Hero */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-900 text-indigo-700 dark:text-indigo-400 text-xs font-medium mb-6">
          <Sparkles size={12} />
          Launching 100+ AI Tools — One Pass
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6">
          Wang&apos;s{" "}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            AI Toolbox
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed mb-10">
          出海垂直工具箱：文案改写 · SEO 优化 · 图片生成 · 数据分析 — 一个积分体系解锁全部。
        </p>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
          <FeatureCard
            icon={<Rocket size={20} />}
            title="Fast & Light"
            desc="Next.js 14 + Edge Runtime，全球毫秒级响应"
          />
          <FeatureCard
            icon={<Coins size={20} />}
            title="Credits System"
            desc="$4.99 买 100 credits，用完再充，永不过期"
          />
          <FeatureCard
            icon={<Shield size={20} />}
            title="Secure by Default"
            desc="Supabase Auth + RLS，数据只属于你自己"
          />
        </div>

        <div className="mt-12 text-sm text-zinc-400 dark:text-zinc-500">
          正在开发中 — 第一阶段：核心底层系统已就绪
        </div>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 text-left">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
          {icon}
        </div>
        <h3 className="font-semibold text-zinc-900 dark:text-white">{title}</h3>
      </div>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">{desc}</p>
    </div>
  );
}

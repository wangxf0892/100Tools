import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { toolsRegistry } from "@/config/tools";
import ToolLayout from "@/components/ToolLayout";

interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

/** 预渲染静态页面 */
export async function generateStaticParams() {
  return toolsRegistry.map((t) => ({ slug: t.slug }));
}

/** 动态生成 SEO Metadata */
export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = toolsRegistry.find((t) => t.slug === slug);

  if (!tool) {
    return {
      title: "Tool Not Found · Wang's AI Toolbox",
      robots: { index: false, follow: false },
    };
  }

  const siteUrl = "https://100tools.wangdadi.xyz";
  const url = `${siteUrl}/tools/${tool.slug}`;

  // 组合 FAQ schema.org 标记（JSON-LD），利于 Google Rich Results
  const faqLd = tool.seoContent?.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: tool.seoContent.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  return {
    metadataBase: new URL(siteUrl),
    title: `${tool.name} — Wang's AI Toolbox`,
    description: tool.longDescription ?? tool.description,
    keywords: tool.tags.join(", "),
    alternates: { canonical: url },
    openGraph: {
      title: tool.name,
      description: tool.longDescription ?? tool.description,
      url,
      type: "website",
      siteName: "Wang's AI Toolbox",
    },
    twitter: {
      card: "summary_large_image",
      title: tool.name,
      description: tool.longDescription ?? tool.description,
    },
    other: faqLd
      ? {
          "script:ld+json": JSON.stringify(faqLd),
        }
      : undefined,
  };
}

/**
 * 工具详情页 —— 标准化落地页
 * 具体工具的核心交互组件未来放在 ToolLayout children 位置
 * 当前用一个「Coming Soon」占位
 */
export default async function ToolDetailPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = toolsRegistry.find((t) => t.slug === slug);

  if (!tool) notFound();

  return (
    <ToolLayout currentTool={tool}>
      {/* === 核心交互区占位 ===
          后续具体工具把这里替换为自己的表单/生成器组件即可
          例如 <GameAvatarGenerator /> 或 <SEOHeadlineForm />
      */}
      <ToolPlaceholder toolName={tool.name} />
    </ToolLayout>
  );
}

/** 简单的 Coming Soon 占位组件 */
function ToolPlaceholder({ toolName }: { toolName: string }) {
  return (
    <div className="py-16 text-center">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white mb-5">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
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
      <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">
        {toolName}
      </h2>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 max-w-md mx-auto">
        核心交互组件正在开发中。页面容器已就绪，只需把具体的「表单 / 生成器」作为 ToolLayout 的 children 传入即可 ✨
      </p>
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-amber-700 dark:text-amber-400 text-xs font-medium">
        🚧 Coming Soon — 占位符
      </div>
    </div>
  );
}

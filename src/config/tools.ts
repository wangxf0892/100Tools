/**
 * 工具注册表 —— 中心化配置所有 AI 工具
 * 后续扩展时：只需在这里新增条目，首页 Grid 和详情页会自动展示
 */

export type ToolCategory = "AI Image" | "Gaming" | "Productivity" | "Content" | "All";

export interface Tool {
  /** 唯一内部 ID，用于路由 /tools/[slug] */
  slug: string;
  /** 显示名称 */
  name: string;
  /** 一句话描述，用于卡片 */
  description: string;
  /** 所属分类 */
  category: Exclude<ToolCategory, "All">;
  /** 标签（用于搜索 / 未来扩展） */
  tags: string[];
  /** Lucide 图标名（前端动态 import） */
  icon: string;
  /** 每次使用消耗的积分数 */
  creditCost: number;
  /** 可选徽章，如 'Hot' | 'New' | 'Free' */
  badge?: "Hot" | "New" | "Free";
  /** 详细功能说明（用于详情页，可写长文） */
  longDescription?: string;
}

/** 内置工具注册表 */
export const toolsRegistry: Tool[] = [
  {
    slug: "game-avatar-generator",
    name: "Game Avatar Generator",
    description:
      "输入角色描述，一键生成风格化游戏头像——支持二次元、像素风、写实等多种美术风格。",
    category: "AI Image",
    tags: ["avatar", "game", "anime", "pixel", "character"],
    icon: "Users",
    creditCost: 2,
    badge: "New",
    longDescription:
      "专为独立开发者、主播和玩家设计的 AI 头像生成器。只需用自然语言描述角色（例如：\"一位银发金瞳的赛博朋克少女，身穿黑色风衣\"），即可在几秒内生成高质量的风格化头像。内置 12+ 种美术风格预设，支持 512×512 / 1024×1024 两种输出规格。",
  },
  {
    slug: "seo-headline-optimizer",
    name: "SEO Headline Optimizer",
    description:
      "针对 Google / TikTok / YouTube 自动生成高 CTR 标题，附带关键词密度和情感分析评分。",
    category: "Content",
    tags: ["seo", "headline", "marketing", "ctr", "blog"],
    icon: "TrendingUp",
    creditCost: 1,
    badge: "Hot",
    longDescription:
      "把你的原始标题丢进来，AI 会自动生成 10 条经过 SEO 优化、情感化、高点击率的候选标题，并给出每条的关键词覆盖率、数字吸引度、Power Word 匹配度评分。适用于博客、短视频、Newsletter、Facebook Ads 等多种场景。",
  },
];

/** 提取所有分类（供首页 Tabs 使用） */
export const categories: Exclude<ToolCategory, "All">[] = Array.from(
  new Set(toolsRegistry.map((t) => t.category))
);

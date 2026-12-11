/**
 * 工具注册表 —— 中心化配置所有 AI 工具
 * 后续扩展时：只需在这里新增条目，首页 Grid 和详情页会自动展示
 */

export type ToolCategory = "AI Image" | "Gaming" | "Productivity" | "Content" | "All";

export interface SeoContent {
  /** 使用步骤（用于 ToolLayout 左侧 How to use 区域） */
  howToUse: string[];
  /** 常见问题（用于 FAQ 手风琴，Google SEO 友好） */
  faqs: Array<{ question: string; answer: string }>;
}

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
  /** SEO 内容：How to use + FAQs */
  seoContent?: SeoContent;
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
    seoContent: {
      howToUse: [
        "在输入框用自然语言描述你的角色（外貌、服饰、气质、世界观关键词）。",
        "从风格预设中选择：Anime / Pixel / Cyberpunk / Realistic 等 12+ 种美术方向。",
        "选择输出分辨率（512 / 1024），点击生成按钮。",
        "几秒内即可获得 4 张候选头像，点击下载或继续生成直到满意。",
      ],
      faqs: [
        {
          question: "生成的头像可以商用吗？",
          answer: "可以。所有生成的图片均采用 Royalty-Free 授权，你可以自由用于游戏、直播频道、社交媒体和商业项目。",
        },
        {
          question: "一次能生成几张？",
          answer: "每次消耗 2 Credits，默认生成 4 张候选图，方便你挑选最满意的一张。",
        },
        {
          question: "支持哪些美术风格？",
          answer: "目前内置 Anime、Pixel Art、Cyberpunk、Realistic、Watercolor、Oil Painting、Chibi、Voxel 等 12 种风格，每月持续新增。",
        },
        {
          question: "我描述的角色特征会被记住吗？",
          answer: "不会。我们不存储你的生成内容，每次生成都从全新 prompt 开始，保护你的隐私。",
        },
      ],
    },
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
    seoContent: {
      howToUse: [
        "输入你的原始标题或核心关键词（例如：\"如何在家烤面包\"）。",
        "选择目标平台：Google 搜索 / YouTube / TikTok / Newsletter / Facebook Ads。",
        "点击 Generate，1 分钟内获得 10 条 AI 优化标题 + 评分报告。",
        "复制你最喜欢的标题直接使用，或基于评分进行微调。",
      ],
      faqs: [
        {
          question: "免费试用量是多少？",
          answer: "新用户注册即送 5 Credits，约能尝试 5 次 SEO 标题优化。",
        },
        {
          question: "评分维度有哪些？",
          answer: "每条标题会给出 CTR 潜力预估、关键词覆盖率、Power Word 匹配、数字/符号使用、情感极性五个维度的综合评分。",
        },
        {
          question: "AI 会不会生成重复的标题？",
          answer: "我们的生成算法内置去重逻辑，同时提供「Regenerate」按钮随时重跑，每次结果都会有差异。",
        },
        {
          question: "支持什么语言？",
          answer: "当前支持中文、英文、日文、西班牙文四种主流语言，更多语言正在开发中。",
        },
      ],
    },
  },
];

/** 提取所有分类（供首页 Tabs 使用） */
export const categories: Exclude<ToolCategory, "All">[] = Array.from(
  new Set(toolsRegistry.map((t) => t.category))
);

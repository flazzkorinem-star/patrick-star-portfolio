import type { DraftTemplate, Project } from "./types";

const emptyOptionalFields = {
  date: "",
  role: "",
  contributions: [],
  background: "",
  keyDecisions: [],
  tradeoffs: [],
  process: "",
  outcome: "",
  metrics: [],
  limitations: [],
  learnings: [],
  links: { demo: "", github: "", article: "" },
  gallery: [],
} satisfies Pick<
  Project,
  | "date"
  | "role"
  | "contributions"
  | "background"
  | "keyDecisions"
  | "tradeoffs"
  | "process"
  | "outcome"
  | "metrics"
  | "limitations"
  | "learnings"
  | "links"
  | "gallery"
>;

const projectList = [
  {
    ...emptyOptionalFields,
    slug: "veritas",
    title: "Veritas",
    subtitle: "AI 知识检验器",
    category: "AI Product / Learning Tool",
    published: true,
    featured: true,
    order: 1,
    teamProject: false,
    projectContext: "",
    oneLiner: "通过连续提问与评估，检验用户是否真正理解学习材料的 AI 知识测试工具。",
    summary: "Veritas 把“读过”与“理解”分开，通过知识节点、追问和理解评估，让学习者看见自己的知识缺口。",
    problem: "阅读材料、观看讲解或获得 AI 总结，并不等于真正理解。学习者往往难以主动发现知识缺口和错误理解。",
    conceptLabel: "Product",
    concept: "Veritas 将上传内容拆解为关键知识节点，围绕节点提出问题，并根据回答继续追问或评估理解程度。产品关注能否解释与应用，而不是复述原文。",
    featuresLabel: "Features",
    features: [
      "上传并分析学习材料",
      "识别关键知识节点并生成问题",
      "根据回答继续追问",
      "评估理解、部分理解与尚未理解",
      "保存并展示测试结果",
      "提供快速检验与深度检验两种模式",
    ],
    technicalContext: ["Next.js", "TypeScript", "LLM 接入", "Vitest 测试"],
    visualDirection: "",
    editorNotes: [
      "补充评分机制与模式取舍时，只写可核实的实际决策。",
      "语音回答与 DeepSeek 接入未经本次确认，不进入公开内容。",
    ],
  },
  {
    ...emptyOptionalFields,
    slug: "cc-personal-secretary-group",
    title: "CC个人秘书团",
    subtitle: "Multi-Agent Personal Productivity System",
    category: "AI Agents / Personal Productivity",
    published: true,
    featured: true,
    order: 2,
    teamProject: false,
    projectContext: "",
    oneLiner: "由多个职责明确的 AI Agent 组成的个人秘书系统，处理新闻简报、日程整理与学习资料归档。",
    summary: "这套系统把不同个人事务交给专职 Agent，并用明确的触发条件、状态和日志维持长期、可重复的执行。",
    problem: "单一聊天助手能回答问题，却难以长期稳定地承担不同类型的个人事务。新闻、日程、学习资料和状态管理需要不同职责与一致的执行规则。",
    conceptLabel: "Product",
    concept: "CC个人秘书团把任务拆给专门 Agent，通过职责、触发方式、状态与日志协同工作。重点不是一次性聊天，而是让重复事务可靠执行。",
    featuresLabel: "Features",
    features: [
      "整理近期信息并生成 AI 新闻简报",
      "压缩、排序并呈现当天日程",
      "归档学习内容与文档",
      "以专职 Agent 结构扩展不同事务",
    ],
    technicalContext: [
      "触发条件与状态一致性",
      "幂等执行与时间处理",
      "日志记录与故障排查",
      "Agent 之间的职责边界",
    ],
    visualDirection: "",
    editorNotes: [
      "补充真实长期使用的 Agent、删除过的设计和实际集成方式。",
      "技术架构与运行效果未经本次确认，不进入公开内容。",
    ],
  },
  {
    ...emptyOptionalFields,
    slug: "starfish-human-museum",
    title: "海星人类遗物馆",
    subtitle: "The Starfish Museum of Misunderstood Humanity",
    category: "Interactive Digital Artwork",
    published: true,
    featured: true,
    order: 3,
    teamProject: false,
    projectContext: "",
    oneLiner: "未来海星文明认真研究并错误解释普通人类物品的互动数字博物馆。",
    summary: "在公元 4387 年的海底博物馆里，海星学者用一本正经的误读重新解释袜子、手机、工牌和旧钥匙。",
    problem: "",
    conceptLabel: "Concept",
    concept: "人类文明遗迹沉入海底后，智慧海星发掘日常物品并建立博物馆。它们的研究结论经常错误，这些误读却偶尔触碰到物品中真实的情感残留。",
    featuresLabel: "Experience",
    features: [
      "浏览被重新编目的日常遗物",
      "阅读海星学者的错误理论",
      "选择更相信的解释并收藏展品",
      "捐赠普通物品，获得新的海星误读",
      "在闭馆后模式发现隐藏内容",
    ],
    technicalContext: [],
    visualDirection: "私人收藏手帐与博物馆档案并置：纸张、索引、贴纸式物件和原创海星馆长，共同形成柔和、荒诞又温暖的浏览体验。",
    editorNotes: [
      "补充从创意缩减到六件展品的真实取舍与完成范围。",
      "技术栈、过程与反思未经本次确认，不进入公开内容。",
    ],
  },
  {
    ...emptyOptionalFields,
    slug: "safecapitai",
    title: "SafeCapitAI",
    subtitle: "Portfolio Risk & Scenario Intelligence Platform",
    category: "AI / FinTech / Capstone",
    published: true,
    featured: true,
    order: 4,
    teamProject: true,
    projectContext: "University Capstone Team Project",
    oneLiner: "帮助散户理解多资产投资组合风险、集中暴露与极端市场情景影响的风险分析平台。",
    summary: "SafeCapitAI 把组合风险、资产集中度、历史危机与模拟情景放进同一套解释框架，不提供选股或交易建议。",
    problem: "普通投资者能看到资产价格，却很难判断整个投资组合在金融危机、政策变化或宏观冲击下会受到怎样的影响。",
    conceptLabel: "Product",
    concept: "平台聚焦风险理解：呈现组合风险水平、资产集中度与风险暴露，回放历史危机并模拟压力情景，同时结合宏观与市场信息解释潜在影响。",
    featuresLabel: "Features",
    features: [
      "手动添加资产与 CSV 导入",
      "支持股票、加密货币、黄金与 ETF",
      "Low / Medium / High 风险标识与 Portfolio Health",
      "Stress Testing 与 Historical Crisis Replay",
      "Proxy Stress Modeling 与 AI Commentary",
      "政府宏观数据、新闻与市场信息模块",
    ],
    technicalContext: [
      "大学 Capstone 团队项目",
      "Agile 开发",
      "前端、后端与数据库协作",
      "Docker 支持",
      "政府与宏观数据模块",
    ],
    visualDirection: "",
    editorNotes: [
      "个人角色与贡献只能由用户按真实参与内容补充。",
      "团队人数、客户信息、指标与结果未经确认，不进入公开内容。",
    ],
  },
] satisfies Project[];

export const projects = [...projectList].sort((a, b) => a.order - b.order);

// 仅供编辑时复制；不会参与页面渲染或部署校验。
export const unpublishedProjectTemplates: DraftTemplate[] = [
  {
    id: "formal-project-template-a",
    published: false,
    title: "未发布正式项目模板 A",
    fields: ["title", "oneLiner", "summary", "problem", "concept", "features", "role", "contributions"],
  },
  {
    id: "formal-project-template-b",
    published: false,
    title: "未发布正式项目模板 B",
    fields: ["title", "oneLiner", "summary", "problem", "concept", "features", "role", "contributions"],
  },
];

// 失败实验草稿默认关闭；没有任何消费者，因此不会出现在 DOM。
export const failedExperimentTemplates: DraftTemplate[] = [1, 2, 3].map((number) => ({
  id: `failed-experiment-template-${number}`,
  published: false,
  title: `未发布失败实验模板 ${number}`,
  fields: ["hypothesis", "whatFailed", "evidence", "learning"],
}));

export const publishedProjects = projects.filter((project) => project.published);

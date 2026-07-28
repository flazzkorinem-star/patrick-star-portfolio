# CREATIVE_BRIEF.md

# 派大星个人求职网站
## Patrick Star Personal Portfolio

## 1. 定位

求职优先的个人网站，面向 AI Product Manager / Product Builder 岗位，目标公司包括 AI、互联网、游戏和创意科技公司。

招聘者进入后应在 10 秒内理解：这个人是谁、想做什么岗位、做过哪四个项目、简历在哪、如何联系。

派大星负责视觉识别和少量幽默，不负责承载信息。

## 2. 首页

导航四项：`Work` / `Resume` / `About` / `Contact`

### Hero

```text
你的姓名
AI Product Manager / Product Builder
填写一句明确的职业定位

[View Selected Work]  [Resume]  [Contact]
```

旁边可用原创粉色海星吉祥物、石头、沙地、轻微气泡。不设置掀石头入口。

### Selected Work

四个项目按此顺序：Veritas → CC个人秘书团 → 海星人类遗物馆 → SafeCapitAI

- Veritas 和 CC个人秘书团作为前两张较大的重点案例
- 海星人类遗物馆和 SafeCapitAI 使用标准案例卡
- 每张卡直接显示项目名称、类型、一句话概述、View Case Study
- 不只靠封面图片表达内容
- 移动端同顺序单列

### About

一到两段专业介绍，说明我是谁、在找什么岗位、我关注的问题、我怎么工作。能力关键词写进这段文字，不做单独的技能列表或百分比进度条。

派大星短句只能作为副文案。

### Contact

直接显示 Email、LinkedIn、GitHub 等有值的链接。无值的不渲染。

---

## 3. 四个项目

以下是事实素材和写作依据，**不是可以原样复制到网页的最终文案**。

Codex 必须改写为简洁、确定、适合作品集公开展示的陈述句：

- 删除编辑说明语气
- 避免"可以""方向""之一""可能""待补充"等不确定表达
- 能根据已知事实确认时，改写成确定陈述
- 无法确认是否真实实现时，删除该条或保持字段为空
- 不得把设想、计划或候选技术描述成已完成能力

不得凭空添加用户量、收入、性能提升、奖项、个人贡献或上线结果。

---

### Project 1：Veritas

```ts
slug: "veritas"
title: "Veritas"
subtitle: "AI 知识检验器"
category: "AI Product / Learning Tool"
published: true
featured: true
order: 1
```

**One-liner**

> 一个通过连续提问与评估，检验用户是否真正理解学习材料的 AI 知识测试工具。

**Problem**

阅读材料、观看讲解或获得 AI 总结，并不等于真正理解。用户往往无法发现自己的知识缺口和错误理解。

**Product concept**

Veritas 将上传内容分析为关键知识节点，对每个节点提出问题，并根据回答继续追问或评估理解程度。它关注的是"能否解释和应用"，而不是只让用户复述原文。

**Known capabilities**

- 上传学习材料
- 分析关键知识节点
- 针对节点生成问题
- 根据回答继续追问
- 评估"理解 / 部分理解 / 尚未理解"
- 保存或展示测试结果
- 快速检验与深度检验两种产品模式

**Known implementation context**

- Next.js
- TypeScript
- LLM 接入
- Vitest 测试

> 语音回答功能与 DeepSeek 模型接入：无法在本次运行中确认是否已实现，**一律不写入公开内容**，包括功能列表和技术栈。用户确认后自行补充。

**默认为空、不渲染**：个人角色、项目时间、迭代过程、评分设计、部署地址、GitHub、用户反馈、指标、截图、最终结果

**editorNotes（不公开渲染）**：为什么做这个产品 / 评分机制如何设计 / 为什么从"生成问题"转向"识别误解" / 强制 JSON 和空白回答等真实问题如何处理 / 快速与深度模式的取舍 / 作为 AI 产品经理做出的关键判断

---

### Project 2：CC个人秘书团

```ts
slug: "cc-personal-secretary-group"
title: "CC个人秘书团"
subtitle: "Multi-Agent Personal Productivity System"
category: "AI Agents / Personal Productivity"
published: true
featured: true
order: 2
```

**One-liner**

> 一个由多个职责明确的 AI Agent 组成的个人秘书系统，用于新闻简报、日程整理与学习资料归档。

**Problem**

单一聊天助手可以回答问题，但很难长期稳定地承担不同类型的个人事务。新闻、日程、学习资料和状态管理需要不同角色、不同触发条件与一致的执行规则。

**Product concept**

CC个人秘书团将不同任务拆分给专门 Agent，通过明确的职责、触发方式、状态和日志协同工作。系统强调可重复执行，而不是一次性的聊天体验。

**Known capabilities**

- AI 新闻简报：整理最近信息，筛选重点并生成可阅读报告
- 日程助手：整理当天安排，压缩和排序任务
- 学习资料助手：归档学习内容与文档
- 可扩展的专职 Agent 结构

**Key system concerns**

触发条件、状态一致性、幂等性、时间处理、日志记录、故障排查、Agent 之间的职责边界

**默认为空、不渲染**：实际使用场景、完整 Agent 列表、个人角色、集成方式、技术架构、项目时间、截图、Demo、GitHub、运行效果、失败案例

**editorNotes（不公开渲染）**：为什么不用一个全能 Agent / 每个 Agent 的边界如何定义 / 触发、状态和日志为什么是核心 / 哪些 Agent 真正长期使用 / 哪些设计后来被删除 / Codex 与 Claude Code 如何参与

---

### Project 3：海星人类遗物馆

```ts
slug: "starfish-human-museum"
title: "海星人类遗物馆"
subtitle: "The Starfish Museum of Misunderstood Humanity"
category: "Interactive Digital Artwork"
published: true
featured: true
order: 3
```

**One-liner**

> 一个未来海星文明认真研究并错误解释普通人类物品的互动数字博物馆。

**Concept**

公元 4387 年，人类文明遗迹沉入海底。智慧海星从海底发掘袜子、手机、工牌、旧钥匙等日常物品，并建立博物馆解释人类生活。海星学者的结论经常错误，但这些误读偶尔会揭示人类物品中真实的情感残留。

**Experience**

- 浏览人类遗物
- 阅读海星学者的错误理论
- 选择更相信的解释
- 收藏展品
- 捐赠普通物品，让博物馆生成新的误读
- 进入闭馆后模式发现隐藏内容

**Visual direction**

私人收藏手帐、纸张与档案、贴纸式物件、日历与索引、柔和荒诞温暖、原创海星馆长与插图

**默认为空、不渲染**：个人角色、制作时间、实际完成范围、Codex Goal 过程、Demo URL、GitHub、截图、技术栈、最终反思

**editorNotes（不公开渲染）**：项目如何从创意变成可执行范围 / 为什么从 15 件展品缩减到 6 件 / 如何平衡视觉完成度和 Agent 预算 / 如何使用参考风格而不是复制素材 / 自主 Agent 构建过程中做过哪些约束设计

---

### Project 4：SafeCapitAI

```ts
slug: "safecapitai"
title: "SafeCapitAI"
subtitle: "Portfolio Risk & Scenario Intelligence Platform"
category: "AI / FinTech / Capstone"
teamProject: true
projectContext: "University Capstone Team Project"
published: true
featured: true
order: 4
```

**One-liner**

> 一个帮助散户理解多资产投资组合风险、集中暴露和极端市场情景影响的风险分析平台。

**Problem**

普通投资者可以看到资产价格，但很难判断整个投资组合在金融危机、政策变化或宏观冲击下可能受到怎样的影响。

**Product positioning**

SafeCapitAI 不提供选股或交易建议。它帮助用户理解投资组合的风险水平、资产集中度、不同资产的风险暴露、历史危机和模拟情景的影响，以及宏观与市场信息对组合的潜在影响。

**Known capabilities**

手动添加资产、CSV 导入投资组合、多资产支持（股票 / 加密货币 / 黄金 / ETF）、Low-Medium-High 风险标识、Portfolio Health、Stress Testing、Historical Crisis Replay、Proxy Stress Modeling、AI Commentary、政府与宏观数据、新闻与市场信息模块

**Known project context**

大学 Capstone 团队项目、Agile 开发、前后端与数据库、Docker 支持、政府和宏观数据模块

> **公开项目页必须在功能列表上方显示 `University Capstone Team Project`。** 不得显示"个人贡献待补充"之类的编辑提示，也不得通过页面结构暗示全部功能由用户独立完成。用户填写 `role` 与 `contributions` 后，再展示个人贡献区。

**默认为空、不渲染**：准确角色、团队人数与成员、个人贡献、项目时间、客户或导师信息、Demo URL、GitHub、最终结果、截图、指标

**editorNotes（不公开渲染）**：可核实补充的个人贡献方向——政府数据研究与整理 / 多国家宏观数据 / 前端页面修复 / Portfolio CSV 容错 / 文档与方法论 / SEO 基础工作 / 团队协作和客户沟通。只填写真实参与内容。

---

## 4. 项目详情页结构

四个项目共用同一组件系统。**不得为了凑齐栏目而编造内容。**

### 有素材，默认渲染

| 素材字段 | 页面区块 |
|---|---|
| Problem | Problem |
| Product concept / Positioning | Product / Concept |
| Known capabilities / Experience | Features / Experience |
| Known implementation context / Key system concerns / Known project context | Technical Context |
| Visual direction | Visual Direction（仅 Project 3 有） |

### 默认为空，无内容时从 DOM 完全移除

Project Snapshot、Background、My Role、My Contributions、Key Decisions、Trade-offs、Process、Outcome、Metrics、Limitations、Learnings、Gallery、Demo / GitHub

### 页面顺序

1. 标题、分类、一句话
2. Team / Project Context（仅有值）
3. Problem
4. Product / Concept
5. Features / Experience
6. Technical Context
7. Visual Direction（仅有值）
8. My Role（仅有值）
9. My Contributions（仅有值）
10. 其他条件区块（仅有值）

**重要**：交付时四个项目都只有 5 个区块（标题、Problem、Concept、Features、Technical Context）。**页面在这个内容量下必须构图完整**，不能是一条又窄又短的文本。这是默认状态，不是边缘情况。

---

## 5. 内容文件框架

### `content/profile.ts`

```ts
export const profile = {
  name: "你的姓名",
  role: "AI Product Manager / Product Builder",
  headline: "填写一句明确的职业定位",
  shortBio: "填写首页的简短个人介绍",
  about: ["填写 About 第一段", "填写 About 第二段"],
  location: "填写所在地",
  availability: "填写求职状态",
  email: "your@email.com",
  linkedin: "",
  github: "",
  otherLinks: [],
  resumeDownloadEnabled: false,
  resumePdfPath: "/resume.pdf"
};
```

模板值允许在本地开发中显示，`content:check:deploy` 会阻止它们被部署。

### `content/resume.ts`

字段：summary、experience[]、education[]、selectedProjectSlugs[]、skills[]、tools[]、certifications[]、awards[]、languages[]

默认 `selectedProjectSlugs`：

```ts
["veritas", "cc-personal-secretary-group", "starfish-human-museum", "safecapitai"]
```

**经历与教育不得由 Codex 虚构。**

### `content/projects.ts`

只包含上述四个项目。不创建未发布的模板项目。

---

## 6. Resume 页面

`/resume`，正式、可打印。

结构：姓名与职业定位 → Professional Summary → Experience → Education → Selected Projects → Skills → Tools → Certifications / Awards（可选）→ Languages（可选）→ Contact

派大星只出现在页眉边缘、小图标、柔和色彩、分隔线和 Footer。

禁止：卡通字体承载正文、动画影响阅读、用主题词替代公司和职位名称、把经历藏在交互里。

打印样式：白底、深色正文、隐藏装饰与导航、合理分页。

---

## 7. 视觉方向

> 一个干净、专业的 AI 产品求职网站，使用派大星式海底视觉作为个人品牌。

**用**：Patrick Pink、Shorts Green、Sand Cream、Rock Gray/Brown、Ocean Blue、Ink Black、原创粉色海星吉祥物、石头与沙地、少量气泡、项目封面的主题化原创 SVG

**不用**：官方派大星素材、官方截图或 Logo、紫蓝 AI 渐变、Glassmorphism、难读卡通字体承载正文、大量无意义动画

**字体**：正文用清晰现代 sans-serif，标题略有个性但可读，项目元数据用 mono

**交互上限**：吉祥物轻微眨眼或浮动、项目卡细微位移、少量气泡、石头 Hover 彩蛋、主题化 404。所有信息无需互动即可查看。

---

## 8. 文件目录

```text
public/
├─ RESUME_INSTRUCTIONS.md
└─ projects/
   ├─ veritas/
   ├─ cc-personal-secretary-group/
   ├─ starfish-human-museum/
   └─ safecapitai/
```

四个项目目录留空即可，图片缺失时自动显示主题 fallback。

**本次不得创建 `resume.pdf`。**

---

## 9. CONTENT_GUIDE.md

中文说明，覆盖：

**只需要改这三个文件**：`content/profile.ts`、`content/resume.ts`、`content/projects.ts`

**只需要上传到这些位置**：`public/resume.pdf`、`public/projects/项目-slug/`

**四个项目重点补充**：My Role、My Contributions、Key Decisions、Trade-offs、Outcome、Metrics、Demo URL、GitHub URL、Gallery

**发布前**：

```bash
npm run content:check
npm run content:check:deploy
npm run build
```

**只想先公开写完的项目**：把未完成项目的 `published` 改为 `false` 即可，部署检查只校验公开项目。

**GitHub Pages**：创建仓库 → push → Settings → Pages 选择 GitHub Actions → 工作流自动构建部署 → 之后 push 即自动更新

**常见问题**：为什么项目没显示、为什么按钮没显示、为什么图片显示 fallback、为什么简历下载没显示、slug 重复怎么修

# AGENTS.md

# 派大星个人求职网站：自主构建规则

## 1. 任务

在当前仓库中完成一个可运行、可部署到 GitHub Pages 的个人求职网站：

**《派大星个人网站 / Patrick Star Personal Portfolio》**

定位：

> 求职信息是主体，派大星是品牌视觉。

完整阅读 `CREATIVE_BRIEF.md`。

工程与验证规则以本文件为准，网站内容与范围以 `CREATIVE_BRIEF.md` 为准。

**总原则：不要写用不到的代码。**

不要为"以后可能需要"预留抽象、配置项、未使用的数据结构或未启用的组件。当前只有四个项目、一份简历、一个人。按这个规模实现，不要按平台规模实现。

## 2. 首屏与导航

用户不得先完成任何主题互动才能看到求职信息。

桌面 1440×900 第一屏必须显示：姓名、目标岗位、一句话职业定位、View Selected Work、Resume、Contact、完整顶部导航。

移动 390×844 第一屏必须显示：姓名、目标岗位、一句话职业定位、三个按钮、可直接打开的导航。

About 不要求塞进移动首屏，但必须通过导航一次点击到达。

固定导航只有四项：

```text
Work
Resume
About
Contact
```

可以加派大星副标题，不得用主题词取代标准名称。

**导航中不得出现指向不存在或已隐藏区域的入口。**

## 3. 四个项目

首页和 Work 区按此顺序展示：

1. Veritas
2. CC个人秘书团
3. 海星人类遗物馆
4. SafeCapitAI

四个项目均为 `published: true`、`featured: true`。事实性概述由 `CREATIVE_BRIEF.md` 提供，必须预填并公开展示。

以下信息无法替用户确认，默认为空值并在页面中完全隐藏（不留空标题、不留空白间距）：

- 精确日期
- 个人角色（`role`）
- 个人贡献（`contributions`）
- 项目指标、获奖
- Demo URL、GitHub URL、外部文章
- 截图

公开页面不得出现：`TODO`、`TBD`、"在这里填写"、`your project`、空标题、空按钮、虚构的结果或指标。

编辑提醒只能放在代码注释、`CONTENT_GUIDE.md`，或不参与渲染的 `editorNotes` 字段。

**SafeCapitAI 必须在功能列表上方显示 `University Capstone Team Project`**，不得通过页面结构暗示全部功能由用户独立完成。

## 4. 范围

必须完成：

- 首页（Hero / Selected Work / About / Contact）
- 四个项目详情页
- `/resume`，正式且可打印
- 派大星主题原创视觉与吉祥物
- `content/` 四个内容文件
- 中文 `CONTENT_GUIDE.md`
- GitHub Pages 部署工作流
- README、PROGRESS.md、RUN_REPORT.md

不要做：CMS、后台、Blog、登录、数据库、评论、运行时 LLM、3D 场景、音频系统、多人功能、额外项目模板、失败实验模块。

## 5. 内容文件与空值规则

用户相关信息不得散落在 React 组件中。生成：

```text
content/site.ts
content/profile.ts
content/resume.ts
content/projects.ts
```

组件中只保留通用 UI 文案（Projects、Resume、About、Contact、View Case Study）。为内容定义严格 TypeScript 类型。

**空值规则只有一条**：任何字段为空、数组为空或 URL 为空时，对应的区块、按钮或链接从 DOM 中完全移除。不显示空标题，不留异常间距，不生成破损链接。

图片缺失时使用统一的派大星主题封面。

## 6. 工程与部署

技术：Next.js App Router、TypeScript strict、CSS Modules 或结构化 CSS、原创 SVG/CSS、Framer Motion（克制使用）。

静态导出：

```js
output: "export"
trailingSlash: true
```

- 构建输出 `out/`
- 不使用 API Routes、Server Actions、服务器 Cookie/Session/数据库
- 项目路由使用 `generateStaticParams`
- 图片使用静态导出兼容方案
- 内容在构建期生成

稳定 URL，必须支持直接访问、刷新、前进后退、分享：

```text
/
/resume
/projects/veritas
/projects/cc-personal-secretary-group
/projects/starfish-human-museum
/projects/safecapitai
```

项目详情不能只存在于 Modal。

固定导航不得遮挡 section 标题：

```css
html { scroll-padding-top: var(--header-height); }
section[id] { scroll-margin-top: var(--header-height); }
```

核心交互使用原生 `<a>` / `<button>`。支持键盘导航、清晰 focus、语义标题、`prefers-reduced-motion`、合理对比度与触控尺寸。

**部署**：创建 `.github/workflows/deploy-pages.yml`，推送主分支时执行 checkout → setup Node → `npm ci` → `npm run content:check:deploy` → `npm run lint` → `npm run build` → 上传 `out/` → 部署。

兼容 `username.github.io` 和 `username.github.io/repo-name` 两种仓库：根据 GitHub Actions 环境设置 `basePath`，本地开发不得添加前缀。

README 用中文说明 GitHub 仓库与 Pages 设置步骤。

## 7. 简历 PDF

```ts
resumeDownloadEnabled: false
resumePdfPath: "/resume.pdf"
```

**本次运行不得创建、touch 或生成 `public/resume.pdf`。**

只有用户放入真实 PDF 并把开关改为 `true`，下载按钮才显示。

创建 `public/RESUME_INSTRUCTIONS.md` 说明如何添加。

## 8. 两级内容检查

创建：

npm run content:check
npm run content:check:deploy

### content:check

用于本地模板检查，允许保留：

- 你的姓名
- 填写一句明确的职业定位
- your@email.com
- 未填写的 role 和 contributions

检查：

- 重复 slug
- 已发布项目缺 title / oneLiner / summary
- 非法 URL
- 公开文案结构异常
- 启用简历下载但真实 PDF 不存在

### content:check:deploy

用于 GitHub Pages 正式部署。

以下情况必须以非零退出码阻止部署：

- name 仍为“你的姓名”
- headline 为空或含“填写”
- email 仍为 your@email.com
- shortBio 或 about 中包含模板提示
- 任何公开文案包含 TODO、TBD、“在这里填写”
- 任一公开项目的 role 为空
- 任一公开项目的 contributions 为空数组
- 启用简历下载但真实 PDF 不存在

## 9. 验证

实际运行：

```bash
npm run content:check
npm run lint
npm run build
npm run test:e2e
```

`content:check:deploy` 在交付时的模板状态下必然失败，这是预期行为。必须实际运行一次，确认它确实以非零退出码阻止部署，并在 RUN_REPORT.md中列出失败原因。

不得为了让它通过而填入虚构姓名、邮箱或个人贡献，也不得削弱检查条件。

因为使用 `output: "export"`，**Playwright `webServer` 不得使用 `next start`**。创建静态预览命令：

```json
{ "scripts": { "preview": "serve out -l 4173" } }
```

推荐 `webServer.command` 为 `npm run build && npm run preview`，这样测的是 GitHub Pages 实际发布的产物。

E2E 一条主流程（**所有项目 URL 使用带尾斜杠形式**，避免 trailingSlash 重定向污染历史）：

```text
打开首页
→ 断言姓名、职业定位、Work、Resume、Contact 可见
→ 断言四个项目按指定顺序出现
→ 打开 /resume/
→ 返回首页
→ 打开 /projects/veritas/
→ 刷新
→ 浏览器后退
→ 点击 Email 并断言 href 以 mailto: 开头
```

截图共 5 张，三个尺寸（390×844 / 820×1180 / 1440×900）：

- 桌面首页
- 移动首页
- 一个项目详情
- Resume 正常视图
- Resume 打印视图（`page.emulateMedia({ media: "print" })`）

**必须使用图像查看能力实际打开这些截图检查**，不得只看 DOM。

打印视图需要：白底深色正文、导航隐藏、装饰隐藏或明显减少、不横向截断、经历区块不过度拆分。

`profile.ts` 的模板值在截图中属于预期状态。**不得为了让首屏看起来完整而填入虚构姓名、定位或联系方式。**

验证原始输出保存到 `docs/verification/final.log`。

## 10. 诚信、预算与完成

**禁止**：删除或跳过失败测试、关闭 TypeScript strict、使用 `ignoreBuildErrors`、虚构个人经历/贡献/指标/结果、创建假 PDF、空 URL 显示按钮、未运行命令却声称通过、修改需求文件降低范围。

**预算**：最多两个短时 Subagent（视觉与层级审查、功能与响应式审查）。最多两轮集中修正。同一根因最多三次实质性修复。

遇到用量限制、系统拒绝或连续无实质进展时：停止重试 → 更新 PROGRESS.md → 保存可运行状态 → Git checkpoint → 结束 Goal。

**完成意味着**：

- 首页无需互动即可展示姓名、岗位、四个项目、简历入口、联系方式
- 四个项目有稳定详情页和事实性概述
- 未确认的角色、数据、链接为空且不渲染
- SafeCapitAI 标明为团队 Capstone
- 派大星是品牌视觉，不是信息门槛
- 简历正式、可打印
- 用户内容全部集中在 `content/`
- 静态导出成功，部署工作流存在
- `content:check`、lint、build 通过
- E2E 通过，或阻塞被真实记录
- 没有破损链接、空按钮、公开编辑提示或虚构数据

首页可以完整预览，但在用户补完真实个人信息和四个项目的 `role`、`contributions` 之前，不具备正式投递说服力。`RUN_REPORT.md` 和 `CONTENT_GUIDE.md` 必须列出所有上线前必填字段。

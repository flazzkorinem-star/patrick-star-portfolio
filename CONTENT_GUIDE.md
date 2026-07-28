# 内容填写指南

网站的结构和样式已经完成。日常更新只需要改下面三个文件：

- `content/profile.ts`：姓名、求职定位、简介、联系方式和简历下载开关。
- `content/resume.ts`：经历、教育、技能与简历中选择的项目。
- `content/projects.ts`：四个项目的事实内容、个人角色、贡献、链接和截图。

`content/site.ts` 是网站级固定文案，一般不需要修改。

## 上线前必须填写

### 个人信息

- `profile.name`：真实姓名，不能保留“你的姓名”。
- `profile.headline`：一句明确的职业定位，删除“填写”提示。
- `profile.shortBio` 与 `profile.about`：真实专业介绍，删除模板提示。
- `profile.email`：真实邮箱，不能保留 `your@email.com`。
- `profile.location` 与 `profile.availability`：若不想公开，设为 `""`；不要保留提示语。

### 四个公开项目

每个 `published: true` 的项目都必须补充：

- `role`：你的准确角色。
- `contributions`：你亲自完成的具体贡献，至少一项。

重点补充但可以保持为空、自动隐藏的字段：

- `keyDecisions`
- `tradeoffs`
- `process`
- `outcome`
- `metrics`
- `limitations`
- `learnings`
- `links.demo` / `links.github` / `links.article`
- `gallery`

不要为了填满页面而虚构经历、指标、获奖、用户反馈或个人贡献。空字符串和空数组会让对应区块从 DOM 中完全移除。

## 图片与项目素材

只需要上传到：

```text
public/projects/veritas/
public/projects/cc-personal-secretary-group/
public/projects/starfish-human-museum/
public/projects/safecapitai/
```

然后在项目的 `gallery` 中登记，例如：

```ts
gallery: ["/projects/veritas/overview.webp"]
```

第一张图片会成为封面。没有图片时自动显示原创海星 fallback。

## 添加简历 PDF

1. 上传真实文件到 `public/resume.pdf`。
2. 在 `content/profile.ts` 中把 `resumeDownloadEnabled` 改为 `true`。

不启用开关时下载按钮完全不渲染。详细说明见 `public/RESUME_INSTRUCTIONS.md`。

## 草稿模板

`content/projects.ts` 末尾有两个未发布正式项目模板和三个未发布失败实验模板。它们没有页面消费者，默认不进入 DOM，也不参与公开项目部署校验。复制模板后仍需建立明确的项目数据与页面范围。

如果只想公开写完的现有项目，把其他项目的 `published` 改为 `false`。部署检查只要求公开项目填写个人角色和贡献。

## 发布前检查

```bash
npm run content:check
npm run content:check:deploy
npm run lint
npm run build
```

`content:check` 允许本地模板值，检查结构、slug、URL 和 PDF。`content:check:deploy` 会阻止模板姓名、模板邮箱、模板介绍，以及缺少个人角色或贡献的公开项目上线。

## GitHub Pages

1. 在 GitHub 创建仓库并推送代码。
2. 打开仓库 `Settings → Pages`。
3. 在 Source 中选择 `GitHub Actions`。
4. 推送到 `main` 后，工作流会先做正式内容检查，再 lint、构建并部署 `out/`。

用户站点仓库 `username.github.io` 使用根路径；普通仓库自动使用 `/repo-name` 前缀。本地开发始终不加前缀。

## 常见问题

- 项目没显示：检查 `published` 是否为 `true`。
- 按钮没显示：空 URL 会让按钮从 DOM 中移除。
- 图片显示 fallback：检查 `gallery` 路径和 `public/projects/` 中的真实文件。
- 简历下载没显示：需要真实 `public/resume.pdf`，并开启下载开关。
- slug 重复：每个项目必须使用唯一、小写、连字符分隔的 slug。

# 派大星个人作品集

一个展示 AI 应用、Agent 系统与产品实践的静态作品集，以原创海星视觉作为个人品牌。技术栈为 Next.js App Router、TypeScript strict 和结构化 CSS，可导出到 GitHub Pages。

## 页面

- `/`：Hero、Selected Work、About、Contact
- `/resume/`：正式、可打印简历
- `/projects/veritas/`
- `/projects/cc-personal-secretary-group/`
- `/projects/starfish-human-museum/`
- `/projects/safecapitai/`

## 本地运行

```bash
npm ci
npm run dev
```

验证静态发布产物：

```bash
npm run content:check
npm run lint
npm run build
npm run preview
```

`preview` 使用 `serve out -l 4173`，不使用与静态导出不兼容的 `next start`。

## 内容更新

个人内容集中在 `content/`，填写方法见 [CONTENT_GUIDE.md](./CONTENT_GUIDE.md)。默认模板故意保留姓名、邮箱和个人贡献空缺，因此 `npm run content:check:deploy` 会失败，避免未完成内容意外上线。

本次仓库没有生成 `public/resume.pdf`。只有加入真实 PDF 并启用 `resumeDownloadEnabled` 后，页面才显示下载按钮。

## GitHub Pages 部署

1. 创建 GitHub 仓库并把当前分支合并到 `main`。
2. 在仓库 `Settings → Pages` 中选择 `GitHub Actions`。
3. 先按 `CONTENT_GUIDE.md` 补完所有上线前必填项。
4. 推送 `main`；`.github/workflows/deploy-pages.yml` 会运行 `npm ci`、正式内容检查、lint、静态构建并部署 `out/`。

`next.config.ts` 会读取 GitHub Actions 的 `GITHUB_REPOSITORY`：

- `username.github.io` 仓库使用根路径。
- 普通仓库使用 `/repo-name` 作为 `basePath` 和资源前缀。
- 本地开发不添加前缀。

## 质量命令

```bash
npm test
npm run test:e2e
npm run content:check
npm run content:check:deploy
npm run lint
npm run build
```

`npm run test:e2e` 会先构建，再让 Playwright 用静态服务器打开 `out/`，测试招聘者主流程、稳定详情 URL、浏览器刷新与后退、联系方式和五张视觉检查截图。

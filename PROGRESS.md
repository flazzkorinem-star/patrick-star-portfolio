# 项目进度

## 已完成

- Next.js App Router、TypeScript strict、静态导出与 trailing slash。
- 首页 Hero、Selected Work、About、Contact。
- 四个公开项目与稳定详情路由。
- SafeCapitAI 团队项目标识。
- 正式、可打印的 Resume 页面。
- 集中内容文件与空值隐藏规则。
- 原创海星吉祥物和缺图 fallback。
- 本地与部署两级内容检查及单元测试。
- GitHub Pages 工作流与双仓库路径兼容。
- 中文内容指南、素材目录和 PDF 说明。

## 验证完成

- `npm run content:check`、`npm test`、`npm run lint`、`npm run build` 全部通过。
- Playwright 针对静态 `out/` 的招聘者主流程通过，浏览器控制台无错误或警告。
- 390×844、820×1180、1440×900 无横向溢出；桌面和移动关键求职信息均在首屏内。
- 五张截图已生成并逐张打开检查，Resume 打印视图符合白底、深字、无导航、无装饰和不截断要求。
- `content:check:deploy` 以退出码 1 正确拒绝默认模板，共列出 12 项上线前问题。
- 普通项目仓库的 `/repo-name` 路径构建通过，生成链接与静态资源前缀正确。
- 两轮集中检查与修复完成：修复项目截图 sticky 拼接、RSC 预取 404、favicon 404 与 Windows 测试服务器回收问题。

## 上线前由用户完成

- 替换姓名、职业定位、简介、所在地、求职状态和邮箱模板值。
- 为四个公开项目填写真实 `role` 与 `contributions`。
- 按真实经历补充 Resume 的经历、教育、技能等内容。
- 如需下载按钮，放入真实 `public/resume.pdf` 后开启开关。

## 当前状态

代码与工程交付完成，可本地完整预览；由于真实个人信息、四个项目的角色与贡献仍为空，正式部署检查会继续阻止上线。这是预期的诚信保护，不是构建故障。

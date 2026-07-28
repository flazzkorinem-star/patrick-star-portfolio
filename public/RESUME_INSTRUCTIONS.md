# 简历 PDF 添加说明

当前网站只提供可打印的 `/resume/` 页面，下载按钮默认关闭，也没有创建占位 PDF。

要启用真实简历下载：

1. 把最终版简历命名为 `resume.pdf`，放到 `public/resume.pdf`。
2. 打开 `content/profile.ts`。
3. 保持 `resumePdfPath: "/resume.pdf"`。
4. 把 `resumeDownloadEnabled` 改为 `true`。
5. 运行 `npm run content:check:deploy` 和 `npm run build`。

检查脚本会在下载开关开启但文件不存在时阻止构建发布。请勿放入空文件或测试 PDF。

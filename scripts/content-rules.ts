import fs from "node:fs";
import path from "node:path";
import type { Profile, Project, ResumeContent, SiteContent } from "@/content/types";

type ValidationInput = {
  profile: Profile;
  projects: Project[];
  resume: ResumeContent;
  site: SiteContent;
  deploy: boolean;
};

const forbiddenPublicCopy = /TODO|TBD|在这里填写/i;
const validSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isValidWebUrl(value: string) {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function publicProjectText(project: Project) {
  return JSON.stringify(project, (key, value) => (key === "editorNotes" ? undefined : value));
}

export function validateContent({ profile, projects, resume, site, deploy }: ValidationInput) {
  const errors: string[] = [];
  const slugs = new Set<string>();

  for (const project of projects) {
    if (slugs.has(project.slug)) errors.push(`项目 slug 重复：${project.slug}`);
    slugs.add(project.slug);

    if (!validSlug.test(project.slug)) errors.push(`项目 slug 非法：${project.slug}`);
    if (project.published && (!project.title || !project.oneLiner || !project.summary)) {
      errors.push(`公开项目 ${project.slug} 缺少 title、oneLiner 或 summary`);
    }
    if (project.published && forbiddenPublicCopy.test(publicProjectText(project))) {
      errors.push(`公开项目 ${project.slug} 包含编辑提示词`);
    }
    for (const [label, value] of Object.entries(project.links)) {
      if (!isValidWebUrl(value)) errors.push(`项目 ${project.slug} 的 ${label} URL 非法`);
    }
  }

  for (const [label, value] of [
    ["LinkedIn", profile.linkedin],
    ["GitHub", profile.github],
    ...profile.otherLinks.map((link) => [link.label, link.url]),
  ]) {
    if (!isValidWebUrl(value)) errors.push(`${label} URL 非法`);
  }

  if (profile.resumeDownloadEnabled) {
    const pdfPath = path.join(process.cwd(), "public", profile.resumePdfPath.replace(/^\//, ""));
    if (!fs.existsSync(pdfPath)) errors.push("已启用简历下载，但 public/resume.pdf 不存在");
  }

  if (deploy) {
    if (profile.name.trim() === "你的姓名") errors.push("姓名仍为模板值“你的姓名”");
    if (!profile.headline.trim() || profile.headline.includes("填写")) {
      errors.push("职业定位为空或仍包含模板提示");
    }
    if (profile.email.trim().toLowerCase() === "your@email.com") {
      errors.push("邮箱仍为模板值 your@email.com");
    }
    if ([profile.shortBio, ...profile.about].some((text) => text.includes("填写"))) {
      errors.push("shortBio 或 about 仍包含模板提示");
    }
    if (forbiddenPublicCopy.test(JSON.stringify([profile, resume, site]))) {
      errors.push("公开网站或简历文案包含禁用编辑提示词");
    }
    for (const project of projects.filter((item) => item.published)) {
      if (!project.role.trim()) errors.push(`公开项目 ${project.slug} 的 role 为空`);
      if (project.contributions.length === 0) {
        errors.push(`公开项目 ${project.slug} 的 contributions 为空数组`);
      }
    }
  }

  return errors;
}

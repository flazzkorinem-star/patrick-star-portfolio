import { describe, expect, it } from "vitest";
import { profile } from "@/content/profile";
import { failedExperimentTemplates, projects, unpublishedProjectTemplates } from "@/content/projects";
import { resume } from "@/content/resume";
import { site } from "@/content/site";
import { validateContent } from "@/scripts/content-rules";

describe("内容检查", () => {
  it("使用已确认的公开个人资料", () => {
    expect(profile).toMatchObject({
      name: "项尹录",
      role: "AI 应用与产品实践者",
      location: "温州",
      email: "filorezz@outlook.com",
      phone: "19732135562",
      github: "https://github.com/flazzkorinem-star",
      availability: "",
      linkedin: "",
    });
    expect(profile.headline).toBe("从真实问题出发，使用 AI、Agent 和快速原型，把想法做成能运行、能验证的产品和系统。");
    expect(site.title).toBe("派大星个人作品集");
  });

  it("默认模板通过本地内容检查", () => {
    expect(validateContent({ profile, projects, resume, site, deploy: false })).toEqual([]);
  });

  it("项目个人贡献未补充时仍被正式部署检查拒绝", () => {
    const errors = validateContent({ profile, projects, resume, site, deploy: true });

    expect(errors).toEqual(
      expect.arrayContaining([
        expect.stringContaining("role"),
        expect.stringContaining("contributions"),
      ]),
    );
    expect(errors.some((error) => /姓名|职业定位|邮箱/.test(error))).toBe(false);
  });

  it("重复 slug 会被拒绝", () => {
    const errors = validateContent({
      profile,
      projects: [projects[0], { ...projects[1], slug: projects[0].slug }],
      resume,
      site,
      deploy: false,
    });

    expect(errors).toContain(`项目 slug 重复：${projects[0].slug}`);
  });

  it("草稿模板数量固定且全部未发布", () => {
    expect(unpublishedProjectTemplates).toHaveLength(2);
    expect(failedExperimentTemplates).toHaveLength(3);
    expect([...unpublishedProjectTemplates, ...failedExperimentTemplates].every((item) => !item.published)).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { validateContent } from "@/scripts/content-rules";

describe("内容检查", () => {
  it("默认模板通过本地内容检查", () => {
    expect(validateContent({ profile, projects, deploy: false })).toEqual([]);
  });

  it("默认模板被正式部署检查拒绝", () => {
    const errors = validateContent({ profile, projects, deploy: true });

    expect(errors).toEqual(
      expect.arrayContaining([
        expect.stringContaining("姓名"),
        expect.stringContaining("职业定位"),
        expect.stringContaining("邮箱"),
        expect.stringContaining("role"),
        expect.stringContaining("contributions"),
      ]),
    );
  });

  it("重复 slug 会被拒绝", () => {
    const errors = validateContent({
      profile,
      projects: [projects[0], { ...projects[1], slug: projects[0].slug }],
      deploy: false,
    });

    expect(errors).toContain(`项目 slug 重复：${projects[0].slug}`);
  });
});

import { expect, test } from "@playwright/test";
import path from "node:path";

const screenshotDir = path.join("docs", "verification", "screenshots");

async function expectInsideViewport(locator: import("@playwright/test").Locator, viewportHeight: number) {
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();
  expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(viewportHeight);
}

test("招聘者主流程与静态路由可用", async ({ page }) => {
  const runtimeProblems: string[] = [];
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type())) runtimeProblems.push(message.text());
  });
  page.on("pageerror", (error) => runtimeProblems.push(error.message));

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("你的姓名");
  await expect(page.getByText("AI Product Manager / Product Builder", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Work", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Resume", exact: true }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Contact", exact: true }).first()).toBeVisible();
  await expectInsideViewport(page.getByRole("heading", { level: 1 }), 900);
  await expectInsideViewport(page.getByRole("link", { name: "View Selected Work" }), 900);
  await expectInsideViewport(page.getByRole("link", { name: "Contact", exact: true }).last(), 900);

  const projectTitles = await page.locator("[data-project-title]").allTextContents();
  expect(projectTitles).toEqual([
    "Veritas",
    "CC个人秘书团",
    "海星人类遗物馆",
    "SafeCapitAI",
  ]);
  await expect(page.locator("#failed-experiments")).toHaveCount(0);
  await expect(page.locator('a[href=""], a:not([href])')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  await page.locator(".skip-link").focus();
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.getByRole("heading", { level: 1 }).click();

  await page.screenshot({ path: path.join(screenshotDir, "home-desktop.png"), fullPage: false });
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("link", { name: "View Selected Work" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Resume", exact: true }).last()).toBeVisible();
  await expect(page.getByRole("link", { name: "Contact", exact: true }).last()).toBeVisible();
  for (const locator of [
    page.getByRole("heading", { level: 1 }),
    page.getByText("AI Product Manager / Product Builder", { exact: true }),
    page.getByText("填写一句明确的职业定位", { exact: true }),
    page.getByRole("link", { name: "View Selected Work" }),
    page.getByRole("link", { name: "Resume", exact: true }).last(),
    page.getByRole("link", { name: "Contact", exact: true }).last(),
  ]) await expectInsideViewport(locator, 844);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  await page.screenshot({ path: path.join(screenshotDir, "home-mobile.png"), fullPage: false });

  await page.getByRole("link", { name: "Resume", exact: true }).first().click();
  await expect(page).toHaveURL(/\/resume\/$/);
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.screenshot({ path: path.join(screenshotDir, "resume-screen.png"), fullPage: true });
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(255, 255, 255)");
  await page.screenshot({ path: path.join(screenshotDir, "resume-print.png"), fullPage: true });
  await page.emulateMedia({ media: "screen" });

  await page.goto("/");
  await page.getByRole("link", { name: /Veritas/ }).last().click();
  await expect(page).toHaveURL(/\/projects\/veritas\/$/);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Veritas");
  const renderedSections = await page.locator(".case-section-label").allTextContents();
  expect(renderedSections).toEqual(["Problem", "Product", "Features", "Technical Context"]);
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.screenshot({ path: path.join(screenshotDir, "project-veritas.png"), fullPage: false });
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);

  const email = page.getByRole("link", { name: /Email/i }).last();
  await expect(email).toHaveAttribute("href", /^mailto:/);
  await email.click({ noWaitAfter: true });

  for (const slug of ["veritas", "cc-personal-secretary-group", "starfish-human-museum", "safecapitai"]) {
    const response = await page.request.get(`/projects/${slug}/`);
    expect(response.ok()).toBe(true);
  }
  await page.goto("/projects/safecapitai/");
  const contextTop = await page.locator(".project-context").evaluate((element) => element.getBoundingClientRect().top);
  const featuresTop = await page.getByText("Features", { exact: true }).evaluate((element) => element.getBoundingClientRect().top);
  expect(contextTop).toBeLessThan(featuresTop);
  await expect(page.getByText("University Capstone Team Project", { exact: true })).toBeVisible();
  expect(runtimeProblems).toEqual([]);
});

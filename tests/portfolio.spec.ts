import { expect, test } from "@playwright/test";
import path from "node:path";

const screenshotDir = path.join("docs", "verification", "screenshots");

test("招聘者主流程与静态路由可用", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("你的姓名");
  await expect(page.getByText("AI Product Manager / Product Builder", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Work", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Resume", exact: true }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Contact", exact: true }).first()).toBeVisible();

  const projectTitles = await page.locator("[data-project-title]").allTextContents();
  expect(projectTitles).toEqual([
    "Veritas",
    "CC个人秘书团",
    "海星人类遗物馆",
    "SafeCapitAI",
  ]);
  await expect(page.locator("#failed-experiments")).toHaveCount(0);

  await page.screenshot({ path: path.join(screenshotDir, "home-desktop.png"), fullPage: false });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("link", { name: "View Selected Work" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Resume", exact: true }).last()).toBeVisible();
  await expect(page.getByRole("link", { name: "Contact", exact: true }).last()).toBeVisible();
  await page.screenshot({ path: path.join(screenshotDir, "home-mobile.png"), fullPage: false });

  await page.getByRole("link", { name: "Resume", exact: true }).first().click();
  await expect(page).toHaveURL(/\/resume\/$/);
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.screenshot({ path: path.join(screenshotDir, "resume-screen.png"), fullPage: true });
  await page.emulateMedia({ media: "print" });
  await page.screenshot({ path: path.join(screenshotDir, "resume-print.png"), fullPage: true });
  await page.emulateMedia({ media: "screen" });

  await page.goto("/");
  await page.getByRole("link", { name: /Veritas/ }).last().click();
  await expect(page).toHaveURL(/\/projects\/veritas\/$/);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Veritas");
  await page.screenshot({ path: path.join(screenshotDir, "project-veritas.png"), fullPage: true });
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);

  const email = page.getByRole("link", { name: /Email/i }).last();
  await expect(email).toHaveAttribute("href", /^mailto:/);
});

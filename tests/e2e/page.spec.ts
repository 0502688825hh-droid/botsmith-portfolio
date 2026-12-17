import { expect, test } from "@playwright/test";
import { ru } from "../../content/ru";
import { en } from "../../content/en";

test("ru page shows russian hero", async ({ page }) => {
  await page.goto("/ru/demos");
  await expect(page.locator("h1")).toHaveText(ru.hero.title);
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
});

test("en page shows english hero", async ({ page }) => {
  await page.goto("/en/demos");
  await expect(page.locator("h1")).toHaveText(en.hero.title);
});

test("unpublished cases are hidden, published are shown", async ({ page }) => {
  await page.goto("/en/demos");
  for (const c of en.cases.items) {
    const card = page.locator(`[data-case="${c.id}"]`);
    await expect(card).toHaveCount(c.published ? 1 : 0);
  }
});

test("all section anchors exist", async ({ page }) => {
  await page.goto("/ru/demos");
  for (const id of ["cases", "demos", "services", "process", "contact"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test("root redirects to a language", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/(ru|en)$/);
});

test("header stays pinned to the top after scrolling", async ({ page }) => {
  await page.goto("/en/demos");
  await page.mouse.wheel(0, 2500);
  await page.waitForTimeout(500);
  const box = await page.locator("header").boundingBox();
  expect(box?.y ?? 999).toBeLessThanOrEqual(1);
});

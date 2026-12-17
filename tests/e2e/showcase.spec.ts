import { expect, test } from "@playwright/test";

test("solutions filter and project estimate", async ({ page }) => {
  await page.goto("/ru/demos");
  const section = page.locator("#solutions");
  await expect(section).toBeVisible();
  await expect(section.getByText("Пример решения")).toHaveCount(8);
  await section.getByRole("button", { name: "Сайты" }).click();
  await expect(section.getByText("Салон красоты")).toHaveCount(0);
  await expect(section.getByText("Риелтор")).toBeVisible();
  await section.getByRole("button", { name: "Все", exact: true }).click();
  await expect(section.getByText("Салон красоты")).toBeVisible();
  const calc = page.locator("#estimate");
  const price = calc.locator("output");
  await expect(price).toContainText("$300");
  await calc.getByRole("checkbox", { name: "CRM" }).check();
  await expect(price).toContainText("$500");
  const href = await calc.getByRole("link").getAttribute("href");
  expect(new URL(href!).searchParams.get("text")).toContain("CRM");
});

test("regional quote, empty selection and reduced motion on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/demos");
  await expect(page.getByText("Booked! I’ll send a reminder.")).toBeVisible();
  const calc = page.locator("#estimate");
  await calc.getByRole("combobox").selectOption("2");
  await expect(calc.locator("output")).toContainText("CA$397");
  await calc.getByRole("checkbox", { name: "Bot" }).uncheck();
  await expect(calc.getByRole("link")).toHaveCount(0);
  await expect(calc.locator("output")).toContainText("Select a feature");
});

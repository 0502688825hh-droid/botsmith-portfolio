import { expect, test } from "@playwright/test";
import { en } from "../../content/en";

test("lead demo shows all steps and demo-mode note without Telegram env", async ({ page }) => {
  await page.goto("/en#demos");
  const card = page.locator('[data-demo="lead"]');
  await card.getByLabel(en.demos.lead.name).fill("Test");
  await card.getByLabel(en.demos.lead.contact).fill("@test");
  await card.getByLabel(en.demos.lead.task).fill("A booking bot");
  await card.getByRole("button", { name: en.demos.lead.submit }).click();
  const result = card.getByTestId("lead-result");
  for (const step of en.demos.lead.steps) await expect(result).toContainText(step);
  await expect(card.getByTestId("demo-mode")).toHaveText(en.demos.demoMode);
});

test("assistant answers a suggested question from the demo FAQ", async ({ page }) => {
  await page.goto("/ru#demos");
  const card = page.locator('[data-demo="assistant"]');
  await card.getByRole("button", { name: "Сколько стоит чистка?" }).click();
  await expect(card.locator('[data-from="bot"]')).toContainText("$60");
});

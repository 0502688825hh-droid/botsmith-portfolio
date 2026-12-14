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

test("booking demo: service → slot → name → confirmation with chosen data", async ({ page }) => {
  await page.goto("/en#demos");
  const card = page.locator('[data-demo="booking"]');
  const b = en.demos.booking;
  await card.locator("label", { hasText: b.services[1] }).click();
  await card.locator("label", { hasText: b.slots[2] }).click();
  await expect(card.getByRole("radio", { name: b.services[1] })).toBeChecked();
  await expect(card.getByRole("radio", { name: b.slots[2] })).toBeChecked();
  await card.getByLabel(b.name).fill("Maria");
  await card.getByRole("button", { name: b.confirm }).click();
  const done = card.getByTestId("booking-done");
  await expect(done).toContainText(b.done);
  await expect(done).toContainText(b.services[1]);
  await expect(done).toContainText(b.slots[2]);
  await expect(done).toContainText("Maria");
});

test("booking shows an error instead of a confirmation when rate-limited", async ({ page }) => {
  await page.route("**/api/demo-lead", (r) => r.fulfill({ status: 429, json: { ok: false, error: "rate_limited" } }));
  await page.goto("/en#demos");
  const card = page.locator('[data-demo="booking"]');
  const b = en.demos.booking;
  await card.locator("label", { hasText: b.services[0] }).click();
  await card.locator("label", { hasText: b.slots[0] }).click();
  await card.getByLabel(b.name).fill("Maria");
  await card.getByRole("button", { name: b.confirm }).click();
  await expect(card).toContainText(en.demos.lead.tooMany);
  await expect(card.getByTestId("booking-done")).toHaveCount(0);
});

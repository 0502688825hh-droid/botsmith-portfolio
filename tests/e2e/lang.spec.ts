import { expect, test } from "@playwright/test";

test("language switch keeps the section anchor", async ({ page }) => {
  await page.goto("/ru#demos");
  await page.getByTestId("lang-switch").click();
  await expect(page).toHaveURL(/\/en#demos$/, { timeout: 15_000 });
});

test("language switch without anchor goes to the other language root", async ({ page }) => {
  await page.goto("/en");
  await page.getByTestId("lang-switch").click();
  await expect(page).toHaveURL(/\/ru$/);
});

import { expect, test } from "@playwright/test";

test("switching languages replaces every case preview and loads it", async ({ page }) => {
  await page.goto("/ru/demos#cases");
  const images = page.locator("[data-case] img:visible");
  await expect(images).toHaveCount(3);
  const originals = await images.evaluateAll(nodes => nodes.map(n => n.getAttribute("src")));
  await page.getByTestId("lang-switch").click();
  await expect(page).toHaveURL(/\/en\/demos#cases$/);
  await expect(images).toHaveCount(3);
  for (const img of await images.all()) {
    await expect(img).toHaveAttribute("src", /-en\.svg/);
    await img.scrollIntoViewIfNeeded({ timeout: 10000 });
    await img.evaluate(node => (node as HTMLImageElement).decode());
  }
  await expect(page.locator("#services:visible")).toContainText("3D");
  await page.getByRole("link", { name: /^ru$/i }).click();
  await expect(page).toHaveURL(/\/ru\/demos#cases$/);
  await expect.poll(() => images.evaluateAll(nodes => nodes.map(n => n.getAttribute("src")))).toEqual(originals);
});

test("language switch keeps the section anchor", async ({ page }) => {
  await page.goto("/ru/demos#demos");
  await page.getByTestId("lang-switch").click();
  await expect(page).toHaveURL(/\/en\/demos#demos$/, { timeout: 15_000 });
});

test("language switch without anchor goes to the other language root", async ({ page }) => {
  await page.goto("/en/demos");
  await page.getByTestId("lang-switch").click();
  await expect(page).toHaveURL(/\/ru\/demos$/);
});

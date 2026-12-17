import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

for (const lang of ["ru", "en"]) {
  test(`no horizontal scroll at 390px on /${lang}`, async ({ page }) => {
    await page.goto(`/${lang}/demos`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

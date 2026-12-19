import { expect, test } from "@playwright/test";

test("contacts are filled in (not TODO)", async ({ page }) => {
  await page.goto("/en/demos#contact");
  await expect(page.getByTestId("contact-telegram")).toHaveAttribute("href", "https://t.me/ermakmikle");
  await expect(page.getByTestId("contact-email")).toHaveAttribute("href", "mailto:mikhail@botsmithstudio.com");
});

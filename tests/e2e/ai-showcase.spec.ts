import { expect, test } from "@playwright/test";
import { ru } from "../../content/ru";
import { en } from "../../content/en";
import { ROLES, MAX_USER_TURNS } from "../../content/roles";

test("role chat: switch business and tone, suggestion and typed message get replies", async ({ page }) => {
  await page.goto("/ru/demos#chat");
  const chat = page.getByTestId("role-chat");
  await chat.getByRole("button", { name: ru.roleChat.roles[1] }).click();
  await chat.getByRole("button", { name: ru.roleChat.tones[1] }).click();
  await expect(chat.getByTestId("role-business")).toHaveText(ROLES[1].business.ru);
  await expect(chat.locator('[data-from="bot"]').first()).toContainText(ROLES[1].greet.ru[1]);

  await chat.getByRole("button", { name: "Стучит подвеска" }).click();
  await expect(chat.locator('[data-from="bot"]')).toHaveCount(2);
  await expect(chat.locator('[data-from="bot"]').last()).toContainText("Само не пройдёт");
  await expect(chat.locator('[data-from="bot"]').last()).toContainText(ru.roleChat.scripted);

  await chat.getByLabel(ru.roleChat.placeholder).fill("а шины сколько поменять?");
  await chat.getByRole("button", { name: ru.roleChat.send }).click();
  await expect(chat.locator('[data-from="bot"]').last()).toContainText("2 000 ₽");

  await chat.getByRole("button", { name: ru.roleChat.reset }).click();
  await expect(chat.locator('[data-from="user"]')).toHaveCount(0);
});

test("role chat stops after the message limit", async ({ page }) => {
  await page.goto("/en/demos#chat");
  const chat = page.getByTestId("role-chat");
  await chat.getByRole("button", { name: en.roleChat.tones[2] }).click();
  const input = chat.getByLabel(en.roleChat.placeholder);
  for (let i = 1; i <= MAX_USER_TURNS; i++) {
    await input.fill(`question ${i}`);
    await input.press("Enter");
    await expect(chat.locator('[data-from="bot"]')).toHaveCount(i + 1);
  }
  await expect(chat.getByTestId("role-limit")).toHaveText(en.roleChat.limit);
  await expect(chat.getByLabel(en.roleChat.placeholder)).toHaveCount(0);
});

test("infrastructure diagram and AI catalog with Telegram links", async ({ page }) => {
  await page.goto("/ru/demos");
  await expect(page.getByTestId("infra-diagram")).toBeVisible();
  for (const col of ru.infra.columns) await expect(page.getByTestId("infra-diagram")).toContainText(col.title);
  const cards = page.getByTestId("ai-service");
  await expect(cards).toHaveCount(ru.aiCatalog.items.length);
  await expect(cards.nth(2)).toContainText("$150");
  await expect(cards.nth(2)).toContainText("₽");
  const href = await cards.nth(2).getByRole("link", { name: ru.aiCatalog.discuss }).getAttribute("href");
  expect(new URL(href!).searchParams.get("text")).toContain(ru.aiCatalog.items[2].title);
});

test("hero has a 3D canvas on desktop", async ({ page }) => {
  await page.goto("/en/demos");
  await expect(page.getByTestId("hero-3d")).toBeAttached({ timeout: 15_000 });
});

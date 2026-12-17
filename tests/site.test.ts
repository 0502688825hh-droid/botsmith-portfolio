import { describe, expect, it } from "vitest";
import { en } from "@/content/site/en";
import { ru } from "@/content/site/ru";
import { renderSitePage, SITE_LANGS, SITE_SLUGS } from "@/lib/site/render";

describe("new site", () => {
  it("ru and en dictionaries have the same keys", () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(ru).sort());
  });

  it("en has no Russian text", () => {
    const bad = Object.entries(en).filter(([, v]) => /[А-Яа-яЁё]/.test(v));
    expect(bad).toEqual([]);
  });

  it("has home, catalog and 27 solution pages", () => {
    expect(SITE_SLUGS).toContain("resheniya");
    expect(SITE_SLUGS.length).toBe(28);
  });

  for (const lang of SITE_LANGS) {
    it(`renders every page in ${lang} with SEO tags and no placeholders`, () => {
      for (const page of ["home", ...SITE_SLUGS]) {
        const html = renderSitePage(page, lang);
        expect(html, page).not.toMatch(/\{\{/);
        expect(html).toContain(`<html lang="${lang}"`);
        expect(html.match(/<h1[\s>]/g)?.length, page).toBe(1);
        expect(html).toMatch(/<link rel="canonical" href="https:\/\/[^"]+\/(ru|en)/);
        expect(html).toContain('hreflang="x-default"');
        expect(html).toContain('type="application/ld+json"');
        for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
      }
    });
  }

  it("home text is in the server HTML", () => {
    expect(renderSitePage("home", "ru")).toContain("Telegram-боты, ИИ-ассистенты и сайты для бизнеса");
    expect(renderSitePage("home", "en")).toContain("Telegram bots, AI assistants, and websites for business");
  });
});

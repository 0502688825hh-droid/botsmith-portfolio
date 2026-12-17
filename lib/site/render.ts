import { en } from "@/content/site/en";
import { ru } from "@/content/site/ru";
import { SITE_ORIGIN } from "./config";
import { PAGES } from "./pages.gen";

export type SiteLang = "ru" | "en";
export const SITE_LANGS: readonly SiteLang[] = ["ru", "en"];
export const isSiteLang = (v: string): v is SiteLang => v === "ru" || v === "en";

/** Slugs of the 27 solution pages plus the catalog (without home and 404). */
export const SITE_SLUGS = Object.keys(PAGES).filter((s) => s !== "home" && s !== "404");

const DICTS: Record<SiteLang, Record<string, string>> = { ru, en };

const escHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s: string) => escHtml(s).replace(/"/g, "&quot;");
const escJson = (s: string) => JSON.stringify(s).slice(1, -1).replace(/</g, "\\u003c");

function hreflang(path: string) {
  const p = path ? "/" + path : "";
  return (
    `<link rel="alternate" hreflang="ru" href="${SITE_ORIGIN}/ru${p}">` +
    `<link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/en${p}">` +
    `<link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/ru${p}">`
  );
}

/** Full HTML document of a page of the new site, texts filled from the dictionary. */
export function renderSitePage(page: string, lang: SiteLang): string {
  const tpl = PAGES[page];
  if (!tpl) throw new Error(`Unknown page: ${page}`);
  const dict = DICTS[lang];
  const path = page === "home" || page === "404" ? "" : page;
  return tpl
    .replace(/\{\{(h|a|j|ja):([^}]+)\}\}/g, (_, kind: string, key: string) => {
      const text = dict[key];
      if (text === undefined) throw new Error(`Missing text ${lang}:${key}`);
      if (kind === "h") return escHtml(text);
      if (kind === "a") return escAttr(text);
      if (kind === "j") return escJson(text);
      return escAttr(escJson(text)); // JSON inside an attribute
    })
    .replace(/\{\{HREFLANG\}\}/g, hreflang(path))
    .replace(/\{\{O\}\}/g, SITE_ORIGIN)
    .replace(/\{\{L\}\}/g, lang)
    .replace(/\{\{LANG\}\}/g, lang)
    .replace(/\{\{LOC\}\}/g, lang === "ru" ? "ru_RU" : "en_US");
}

export function htmlResponse(html: string, status = 200) {
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8" } });
}

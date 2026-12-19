import { en } from "@/content/site/en";
import { ru } from "@/content/site/ru";
import { vi } from "@/content/site/vi";
import { de } from "@/content/site/de";
import { es } from "@/content/site/es";
import LANGS_CFG from "@/content/site/langs.json";
import { SITE_ORIGIN } from "./config";
import { PAGES } from "./pages.gen";

// Коды подтверждения владения сайтом (Google Search Console, Яндекс.Вебмастер). Публичные, не секрет.
const VERIFY = '<meta name="google-site-verification" content="1tJTq1oU_HZJvTg9HmnN2bJZ4K8OsDnyLi6U8jKxlek"><meta name="yandex-verification" content="6531edd22602deb8">';

/** Языки включаются в content/site/langs.json ("ready"), когда перевод готов. */
export type SiteLang = "ru" | "en" | "vi" | "de" | "es";
export const SITE_LANGS = LANGS_CFG.ready as readonly SiteLang[];
export const isSiteLang = (v: string): v is SiteLang => (SITE_LANGS as readonly string[]).includes(v);
const LOC = LANGS_CFG.all as Record<string, { name: string; loc: string }>;

/** Slugs of the 27 solution pages plus the catalog (without home and 404). */
export const SITE_SLUGS = Object.keys(PAGES).filter((s) => s !== "home" && s !== "404");

const DICTS: Record<SiteLang, Record<string, string>> = { ru, en, vi, de, es };

const escHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s: string) => escHtml(s).replace(/"/g, "&quot;");
const escJson = (s: string) => JSON.stringify(s).slice(1, -1).replace(/</g, "\\u003c");

function hreflang(path: string) {
  const p = path ? "/" + path : "";
  return (
    SITE_LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE_ORIGIN}/${l}${p}">`).join("") +
    `<link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/en${p}">`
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
    .replace(/\{\{LOC\}\}/g, LOC[lang].loc)
    // Блок про 152-ФЗ и хранение данных в РФ нужен только русской версии
    .replace(/<section class="band" id="safe"[\s\S]*?<\/section>\n?/, (m) => (lang === "ru" ? m : ""))
    .replace('<meta charset="utf-8">', '<meta charset="utf-8">' + VERIFY);
}

export function htmlResponse(html: string, status = 200) {
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8" } });
}

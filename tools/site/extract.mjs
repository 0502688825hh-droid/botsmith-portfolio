// Одноразовый перенос эталона docs/new-design/site в проект.
// Читает HTML, заменяет русские тексты на метки {{h:ключ}} и пишет:
//   lib/site/pages.gen.ts  — разметка страниц с метками
//   content/site/ru.ts      — словарь текстов (если ещё нет или с --force)
// Запуск: node tools/site/extract.mjs [--force]
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const SRC = path.join(ROOT, "docs/new-design/site");
const ORIGIN = "https://botsmith-portfolio.vercel.app";
const CYR = /[А-Яа-яЁё]/;

const files = fs.readdirSync(SRC).filter((f) => f.endsWith(".html"));
const slugOf = (f) => (f === "index.html" ? "home" : f.replace(/\.html$/, ""));
const PAGE_SLUGS = new Set(files.map((f) => f.replace(/\.html$/, "")).filter((s) => s !== "index"));

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&amp;/g, "&");

// Pass 1 collects every text so repeated ones become shared keys.
const seen = new Map(); // text -> Set(page)
const note = (page, t) => {
  if (!seen.has(t)) seen.set(t, new Set());
  seen.get(t).add(page);
};

function urlFix(v) {
  // absolute links to the old domain
  if (v.startsWith(ORIGIN)) {
    const rest = v.slice(ORIGIN.length);
    if (rest.startsWith("/img/")) return "{{O}}/nd" + rest;
    if (rest === "/" || rest === "") return "{{O}}/{{L}}";
    if (rest.startsWith("/#")) return "{{O}}/{{L}}" + rest.slice(1);
    return "{{O}}/{{L}}" + rest;
  }
  if (/^(https?:|mailto:|tel:|#|data:)/.test(v)) return v;
  if (v === "/") return "/{{L}}";
  if (/\.(js)$/.test(v)) return v === "three.min.js" ? "/nd/three.min.js" : "/nd/{{L}}/" + v;
  if (/\.(css|svg|png|jpg|webp|woff2|txt)$/.test(v) || v.startsWith("img/") || v.startsWith("fonts/")) return "/nd/" + v;
  const slug = v.replace(/\.html$/, "");
  if (PAGE_SLUGS.has(slug)) return "/{{L}}/" + slug;
  if (slug === "index") return "/{{L}}";
  throw new Error("Unknown link: " + v);
}

function walkJson(v, fn) {
  if (typeof v === "string") return fn(v);
  if (Array.isArray(v)) return v.map((x) => walkJson(x, fn));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walkJson(x, fn)]));
  return v;
}

const TOKEN = /<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<[^>]+>|[^<]+/g;
const ATTR = /([^\s=\/>]+)(?:=("([^"]*)"|'([^']*)'|([^\s>]+)))?/g;

function convert(page, html, mark) {
  let out = "";
  for (const [tok] of html.matchAll(TOKEN)) {
    if (tok.startsWith("<!--")) continue;
    if (tok.startsWith("<style")) {
      out += tok.replace(/url\((['"]?)(fonts\/|img\/)/g, "url($1/nd/$2");
      continue;
    }
    if (tok.startsWith("<script")) {
      const m = tok.match(/^(<script\b[^>]*>)([\s\S]*?)(<\/script>)$/);
      if (/application\/ld\+json/.test(m[1])) {
        const data = JSON.parse(m[2]);
        const fixed = walkJson(data, (s) => {
          if (s.startsWith(ORIGIN)) return urlFix(s);
          if (s === "ru" ) return "{{LANG}}";
          if (CYR.test(s)) return mark(page, s, "j");
          return s;
        });
        out += m[1] + JSON.stringify(fixed) + m[3];
      } else {
        out += tok.replace(/src="([^"]+)"/, (_, v) => `src="${urlFix(v)}"`);
      }
      continue;
    }
    if (tok.startsWith("<")) {
      if (/^<meta\s+name="claude:search"/.test(tok)) continue;
      const m = tok.match(/^<\/?[a-zA-Z0-9-]+/);
      if (!m || tok.startsWith("</") || tok.startsWith("<!")) {
        out += tok;
        continue;
      }
      const tag = m[0];
      const attrsSrc = tok.slice(tag.length, tok.endsWith("/>") ? -2 : -1);
      let res = tag;
      for (const a of attrsSrc.matchAll(ATTR)) {
        const name = a[1];
        if (a[2] === undefined) {
          res += " " + name;
          continue;
        }
        const raw = a[3] ?? a[4] ?? a[5] ?? "";
        let val = decode(raw);
        if (name === "href" || name === "src") val = urlFix(val);
        else if (name === "content" && val.startsWith(ORIGIN)) val = urlFix(val);
        else if (tag === "<html" && name === "lang") val = "{{LANG}}";
        else if (name === "content" && val === "ru_RU") val = "{{LOC}}";
        else if (name === "data-chat" && val.trim().startsWith("{")) {
          const data = walkJson(JSON.parse(val), (s) => (CYR.test(s) ? mark(page, s, "ja") : s));
          res += ` ${name}="${JSON.stringify(data).replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`;
          continue;
        } else if (CYR.test(val)) {
          res += ` ${name}="${mark(page, val, "a")}"`;
          continue;
        }
        res += ` ${name}="${val.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`;
      }
      res += tok.endsWith("/>") ? "/>" : ">";
      if (tag === "<link" && /rel="canonical"/.test(res)) res += "{{HREFLANG}}";
      out += res;
      continue;
    }
    // text
    if (!CYR.test(tok)) {
      out += tok;
      continue;
    }
    const lead = tok.match(/^\s*/)[0];
    const trail = tok.match(/\s*$/)[0];
    const core = decode(tok.trim());
    out += lead + mark(page, core, "h") + trail;
  }
  return out;
}

// pass 1
for (const f of files) convert(slugOf(f), fs.readFileSync(path.join(SRC, f), "utf8"), (p, t) => (note(p, t), "x"));

// pass 2: assign keys
const keyOf = new Map();
const dict = []; // [group, key, text]
const counters = {};
const mark = (page, t) => {
  if (!keyOf.has(t)) {
    const group = seen.get(t).size > 1 ? "c" : page;
    counters[group] = (counters[group] ?? 0) + 1;
    const key = `${group}.${counters[group]}`;
    keyOf.set(t, key);
    dict.push([group, key, t]);
  }
  return keyOf.get(t);
};
const pages = {};
for (const f of files) {
  const slug = slugOf(f);
  pages[slug] = convert(slug, fs.readFileSync(path.join(SRC, f), "utf8"), (p, t, kind) => `{{${kind}:${mark(p, t)}}}`);
}

// write templates
const gen =
  "// Сгенерировано tools/site/extract.mjs из docs/new-design/site. Тексты в content/site/*.ts.\n" +
  "export const PAGES: Record<string, string> = " +
  JSON.stringify(pages, null, 1) +
  ";\n";
fs.mkdirSync(path.join(ROOT, "lib/site"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "lib/site/pages.gen.ts"), gen);

// write dictionary
const dictFile = path.join(ROOT, "content/site/ru.ts");
if (!fs.existsSync(dictFile) || process.argv.includes("--force")) {
  fs.mkdirSync(path.dirname(dictFile), { recursive: true });
  let s = "// Тексты нового сайта (RU). Ключи: c.* общие, остальные по странице.\nexport const ru: Record<string, string> = {\n";
  let last = "";
  const order = [...dict].sort((a, b) => (a[0] === "c" ? 0 : 1) - (b[0] === "c" ? 0 : 1));
  for (const [g, k, t] of order) {
    if (g !== last) s += `\n  // ${g === "c" ? "общие" : g}\n`;
    last = g;
    s += `  ${JSON.stringify(k)}: ${JSON.stringify(t)},\n`;
  }
  s += "};\n";
  fs.writeFileSync(dictFile, s);
}
console.log("pages", Object.keys(pages).length, "texts", dict.length, "chars", dict.reduce((a, d) => a + d[2].length, 0));

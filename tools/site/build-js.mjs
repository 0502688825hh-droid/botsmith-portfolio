// Готовит скрипты эталона для сайта: public/nd/ru/*.js (как в эталоне)
// и public/nd/en/*.js (с заменами из content/site/js-en.json).
// Запуск: node tools/site/build-js.mjs  (или npm run site:js)
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const SRC = path.join(ROOT, "docs/new-design/site");
const pairs = JSON.parse(fs.readFileSync(path.join(ROOT, "content/site/js-en.json"), "utf8"));
const FILES = ["chat.js", "ui.js", "home.js"];
const fixPaths = (s) => s.replace("'three.min.js'", "'/nd/three.min.js'").replace(/от \$(300|400)\b/g, (_, v) => "от $" + { 300: 100, 400: 110 }[v]);

let missing = 0;
for (const f of FILES) {
  const src = fixPaths(fs.readFileSync(path.join(SRC, f), "utf8"));
  fs.mkdirSync(path.join(ROOT, "public/nd/ru"), { recursive: true });
  fs.mkdirSync(path.join(ROOT, "public/nd/en"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "public/nd/ru", f), src);
  let en = src;
  for (const [from, to] of (pairs[f] ?? []).filter((p) => p[1]).sort((a, b) => b[0].length - a[0].length)) {
    if (!en.includes(from)) {
      console.error(`[${f}] not found: ${from.slice(0, 80)}`);
      missing++;
      continue;
    }
    const safe = /['"`]/.test(from) ? to : to.replace(/'/g, "\u2019").replace(/"([^"]*)"/g, "\u201c$1\u201d").replace(/"/g, "\u201d");
    en = en.split(from).join(safe);
  }
  fs.writeFileSync(path.join(ROOT, "public/nd/en", f), en);
  const left = (en.match(/[А-Яа-яЁё]+/g) ?? []).length;
  console.log(`${f}: ${(pairs[f] ?? []).length} replacements, cyrillic words left in en: ${left}`);
}
if (missing) process.exit(1);

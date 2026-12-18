// Готовит скрипты эталона для сайта: public/nd/ru/*.js (как в эталоне)
// и public/nd/en/*.js (с заменами из content/site/js-en.json).
// Запуск: node tools/site/build-js.mjs  (или npm run site:js)
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const SRC = path.join(ROOT, "docs/new-design/site");
const CFG = JSON.parse(fs.readFileSync(path.join(ROOT, "content/site/langs.json"), "utf8"));
// другие языки: content/site/js-<язык>.json, собираются только готовые (langs.json → ready)
const OTHER = CFG.ready.filter((l) => l !== "ru");
const PAIRS = Object.fromEntries(OTHER.map((l) => [l, JSON.parse(fs.readFileSync(path.join(ROOT, `content/site/js-${l}.json`), "utf8"))]));
const SWITCH = JSON.stringify(CFG.ready.map((l) => [l, CFG.all[l].name]));
let missing = 0;
const ruPairs = JSON.parse(fs.readFileSync(path.join(ROOT, "content/site/js-ru.json"), "utf8"));
const FILES = ["chat.js", "ui.js", "home.js"];
const fixPaths = (s) => s.replace("'three.min.js'", "'/nd/three.min.js'").replace(/от \$(300|400)\b/g, (_, v) => "от $" + { 300: 100, 400: 110 }[v]);

for (const f of FILES) {
  let src = fixPaths(fs.readFileSync(path.join(SRC, f), "utf8"));
  // правки русских текстов (весь спектр услуг), длинные первыми
  for (const [from, to] of (ruPairs[f] ?? []).slice().sort((a, b) => b[0].length - a[0].length)) {
    if (!src.includes(from)) { console.error(`[${f}] ru not found: ${from.slice(0, 80)}`); missing++; continue; }
    src = src.split(from).join(`\u0000${ruPairs[f].findIndex((p) => p[0] === from)}\u0000`);
  }
  src = src.replace(/\u0000(\d+)\u0000/g, (_, i) => ruPairs[f][i][1]).split("'__LANGS__'").join(SWITCH);
  fs.mkdirSync(path.join(ROOT, "public/nd/ru"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "public/nd/ru", f), src);
  for (const L of OTHER) {
  const pairs = PAIRS[L];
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
  fs.mkdirSync(path.join(ROOT, "public/nd", L), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "public/nd", L, f), en);
  const left = (en.match(/[А-Яа-яЁё]+/g) ?? []).length;
  console.log(`${L}/${f}: ${(pairs[f] ?? []).length} replacements, cyrillic words left: ${left}`);
  }
}
if (missing) process.exit(1);

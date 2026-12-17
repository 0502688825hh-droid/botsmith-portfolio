// Сверка нового сайта с эталоном: скриншоты на 390/720/1440 и доля отличающихся пикселей.
// Эталон: python -m http.server 3300 --directory docs/new-design/site
// Сайт:   npm run dev -- --port 3200
// Запуск: node tools/site/compare.mjs [out-dir]
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const REF = process.env.REF ?? "http://localhost:3300";
const NEW = process.env.NEW ?? "http://localhost:3200";
const OUT = path.resolve(process.argv[2] ?? "test-results/compare");
const PAGES = [
  ["home", "/", "/ru"],
  ["avtoservis", "/bot-dlya-avtoservisa.html", "/ru/bot-dlya-avtoservisa"],
  ["ii-sotrudniki", "/ii-sotrudniki.html", "/ru/ii-sotrudniki"],
  ["resheniya", "/resheniya.html", "/ru/resheniya"],
];
const WIDTHS = [390, 720, 1440];
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const errors = [];

async function shot(url, width) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(`${url}: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && errors.push(`${url}: ${m.text()}`));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "#stage,#gl,canvas{visibility:hidden!important} *{caret-color:transparent!important}" });
  await page.waitForTimeout(600);
  const buf = await page.screenshot({ fullPage: true });
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  await ctx.close();
  return { buf, height };
}

const diffPage = await (await browser.newContext()).newPage();
async function diff(a, b) {
  return diffPage.evaluate(
    async ([a, b]) => {
      const load = (s) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = "data:image/png;base64," + s; });
      const [A, B] = await Promise.all([load(a), load(b)]);
      const w = Math.min(A.width, B.width), h = Math.min(A.height, B.height);
      const px = (img) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.drawImage(img, 0, 0); return x.getImageData(0, 0, w, h).data; };
      const da = px(A), db = px(B);
      let bad = 0;
      for (let i = 0; i < da.length; i += 4) if (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]) > 60) bad++;
      return bad / (w * h);
    },
    [a.toString("base64"), b.toString("base64")],
  );
}

for (const [name, ref, neu] of PAGES) {
  for (const w of WIDTHS) {
    const r = await shot(REF + ref, w);
    const n = await shot(NEW + neu, w);
    fs.writeFileSync(path.join(OUT, `${name}-${w}-ref.png`), r.buf);
    fs.writeFileSync(path.join(OUT, `${name}-${w}-new.png`), n.buf);
    const d = await diff(r.buf, n.buf);
    console.log(`${name.padEnd(14)} ${String(w).padEnd(5)} height ref ${r.height} new ${n.height}  diff ${(d * 100).toFixed(2)}%`);
  }
}
await browser.close();
const uniq = [...new Set(errors)];
console.log(uniq.length ? "ERRORS:\n" + uniq.join("\n") : "no console errors");

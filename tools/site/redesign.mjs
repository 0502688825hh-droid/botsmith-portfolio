// Главная под весь спектр: 4 сцены «как это работает» с лентой на прокрутке, короче первый экран,
// убраны перегруженные блоки, FAQ из 6 вопросов. Запуск после services.mjs: node tools/site/redesign.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const f = (p) => path.join(ROOT, p);
const ru = {}, en = {};
const set = (k, r, e) => { ru[k] = r; en[k] = e; };

// сцены: [цвет, тег, заголовок, 3 шага [ru,en], устройство, лента [ru,en]]
const S = [
  [215, ["Сайт + CRM", "Website + CRM"], ["Заявка с сайта сама попадает в CRM и к менеджеру", "A website lead lands in CRM and with your manager on its own"],
    [["Клиент оставляет заявку на сайте", "A customer fills in the form on your site"], ["Сделка сама появляется в CRM", "A deal appears in CRM by itself"], ["Менеджеру приходит сообщение в Telegram", "Your manager gets a Telegram message"]],
    "web", [["Новая заявка: Ольга, кухня на заказ", "New lead: Olga, custom kitchen"], ["CRM: сделка создана, этап «Новая»", "CRM: deal created, stage “New”"], ["Telegram: позвонить до 15:00", "Telegram: call before 3 PM"], ["Ответ клиенту за 2 минуты", "Reply sent in 2 minutes"], ["Отчёт за день: 14 заявок", "Daily report: 14 leads"]]],
  [330, ["Маркетплейсы", "Marketplaces"], ["Отзывы, цены и остатки на WB и Ozon без ручной работы", "Reviews, prices and stock on WB and Ozon without manual work"],
    [["ИИ отвечает на отзывы по вашим правилам", "AI replies to reviews by your rules"], ["Цены подстраиваются под конкурентов", "Prices follow competitors"], ["Утром сводка: что сделать сегодня", "A morning summary: what to do today"]],
    "phone", [["★★★★★ «Всё пришло быстро»", "★★★★★ “Arrived fast”"], ["ИИ: Спасибо! Ждём снова", "AI: Thank you! Come again"], ["Цена −3%: конкурент дешевле", "Price −3%: competitor cheaper"], ["Остаток: заказать 40 шт.", "Stock: reorder 40 pcs"], ["Сводка: прибыль за день", "Summary: daily profit"]]],
  [150, ["Финансы и документы", "Finance and documents"], ["Счёт, оплата и акт без бухгалтера в переписке", "Invoice, payment and act without chasing your accountant"],
    [["Счёт формируется из сделки", "The invoice is built from the deal"], ["Оплата отмечается сама", "Payment is marked automatically"], ["Акт и отчёт уходят клиенту", "The act and report go to the customer"]],
    "tab", [["Счёт №214 — $1 200", "Invoice #214 — $1,200"], ["Отправлен клиенту в Telegram", "Sent to the customer in Telegram"], ["Оплачено ✓", "Paid ✓"], ["Акт подписан", "Act signed"], ["Финотчёт за месяц готов", "Monthly finance report ready"]]],
  [265, ["Поиск клиентов", "Finding customers"], ["Новые заказы сами находят вас каждый день", "New orders find you every day"],
    [["Радар следит за чатами, форумами и сайтами", "A radar watches chats, forums and sites"], ["ИИ убирает спам и оставляет живые заказы", "AI drops spam and keeps real orders"], ["Вы получаете заказ и шаблон ответа", "You get the order and a reply template"]],
    "phone", [["Ищут: сайт для клиники", "Wanted: a website for a clinic"], ["Бюджет подходит ✓", "Budget fits ✓"], ["Ищут: бот для записи", "Wanted: a booking bot"], ["Нужна CRM в отдел продаж", "Need a CRM for sales"], ["Сегодня: 23 заказа", "Today: 23 orders"]]],
];

set("flow.h", "Как я помогаю бизнесу", "How I help businesses");
set("flow.p", "Листайте: так работает автоматизация в разных отделах.", "Scroll: this is how automation works in different departments.");
let html = `<section class="band" id="how"><h2>{{h:flow.h}}</h2><p class="sub">{{h:flow.p}}</p></section>`;
S.forEach(([hue, tag, title, steps, dev, feed], si) => {
  const k = `flow.${si + 1}`;
  set(`${k}.t`, ...tag); set(`${k}.h`, ...title);
  const st = steps.map((s, i) => (set(`${k}.s${i + 1}`, ...s), `<li class="fx-s${i ? "" : " on"}"><i>0${i + 1}</i>{{h:${k}.s${i + 1}}}</li>`)).join("");
  const fd = feed.map((s, i) => (set(`${k}.f${i + 1}`, ...s), `<div><span></span>{{h:${k}.f${i + 1}}}</div>`)).join("");
  html += `<section class="fx" style="--h:${hue}" aria-labelledby="fx${si}"><div class="fx-pin"><div class="fx-tx"><small>{{h:${k}.t}}</small><h3 id="fx${si}">{{h:${k}.h}}</h3><ol>${st}</ol></div><div class="fx-st"><div class="fx-dev ${dev}"><div class="fx-bar"><b></b><b></b><b></b></div><div class="fx-feed">${fd}</div></div><div class="fx-orb"></div><div class="fx-orb b"></div></div><div class="fx-pr"><i></i></div></div></section>`;
});

const CSS = `<style id="fx-css">
#how{background:#0c0d0f;color:#fff;padding-bottom:0}#how .sub{margin-top:16px;font-size:19px;color:#b9bdc3;max-width:46ch}
.fx{height:300vh;position:relative;background:#0c0d0f;color:#fff}
.fx-pin{position:sticky;top:0;height:100vh;height:100svh;overflow:clip;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:4vw;padding:0 max(4vw,18px);
background:radial-gradient(900px 600px at 75% 50%,hsl(var(--h) 80% 45%/.45),transparent 70%),radial-gradient(600px 400px at 10% 90%,hsl(calc(var(--h) + 60) 80% 50%/.18),transparent 70%)}
.fx-tx small{display:inline-block;font-size:14px;letter-spacing:.06em;text-transform:uppercase;padding:7px 12px;border-radius:99px;background:hsl(var(--h) 80% 55%/.22);color:hsl(var(--h) 90% 80%)}
.fx-tx h3{margin:18px 0 28px;font:700 clamp(28px,3.6vw,54px)/1.05 var(--disp);letter-spacing:-.03em;max-width:16ch;text-wrap:balance}
.fx-tx ol{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.fx-s{display:flex;gap:14px;align-items:baseline;font-size:clamp(16px,1.4vw,20px);opacity:.35;transform:translateX(0);transition:opacity .4s,transform .5s cubic-bezier(.2,.8,.2,1)}
.fx-s i{font:700 14px/1 var(--disp);font-style:normal;color:hsl(var(--h) 90% 75%)}.fx-s.on{opacity:1;transform:translateX(10px)}
.fx-st{position:relative;height:min(76vh,640px);display:grid;place-items:center;perspective:1200px}
.fx-dev{position:relative;z-index:1;border-radius:34px;background:linear-gradient(160deg,#1b1d22,#0e0f12);box-shadow:0 0 0 9px #22252b,0 60px 120px -30px hsl(var(--h) 80% 30%/.9);overflow:hidden;
transform:rotateY(calc(-28deg + var(--q,0) * 40deg)) rotateX(calc(12deg - var(--q,0) * 10deg)) translateY(calc(30px - var(--q,0) * 50px));will-change:transform}
.fx-dev.phone{width:min(300px,62vw);height:min(600px,64vh)}.fx-dev.web{width:min(560px,80vw);height:min(380px,48vh);border-radius:16px}.fx-dev.tab{width:min(440px,74vw);height:min(560px,58vh);border-radius:26px}
.fx-bar{display:flex;gap:6px;padding:16px 18px}.fx-bar b{width:9px;height:9px;border-radius:50%;background:#3a3e46}.fx-bar b:first-child{background:hsl(var(--h) 80% 60%)}
.fx-feed{display:flex;flex-direction:column;gap:10px;padding:6px 16px;transform:translateY(calc(var(--q,0) * -40px))}
.fx-feed div{display:flex;gap:10px;align-items:center;padding:14px;border-radius:16px;background:#1f2228;font-size:15px;line-height:1.25;opacity:0;transform:translateY(40px) scale(.94);transition:opacity .5s,transform .6s cubic-bezier(.2,.8,.2,1)}
.fx-feed div.in{opacity:1;transform:none}.fx-feed div:nth-child(odd){background:linear-gradient(135deg,hsl(var(--h) 75% 45%),hsl(calc(var(--h) + 40) 75% 38%))}
.fx-feed span{flex:none;width:26px;height:26px;border-radius:50%;background:rgb(255 255 255/.25)}
.fx-orb{position:absolute;width:150px;height:150px;border-radius:50%;right:6%;top:8%;background:radial-gradient(circle at 35% 30%,#fff,hsl(calc(var(--h) + 30) 90% 70%) 30%,hsl(var(--h) 80% 35%) 72%);box-shadow:inset -16px -20px 40px rgb(0 0 0/.4);transform:translateY(calc(var(--q,0) * 120px))}
.fx-orb.b{width:80px;height:80px;left:4%;right:auto;top:auto;bottom:10%;transform:translateY(calc(var(--q,0) * -140px))}
.fx-pr{position:absolute;left:max(4vw,18px);right:max(4vw,18px);bottom:5vh;height:4px;border-radius:9px;background:rgb(255 255 255/.15);overflow:hidden}.fx-pr i{display:block;height:100%;background:hsl(var(--h) 90% 65%);transform-origin:0 0;transform:scaleX(var(--q,0))}
@media(max-width:899px){.fx-pin{grid-template-columns:minmax(0,1fr);align-content:center;gap:18px;padding-top:24px}.fx-tx h3{margin:12px 0 14px}.fx-s{font-size:15px}.fx-s:not(.on){display:none}.fx-st{height:min(52vh,460px)}.fx-dev.phone{height:min(440px,48vh)}.fx-orb{width:90px;height:90px}.fx-orb.b{display:none}.fx-feed div{font-size:14px;padding:11px}}
@media(prefers-reduced-motion:reduce){.fx-dev,.fx-orb{transform:none}}
</style>`;

// новые и укороченные тексты: [RU, EN]
const OVR = {
  "home.64": ["Работы", "Work"], "home.65": ["Как работает", "How it works"], "home.66": ["Цены", "Prices"],
  "home.71": ["Telegram, WhatsApp, VK, MAX и ИИ-сотрудники. Берут заявки и оплату круглосуточно.", "Telegram, WhatsApp, VK, MAX and AI employees. They take leads and payments 24/7."],
  "home.2": ["Сайты, приложения, боты, ИИ, автоматизация отделов, CRM, маркетинг и маркетплейсы для бизнеса. 120+ услуг, сайт от $110, бот от $100. Бесплатное демо.", "Websites, apps, bots, AI, department automation, CRM, marketing and marketplaces for business. 120+ services, websites from $110, bots from $100. Free demo."],
};
const RUJS = { // тексты слайдов первого экрана короче
  "Боты в Telegram, WhatsApp, VK и MAX, ИИ-сотрудники и ассистенты: отвечают клиентам, берут заявки и оплату, а вам присылают готовый результат.": ["Telegram, WhatsApp, VK, MAX и ИИ-сотрудники. Берут заявки и оплату круглосуточно.", "Telegram, WhatsApp, VK, MAX and AI employees. They take leads and payments 24/7."],
  "Реклама, SEO, рассылки, контент и радар заказов из чатов и сайтов. Новые клиенты каждый день, а не только охваты.": ["Реклама, SEO, рассылки и радар заказов. Новые клиенты каждый день.", "Ads, SEO, mailings and an order radar. New customers every day."],
  "Продажи, маркетинг, поддержка, финансы, HR, документы и маркетплейсы: данные сами идут в CRM, отчёт приходит в Telegram.": ["Все отделы: заявки в CRM, документы и отчёт в Telegram сами.", "Every department: leads in CRM, documents and reports in Telegram."],
  "Лендинги, магазины, веб- и мобильные приложения, мини-приложения Telegram. С 3D и живыми переходами, как на этой странице.": ["Лендинги, магазины и приложения. С 3D, как эта страница.", "Landing pages, stores and apps. With 3D, like this page."],
};
const FAQ_KEEP = ["36", "38", "40", "46", "55", "57"]; // вопросы, которые остаются

// словари
for (const [lang, add] of [["ru", ru], ["en", en]]) {
  const file = f(`content/site/${lang}.ts`);
  let s = fs.readFileSync(file, "utf8").replace(/\n  \/\/ fx-start[\s\S]*?\/\/ fx-end\n/, "\n");
  for (const [k, v] of Object.entries(OVR)) {
    const re = new RegExp(`^  "${k.replace(".", "\\.")}": ".*",$`, "m");
    if (!re.test(s)) throw new Error(`no key ${lang}:${k}`);
    s = s.replace(re, () => `  ${JSON.stringify(k)}: ${JSON.stringify(v[lang === "ru" ? 0 : 1])},`);
  }
  const block = Object.entries(add).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join("\n");
  s = s.replace(/\n\};\s*$/, `\n  // fx-start\n${block}\n  // fx-end\n};\n`);
  fs.writeFileSync(file, s);
}
// слайды: js-ru.json и js-en.json
const jr = JSON.parse(fs.readFileSync(f("content/site/js-ru.json"), "utf8")), je = JSON.parse(fs.readFileSync(f("content/site/js-en.json"), "utf8"));
for (const [from, [r, e]] of Object.entries(RUJS)) {
  for (const p of jr["home.js"]) if (p[1] === from) p[1] = r;
  for (const p of je["home.js"]) if (p[0] === from) { p[0] = r; p[1] = e; }
}
fs.writeFileSync(f("content/site/js-ru.json"), JSON.stringify(jr, null, 1) + "\n");
fs.writeFileSync(f("content/site/js-en.json"), JSON.stringify(je, null, 1) + "\n");

// разметка
const gp = f("lib/site/pages.gen.ts");
let g = fs.readFileSync(gp, "utf8");
const i = g.indexOf('"home": '), j = g.indexOf("\n", i);
const raw = g.slice(i + 8, j), comma = raw.endsWith(",");
let h = JSON.parse(comma ? raw.slice(0, -1) : raw);
h = h.replace(/<style id="fx-css">[\s\S]*?<\/style>/, "").replace(/<section class="band" id="how">[\s\S]*?(?=<style>\n#work)/, "");
h = h.replace("<style>\n#work", CSS + html + "\n<style>\n#work");
// перегруженные блоки прячем (скрипты эталона их ищут, поэтому не удаляем)
for (const id of ["try", "team", "ai", "safe"]) h = h.replace(new RegExp(`<section class="band" id="${id}"(?! hidden)`), `<section class="band" id="${id}" hidden`);
// меню
h = h.replace('<a href="#try">{{h:home.65}}</a><a href="#ai">{{h:home.66}}</a><a href="#services">{{h:home.67}}</a>', '<a href="#how">{{h:home.65}}</a><a href="#services">{{h:home.66}}</a>');
// FAQ: только 6 вопросов, и в разметке, и в JSON-LD
h = h.replace(/<details><summary>\{\{h:(home\.\d+|c\.99)\}\}<\/summary><p>\{\{h:home\.\d+\}\}<\/p><\/details>/g, (m, q) => FAQ_KEEP.includes(q.replace("home.", "")) ? m : "");
h = h.replace(/,?\{"@type":"Question","name":"\{\{j:(home\.\d+|c\.99)\}\}","acceptedAnswer":\{"@type":"Answer","text":"\{\{j:home\.\d+\}\}"\}\}/g, (m, q) => FAQ_KEEP.includes(q.replace("home.", "")) ? m : "");
h = h.replace('"mainEntity":[,', '"mainEntity":[');
if (!h.includes("/nd/extras.js")) h = h.replace('<script src="/nd/{{L}}/home.js" defer></script>', '<script src="/nd/{{L}}/home.js" defer></script><script src="/nd/extras.js" defer></script>');
g = g.slice(0, i + 8) + JSON.stringify(h) + (comma ? "," : "") + g.slice(j);
fs.writeFileSync(gp, g);
console.log("ok", Object.keys(ru).length, "keys");

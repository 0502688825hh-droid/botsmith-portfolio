// Большой прайс #services по группам + тексты первого экрана, meta и FAQ под весь спектр услуг.
// Запуск: node tools/site/services.mjs  (потом node tools/site/build-js.mjs)
// Пишет ключи svc.* в content/site/ru.ts и en.ts, правит ключи из OVR и разметку #services в lib/site/pages.gen.ts.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const f = (p) => path.join(ROOT, p);

// [название RU, EN, цена $]
const G = [
  ["Сайты", "Websites", "Лендинги, магазины и сайты компаний, с 3D и без. Открываются быстро и на телефоне.", "Landing pages, stores and company sites, with or without 3D. Fast on any phone.", [
    ["Лендинг (одна страница)", "Landing page", 110], ["Многостраничный сайт", "Multi-page website", 150], ["Сайт компании", "Corporate website", 170],
    ["Интернет-магазин", "Online store", 190], ["Сайт на Tilda", "Tilda website", 70], ["Сайт на WordPress", "WordPress website", 90],
    ["Сайт-визитка", "Business card site", 60], ["Сайт с 3D и анимацией", "3D animated website", 190], ["Редизайн сайта", "Website redesign", 90],
    ["Доработка готового сайта", "Fixes to an existing site", 30], ["Мультиязычный сайт", "Multilingual website", 130], ["Перенос сайта на новый хостинг", "Site migration to new hosting", 25],
  ]],
  ["Веб- и мобильные приложения", "Web and mobile apps", "От MVP стартапа до личного кабинета клиента и админки для сотрудников.", "From a startup MVP to customer portals and staff admin panels.", [
    ["Веб-приложение", "Web app", 190], ["Мобильное приложение iOS и Android", "iOS and Android app", 290], ["PWA (сайт как приложение)", "PWA (site that works like an app)", 130],
    ["Мини-приложение в Telegram", "Telegram Mini App", 150], ["Личный кабинет клиента", "Customer portal", 150], ["Админ-панель", "Admin panel", 110],
    ["MVP стартапа", "Startup MVP", 190], ["Онлайн-запись и бронирование", "Online booking", 110], ["Калькулятор стоимости на сайт", "Price calculator for a site", 40],
    ["Приём оплаты на сайте и в приложении", "Payments on a site or app", 50],
  ]],
  ["Боты", "Bots", "Принимают заявки, продают, записывают и отвечают клиентам круглосуточно.", "They take leads, sell, book and answer customers around the clock.", [
    ["Telegram-бот", "Telegram bot", 100], ["Бот для WhatsApp", "WhatsApp bot", 120], ["Бот для VK", "VK bot", 90],
    ["Бот для MAX", "MAX bot", 100], ["Бот для Instagram", "Instagram bot", 120], ["Чат-бот для сайта", "Website chatbot", 90],
    ["Бот с оплатой", "Bot with payments", 140], ["Бот-магазин с каталогом", "Shop bot with catalog", 150], ["Бот-квиз и опросы", "Quiz and survey bot", 70],
    ["Бот записи и заявок", "Booking and lead bot", 100], ["Бот для сотрудников", "Bot for your team", 110], ["Доработка вашего бота", "Improving your existing bot", 30],
  ]],
  ["Искусственный интеллект", "Artificial intelligence", "ИИ, который отвечает, пишет, считает и звонит по вашим правилам, а не выдумывает.", "AI that answers, writes, counts and calls by your rules, without making things up.", [
    ["Внедрение ИИ в компанию", "AI rollout in your company", 110], ["ИИ-сотрудник (заявки, ответы, документы)", "AI employee (leads, replies, documents)", 190], ["ИИ-ассистент для сайта и мессенджеров", "AI assistant for site and messengers", 150],
    ["База знаний с ИИ по вашим документам", "AI knowledge base on your documents", 150], ["Голосовой ИИ-ассистент", "Voice AI assistant", 190], ["ИИ-обзвон клиентов", "AI calling of customers", 190],
    ["ИИ-генерация фото и видео", "AI photo and video generation", 40], ["ИИ-аватар для роликов", "AI avatar for videos", 70], ["Обучение команды работе с ИИ", "AI training for your team", 50],
    ["Промпты под ваш бизнес", "Prompts for your business", 20], ["ИИ-разбор звонков и переписок", "AI review of calls and chats", 110], ["ИИ-ответы на отзывы", "AI replies to reviews", 50],
  ]],
  ["Автоматизация отделов", "Automating departments", "Убираю ручную рутину в каждом отделе: данные сами переходят между сервисами.", "I remove manual routine in every department: data moves between services on its own.", [
    ["Продажи: заявки, воронка, напоминания", "Sales: leads, pipeline, reminders", 150], ["Маркетинг: контент, рассылки, отчёты", "Marketing: content, mailings, reports", 150], ["Поддержка: ответы и тикеты", "Support: replies and tickets", 130],
    ["Бухгалтерия и финансы: счета, оплаты, отчёты", "Accounting and finance: invoices, payments, reports", 150], ["HR: найм, онбординг, обучение", "HR: hiring, onboarding, training", 130], ["Документы: договоры, акты, счета", "Documents: contracts, acts, invoices", 90],
    ["Склад и остатки", "Warehouse and stock", 150], ["Логистика и доставка", "Logistics and delivery", 150], ["Сценарии в n8n, Make, Zapier", "n8n, Make, Zapier workflows", 50],
    ["RPA: роботы для рутины на компьютере", "RPA: robots for computer routine", 190], ["Уведомления руководителю в Telegram", "Manager alerts in Telegram", 40],
  ]],
  ["CRM, интеграции и данные", "CRM, integrations and data", "Все заявки и цифры в одном месте, без копирования руками.", "All leads and numbers in one place, no copy-paste.", [
    ["Настройка amoCRM", "amoCRM setup", 70], ["Настройка Битрикс24", "Bitrix24 setup", 70], ["Интеграция CRM с сайтом и ботом", "CRM integration with site and bot", 70],
    ["Подключение телефонии", "Phone system integration", 70], ["Связка с Google-таблицами", "Google Sheets integration", 35], ["Дашборды для руководителя", "Management dashboards", 70],
    ["BI-отчёты", "BI reports", 110], ["Парсинг сайтов и данных", "Website and data scraping", 40], ["Интеграция по API", "API integration", 70],
    ["Перенос данных между системами", "Data migration between systems", 50],
  ]],
  ["Маркетинг и продвижение", "Marketing and promotion", "Контент, реклама и аналитика, которые приводят заявки, а не просто охваты.", "Content, ads and analytics that bring leads, not just reach.", [
    ["SMM-контент на месяц", "Social media content for a month", 70], ["Автопостинг в соцсети и Telegram", "Autoposting to social and Telegram", 40], ["Email-рассылки", "Email campaigns", 50],
    ["Рассылки в Telegram", "Telegram broadcasts", 40], ["Контекстная реклама (Яндекс, Google)", "Search ads (Yandex, Google)", 70], ["Таргетированная реклама", "Social media ads", 70],
    ["SEO-продвижение сайта", "Website SEO", 70], ["Яндекс Карты и 2ГИС", "Yandex Maps and 2GIS listings", 30], ["Работа с отзывами", "Review management", 40],
    ["Воронка продаж", "Sales funnel", 90], ["Лид-магниты и квизы", "Lead magnets and quizzes", 40], ["A/B-тесты страниц", "A/B tests of pages", 50],
    ["Аналитика и Яндекс Метрика", "Analytics and Yandex Metrica", 30],
  ]],
  ["Маркетплейсы", "Marketplaces", "Wildberries и Ozon: карточки, цены, реклама и сводка в Telegram.", "Wildberries and Ozon: listings, prices, ads and a summary in Telegram.", [
    ["Карточки товаров", "Product listings", 20], ["Инфографика для карточек", "Listing infographics", 15], ["SEO карточек", "Listing SEO", 25],
    ["Автоцены и мониторинг конкурентов", "Auto pricing and competitor tracking", 110], ["Аналитика продаж и прибыли", "Sales and profit analytics", 110], ["Автоответы на отзывы", "Auto replies to reviews", 70],
    ["Реклама на WB и Ozon", "Ads on WB and Ozon", 70], ["Остатки и поставки", "Stock and supplies", 90], ["Сводка по магазину в Telegram", "Store summary in Telegram", 110],
  ]],
  ["Поиск клиентов", "Finding customers", "Новые заказы каждый день: из чатов, форумов, сайтов и баз компаний.", "New orders every day from chats, forums, sites and company databases.", [
    ["Радар заказов из Telegram и сайтов", "Order radar for Telegram and sites", 110], ["Базы компаний под вашу нишу", "Company databases for your niche", 30], ["Холодные рассылки", "Cold outreach", 50],
    ["Лидогенерация под ключ", "Turnkey lead generation", 150], ["Скрипты продаж и шаблоны ответов", "Sales scripts and reply templates", 25], ["Поиск клиентов на Авито и в чатах", "Finding clients on Avito and chats", 50],
    ["Автоворонка в мессенджерах", "Messenger autofunnel", 90],
  ]],
  ["Серверы и надёжность", "Servers and reliability", "Чтобы сайт, бот и ИИ работали без перебоев: свои прокси, резервные каналы и мониторинг.", "So your site, bot and AI run without interruptions: own proxies, backup channels and monitoring.", [
    ["VPS-сервер под проект", "VPS server for your project", 45], ["Домен и корпоративная почта", "Domain and business email", 20], ["SSL-сертификат", "SSL certificate", 15],
    ["Резервные копии", "Backups", 25], ["Защита от атак и взлома", "Protection from attacks", 45], ["Мониторинг 24/7", "24/7 monitoring", 30],
    ["Ускорение сайта", "Website speed-up", 40], ["Перенос на другой сервер", "Server migration", 35], ["Стабильная работа Telegram, ИИ и маркетплейсов", "Stable Telegram, AI and marketplace access", 45],
  ]],
  ["Дизайн и контент", "Design and content", "Чтобы бизнес выглядел дорого: от логотипа до роликов.", "So your business looks premium: from logo to videos.", [
    ["Логотип", "Logo", 30], ["Фирменный стиль", "Brand identity", 90], ["Презентация", "Presentation", 40],
    ["Баннеры и креативы", "Banners and ad creatives", 15], ["UI/UX-дизайн сайта или приложения", "UI/UX design of a site or app", 70], ["Видеоролик", "Promo video", 50],
    ["3D-графика и анимация", "3D graphics and animation", 70], ["Тексты для сайта", "Website copy", 20], ["Посты и статьи", "Posts and articles", 15],
  ]],
  ["Аудит, консультации и поддержка", "Audits, consulting and support", "Скажу честно, что улучшить и что окупится, а потом могу взять на поддержку.", "I tell you honestly what to improve and what pays off, then can keep supporting it.", [
    ["Аудит сайта", "Website audit", 40], ["Аудит бизнес-процессов", "Business process audit", 70], ["Консультация по автоматизации и ИИ", "Automation and AI consultation", 20],
    ["Техподдержка по подписке, в месяц", "Support subscription, per month", 40], ["Доработки по часам", "Hourly improvements", 15], ["Техническое задание для проекта", "Project specification", 50],
  ]],
];

const ru = {}, en = {};
const set = (k, r, e) => { ru[k] = r; en[k] = e; };
const n = (c) => (c % 10 === 1 && c % 100 !== 11 ? "услуга" : [2, 3, 4].includes(c % 10) && ![12, 13, 14].includes(c % 100) ? "услуги" : "услуг");
let html = "", total = 0;
G.forEach(([gr, ge, dr, de, items], gi) => {
  const k = `svc.${gi + 1}`, min = Math.min(...items.map((x) => x[2]));
  total += items.length;
  set(`${k}.t`, gr, ge); set(`${k}.d`, dr, de);
  set(`${k}.n`, `${items.length} ${n(items.length)}`, `${items.length} services`);
  set(`${k}.f`, `от $${min}`, `from $${min}`);
  let rows = "";
  items.forEach(([r, e, p], i) => {
    set(`${k}.${i + 1}`, r, e); set(`${k}.${i + 1}p`, `от $${p}`, `from $${p}`);
    rows += `<p><span>{{h:${k}.${i + 1}}}</span><span>{{h:${k}.${i + 1}p}}</span></p>`;
  });
  html += `<details${gi ? "" : " open"}><summary><b>{{h:${k}.t}}</b><i>{{h:${k}.n}}</i><em>{{h:${k}.f}}</em></summary><p>{{h:${k}.d}}</p><div class="sv">${rows}</div></details>`;
});

// правки существующих ключей: [RU, EN]
const OVR = {
  "home.1": ["Сайты, боты, ИИ и автоматизация для бизнеса, Botsmith", "Websites, bots, AI and automation for business, Botsmith"],
  "home.2": [`Делаю для бизнеса всё: сайты, приложения, ботов, внедрение ИИ, автоматизацию отделов, CRM, маркетинг и маркетплейсы. ${total}+ услуг, бот от $100, сайт от $110. Сначала бесплатное демо.`, `Everything for business: websites, apps, bots, AI, department automation, CRM, marketing and marketplaces. ${total}+ services, bots from $100, websites from $110. Free demo first.`],
  "home.3": ["Сайты, боты, ИИ и автоматизация для бизнеса", "Websites, bots, AI and automation for business"],
  "home.4": [`${total}+ услуг с ИИ и без. Бесплатное демо на ваших данных за 1–2 дня.`, `${total}+ services, with AI and without. Free demo on your data in 1–2 days.`],
  "home.5": ["Сайты, веб- и мобильные приложения, боты, внедрение ИИ, автоматизация отделов, CRM, маркетинг, маркетплейсы, серверы и дизайн для бизнеса.", "Websites, web and mobile apps, bots, AI, department automation, CRM, marketing, marketplaces, servers and design for business."],
  "home.69": ["Сайты, боты, ИИ и автоматизация для бизнеса", "Websites, bots, AI and automation for business"],
  "home.70": ["Боты и ИИ, которые работают за вас", "Bots and AI that work for you"],
  "home.71": ["Боты в Telegram, WhatsApp, VK и MAX, ИИ-сотрудники и ассистенты: отвечают клиентам, берут заявки и оплату, а вам присылают готовый результат.", "Bots for Telegram, WhatsApp, VK and MAX, AI employees and assistants: they answer customers, take leads and payments and send you the result."],
  "home.182": [`${total}+ услуг, цены без «уточняйте»`, `${total}+ services, prices without “ask us”`],
  "home.36": ["Сколько стоят ваши услуги?", "How much do your services cost?"],
  "home.37": ["Простые задачи от $15–40, бот от $100, сайт от $110, автоматизация от $150, CRM от $70, сервер от $45. Полный прайс выше, точную цену называю до начала работы.", "Simple tasks from $15–40, bots from $100, websites from $110, automation from $150, CRM from $70, servers from $45. Full price list above, the exact price is fixed before work starts."],
  "home.38": ["Вы делаете только ботов?", "Do you only make bots?"],
  "home.39": ["Нет. Сайты, веб- и мобильные приложения, боты, внедрение ИИ, автоматизация продаж, маркетинга, поддержки, финансов, HR и документов, CRM, маркетплейсы, поиск клиентов, серверы и дизайн. С ИИ и без него, как выгоднее для задачи.", "No. Websites, web and mobile apps, bots, AI, automation of sales, marketing, support, finance, HR and documents, CRM, marketplaces, lead generation, servers and design. With AI or without, whatever suits the task better."],
  "home.41": ["Мелкие задачи 1–3 дня, бот 5–7 дней, сайт 5–10 дней, приложение и автоматизация отдела от 2 недель. Бесплатное демо показываю за 1–2 дня.", "Small tasks 1–3 days, a bot 5–7 days, a website 5–10 days, an app or department automation from 2 weeks. Free demo in 1–2 days."],
  "home.48": ["Можно заказать всё в одном месте?", "Can I order everything in one place?"],
  "home.49": ["Да. Сайт, бот, CRM, реклама и сервер связываю между собой, чтобы заявки и цифры шли в одно место. Не нужно искать пятерых подрядчиков.", "Yes. I connect the site, bot, CRM, ads and server so leads and numbers flow to one place. No need to hire five contractors."],
  "home.50": ["А если ИИ ответит неправильно?", "What if the AI answers wrong?"],
  "home.51": ["Цены и правила он берёт только из того, что вы утвердили. Если ответа нет, так и пишет и передаёт вопрос вам.", "It uses only the prices and rules you approved. If it has no answer, it says so and passes the question to you."],
  "home.52": ["Коротко описать задачу, текстом или голосовым. Технические знания не нужны.", "A short description of the task, in text or a voice message. No technical knowledge needed."],
  "home.54": ["Обычно только сервер (от $45) и, если есть ИИ, оплата модели. Сумму называю заранее и ставлю лимит, чтобы счёт не вырос.", "Usually just the server (from $45) and, if AI is used, the model fees. I name the sum upfront and set a limit so the bill doesn’t grow."],
  "home.55": ["Кому принадлежит результат?", "Who owns the result?"],
  "home.56": ["Вам. Сайт, бот, код и сервер оформляются на вас, доступ можно отозвать в любой момент.", "You do. The site, bot, code and server are yours, and you can revoke access at any time."],
};

// словари
for (const [lang, add] of [["ru", ru], ["en", en]]) {
  const file = f(`content/site/${lang}.ts`);
  let s = fs.readFileSync(file, "utf8").replace(/\n  \/\/ svc-start[\s\S]*?\/\/ svc-end\n/, "\n");
  for (const [k, v] of Object.entries(OVR)) {
    const re = new RegExp(`^  "${k.replace(".", "\\.")}": ".*",$`, "m");
    if (!re.test(s)) throw new Error(`no key ${lang}:${k}`);
    s = s.replace(re, () => `  ${JSON.stringify(k)}: ${JSON.stringify(v[lang === "ru" ? 0 : 1])},`);
  }
  const block = Object.entries(add).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join("\n");
  s = s.replace(/\n\};\s*$/, `\n  // svc-start\n${block}\n  // svc-end\n};\n`);
  fs.writeFileSync(file, s);
}

// разметка
const gp = f("lib/site/pages.gen.ts");
let g = fs.readFileSync(gp, "utf8");
const i = g.indexOf('"home": '), j = g.indexOf("\n", i);
const raw = g.slice(i + 8, j), comma = raw.endsWith(",");
let h = JSON.parse(comma ? raw.slice(0, -1) : raw);
h = h.replace(/(<section class="band" id="services"><h2>\{\{h:home\.182\}\}<\/h2><div id="list">)[\s\S]*?(<\/div><\/section>)/, (_, a, b) => a + html + b);
const CSS = "<style id=\"svc-css\">#list .sv{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:0 32px;padding:0 26px 30px}#list .sv p{display:flex;justify-content:space-between;gap:16px;padding:10px 0!important;border-top:1px solid rgba(255,255,255,.16);font-size:17px;max-width:none}#list .sv p span:last-child{white-space:nowrap;opacity:.75}@media(max-width:700px){#list .sv{padding:0 16px 22px;grid-template-columns:1fr}#list .sv p{font-size:15px}}</style>";
h = h.replace(/<style id="svc-css">[\s\S]*?<\/style>/, "").replace('<section class="band" id="services">', CSS + '<section class="band" id="services">');
// JSON-LD: предложения по группам
h = h.replace(/"makesOffer":\[[\s\S]*?\],"@id"/, () => '"makesOffer":[' + G.map((x, gi) => `{"@type":"Offer","itemOffered":{"@type":"Service","name":"{{j:svc.${gi + 1}.t}}","description":"{{j:svc.${gi + 1}.d}}"},"priceSpecification":{"@type":"PriceSpecification","minPrice":${Math.min(...x[4].map((y) => y[2]))},"priceCurrency":"USD"}}`).join(",") + "],\"@id\"");
g = g.slice(0, i + 8) + JSON.stringify(h) + (comma ? "," : "") + g.slice(j);
fs.writeFileSync(gp, g);
console.log(`groups ${G.length}, services ${total}`);

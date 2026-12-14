# Botsmith Portfolio Implementation Plan

> **For agentic workers:** Steps use checkbox (`- [ ]`) syntax. One task = one session = one commit. Status lives in `ROADMAP.md`.

**Goal:** Одностраничный RU/EN сайт-портфолио студии Botsmith с реальными кейсами и тремя живыми демо, задеплоенный на Vercel.

**Architecture:** Next.js App Router, маршруты `/ru` и `/en` (корень редиректит по `Accept-Language`, по умолчанию `/en`). Весь текст — в типизированных словарях `content/ru.ts` и `content/en.ts` одной формы. Демо работают через route handlers `app/api/*` с проверкой входа, лимитами и мягкой деградацией без ключей.

**Tech Stack:** Next.js 15, TypeScript strict, Tailwind CSS 4, Vitest (логика), Playwright (смоук страницы), Vercel.

**Spec:** `docs/DESIGN.md`

## Global Constraints
- Никаких выдуманных кейсов, отзывов, клиентов, цифр результатов. Кейс показывается только при `published: true`.
- Скриншоты в `public/cases/` — без чужих имён, телефонов, email, ссылок на клиентов.
- Секреты только в env: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `DEEPSEEK_API_KEY` (опционально). `.env*` в `.gitignore`.
- RU и EN словари обязаны иметь одинаковые ключи и непустые строки.
- Контакты: `CONTACT_TELEGRAM` и `CONTACT_EMAIL` в `content/contacts.ts`; до заполнения владельцем — `TODO` и сборка проходит, но Playwright-тест T08 падает (чтобы не задеплоить пустые контакты).
- Цены «от»: бот/ассистент от $300, автоматизация от $200, мини-приложение от $500, MVP от $2000 (RU-версия в $ же).
- Демо без ключей обязаны работать (заготовленные ответы / показ шагов без отправки).
- Мобильная вёрстка: без горизонтальной прокрутки на ширине 390px.

## Review Focus
1. Спам в форму демо → honeypot-поле + лимит 5 отправок/час на IP; ответ 429 с понятным текстом (тест в T05).
2. Нет `TELEGRAM_*` в env → форма не падает, показывает шаги «что бы произошло» и пометку «демо-режим» (тест в T05).
3. Ассистент с `DEEPSEEK_API_KEY` → лимит 20 вопросов/IP/день и 300 вопросов/сутки на всех, `max_tokens` 300; при превышении — заготовленный ответ (тест в T06).
4. Переключение языка сохраняет якорь секции (`/ru#demos` ↔ `/en#demos`) (тест в T03).
5. Ширина 390px — нет горизонтального скролла (тест в T08).

---

### Task T01: Каркас проекта и словари
**Files:** Create `package.json` (через `create-next-app`, TS, Tailwind, App Router, без src/), `content/types.ts`, `content/ru.ts`, `content/en.ts`, `content/contacts.ts`, `tests/content.test.ts`, `vitest.config.ts`, `.gitignore`, `README.md` (RU, ≤40 строк).
**Interfaces — Produces:** `type Dict` (секции: `meta`, `hero`, `cases`, `demos`, `services`, `process`, `contact`); `export const ru: Dict`, `export const en: Dict`; `getDict(lang: 'ru'|'en'): Dict`; `type CaseItem = { id: string; published: boolean; title: string; problem: string; solution: string; stack: string[]; images: string[] }`.
- [ ] Тест `content keys match`: `deepKeys(ru)` равно `deepKeys(en)`; `no empty strings`: ни одна строка не пустая. Запуск `npx vitest run` → FAIL.
- [ ] Реализовать словари с черновыми текстами (кейсы: `lead-radar`, `mp-pulse`, `leadfactory`, `client-bot` с `published:false`).
- [ ] `npx vitest run` → PASS; `npm run build` → успешно. Commit.

### Task T02: Секции страницы
**Files:** Create `app/[lang]/page.tsx`, `app/[lang]/layout.tsx`, `components/{Hero,Cases,Demos,Services,Process,Contact,LangSwitch}.tsx`, `middleware.ts` (редирект `/` → `/ru` или `/en`).
**Interfaces — Consumes:** `getDict`, `CaseItem`. **Produces:** якоря `#cases #demos #services #process #contact`.
- [ ] Playwright `tests/e2e/page.spec.ts`: `/ru` содержит h1 из `ru.hero.title`; `/en` — из `en.hero.title`; кейсы с `published:false` не отображаются. → FAIL.
- [ ] Реализовать секции; стиль: тёмный фон, один акцентный цвет, крупная типографика.
- [ ] `npx playwright test` → PASS. Commit.

### Task T03: Переключатель языка
**Files:** Modify `components/LangSwitch.tsx`.
- [ ] Тест: на `/ru#demos` клик «EN» → URL `/en#demos`. → FAIL → реализовать → PASS. Commit.

### Task T04: Кейсы со скриншотами
**Files:** `public/cases/<id>/*.webp`, Modify `components/Cases.tsx`, `content/*.ts`.
- [ ] Владелец кладёт скриншоты в `public/cases/<id>/` (исполнитель проверяет глазами: нет личных данных; если есть — размыть/обрезать и сообщить).
- [ ] Тексты кейсов: задача → что сделано → стек → что умеет. Без цифр, которых нет в репозиториях проектов.
- [ ] Тест: каждый `published` кейс имеет ≥1 существующий файл из `images`. PASS. Commit.

### Task T05: Демо «Заявка → таблица → Telegram»
**Files:** Create `app/api/demo-lead/route.ts`, `lib/rateLimit.ts`, `lib/telegram.ts`, `components/DemoLeadForm.tsx`, `tests/demo-lead.test.ts`.
**Interfaces — Produces:** `rateLimit(key: string, limit: number, windowMs: number): boolean`; `sendTelegram(text: string): Promise<{sent: boolean}>` (без env → `{sent:false}`); `POST /api/demo-lead {name, contact, task, website?}` → `{ok:true, steps: string[], sent: boolean}`.
- [ ] Тесты: валидный ввод → `ok:true`, 4 шага (получено → проверено → записано → уведомление); заполненный honeypot `website` → `ok:true, sent:false` без отправки; 6-я отправка за час с одного IP → 429; без env → `sent:false`. → FAIL.
- [ ] Реализовать (in-memory лимит достаточно). UI показывает шаги анимацией и пометку «демо-режим», если `sent:false`.
- [ ] PASS. Commit.

### Task T06: Демо «ИИ-ассистент для сайта»
**Files:** Create `app/api/demo-assistant/route.ts`, `lib/assistant.ts`, `content/demo-business.ts` (вымышленный бизнес **с явной пометкой «демо-бизнес»**: стоматология «Smile Demo», 8–10 FAQ на RU/EN), `components/DemoAssistant.tsx`, `tests/assistant.test.ts`.
**Interfaces — Produces:** `answer(q: string, lang): Promise<{text: string, mode: 'scripted'|'ai'}>`.
- [ ] Тесты: «сколько стоит чистка» → ответ из FAQ, `mode:'scripted'` без ключа; вопрос вне темы → вежливый отказ + предложение оставить заявку; при ключе и превышении 20/IP/день → `scripted`. → FAIL.
- [ ] Реализовать: без ключа — поиск по FAQ (нормализация + совпадение слов); с ключом — DeepSeek с системным промптом «отвечай только по FAQ», `max_tokens:300`.
- [ ] PASS. Commit.

### Task T07: Демо «Запись к мастеру»
**Files:** Create `components/DemoBooking.tsx`, reuse `/api/demo-lead` (поле `task` = «Запись: <услуга>, <дата время>»).
- [ ] Тест e2e: выбор услуги → слота → имени → экран подтверждения с выбранными данными. FAIL → реализовать → PASS. Commit.

### Task T08: Финиш и деплой
**Files:** `app/[lang]/opengraph-image.tsx`, метаданные, `README.md`.
- [ ] Тесты e2e: нет горизонтального скролла на 390px (`scrollWidth <= clientWidth`) на `/ru` и `/en`; контакты не `TODO`. → PASS после заполнения контактов владельцем.
- [ ] Lighthouse локально: Performance ≥ 90 на мобильном (записать в HANDOFF).
- [ ] Владелец: создать репозиторий на GitHub и подключить к Vercel (вход делает владелец), добавить env. Исполнитель даёт пошаговую инструкцию.
- [ ] Commit.

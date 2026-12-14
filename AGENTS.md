# AGENTS.md — Botsmith portfolio (для Codex, Gemini/Antigravity, Claude Code)

Сайт-портфолио студии Botsmith: RU/EN, реальные кейсы, 3 живых демо, услуги, контакты. Владелец не программист, говорит по-русски.

## Каждая сессия (экономия токенов)
1. Прочитать только: этот файл → `HANDOFF.md` → свою задачу в `docs/superpowers/plans/2026-12-14-botsmith-portfolio.md`. `docs/DESIGN.md` — если нужен смысл решения.
2. Взять первую задачу со статусом `todo` в `ROADMAP.md`, поставить `doing (имя ИИ)`.
3. Делать строго по шагам задачи (тест → падает → код → проходит). Не добавлять то, чего нет в плане.
4. В конце: `done` в ROADMAP, переписать `HANDOFF.md` (≤10 строк), один коммит на задачу, `git push` если настроен remote.
5. Лимит кончился посреди задачи → записать в HANDOFF, что осталось, закоммитить.

## Правила
- Один ИИ в репозитории за раз. Перед началом `git pull` (если есть remote).
- Никаких выдуманных кейсов, отзывов, клиентов, цифр. Скриншоты — без чужих личных данных.
- Секреты только в `.env.local` (в `.gitignore`). Платные API — только с согласия владельца.
- Стек: Next.js + TypeScript + Tailwind, Vercel. Не менять без согласия.
- Отвечать владельцу по-русски, коротко: что сделано, как запустить (`npm run dev` → http://localhost:3000), что дальше.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

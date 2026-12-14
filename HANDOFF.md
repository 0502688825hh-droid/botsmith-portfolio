# HANDOFF
- 14.12.2026, Claude Code: все задачи T01–T08 готовы. Сайт опубликован: https://botsmith-portfolio.vercel.app
- Обновление сайта: `npx vercel deploy --prod --yes` (Vercel не связан с GitHub). Код также в GitHub: 0502688825hh-droid/botsmith-portfolio.
- Демо в демо-режиме (без ключей). Чтобы заявки шли в Telegram — добавить TELEGRAM_BOT_TOKEN/TELEGRAM_CHAT_ID в Vercel.
- Ждём: разрешение клиента на кейс бота (content/*.ts → client-bot.published).
- Отложенные мелочи из ревью: ошибка Telegram показывается как «демо-режим»; переносы строк в имени в уведомлении; пометка «ИИ» у ответов; лимит размера запроса; лимиты в памяти (на Vercel примерные).

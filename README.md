# Botsmith — сайт-портфолио

Одностраничный сайт на русском и английском: работы, живые демо, услуги, контакты.

## Запуск на компьютере
```
npm install
npm run dev
```
Открыть http://localhost:3000 (перенаправит на /ru или /en).

## Проверки
```
npm test          # тесты логики (словари, демо)
npm run e2e       # тесты страницы в браузере
npm run build     # сборка
```

## Настройки (файл `.env.local`, в git не попадает)
- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` — куда приходят заявки из демо. Без них демо работает в «демо-режиме».
- `DEEPSEEK_API_KEY` — необязательно: живой ИИ в ассистенте. Без ключа отвечает по заготовкам (бесплатно).

## Что заполнить владельцу
- `content/contacts.ts` — Telegram-ник и email.
- `public/cases/<id>/` — скриншоты проектов (без чужих личных данных), затем пути в `content/ru.ts` и `content/en.ts` → `images`.

## Публикация
Сайт: https://botsmith-portfolio.vercel.app (Vercel, аккаунт владельца, проект botsmith1/botsmith-portfolio).
Vercel НЕ связан с GitHub, поэтому после изменений публиковать вручную:
```
npx vercel deploy --prod --yes
```
Переменные (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `DEEPSEEK_API_KEY`) — в Vercel: Project → Settings → Environment Variables, затем повторить команду выше.

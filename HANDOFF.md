# HANDOFF
- 14.12.2026, Codex. T01–T10 готовы. RU/EN, 8 решений, фильтры и калькулятор. Radar обновлён по ответу владельца до более 70 заказов в день.
- 12 новых услуг, EN-превью кейсов в public/cases, оригиналы RU. Цены без изменений.
- Vitest 22/22, Playwright 18/18 (--workers=1 --timeout=90000), lint и build прошли.
- Калькулятор берёт базу из Services. Оценка для США, Канады, Австралии по модели 1 ч на $100, $100–149/ч минус 2000 ₽ за проект. Курсы ЦБ от 12.12.2026 статические.
- Источники https://clutch.co/web-developers/pricing и https://cbr.ru/eng/currency_base/daily
- https://botsmith-portfolio.vercel.app обновляется вручную через npx vercel deploy --prod --yes после git push origin main.
- Демо без ключей. Для заявок нужны TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID в Vercel. Кейс client-bot ждёт разрешения.
- Отложены ошибки Telegram, переносы имени, маркировка ИИ, размер запроса и лимиты в памяти.

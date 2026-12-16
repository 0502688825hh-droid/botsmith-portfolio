# HANDOFF
- 16.12.2026, Claude. T11 готова в ветке feat/ai-showcase (не закоммичено, ждёт владельца).
- Новое: 3D-сцена в hero (three.js, ленивая загрузка, components/Hero3D.tsx), появление секций при прокрутке (Reveal).
- Чат с ролями (#chat): 5 вымышленных бизнесов × 3 тона, тексты в content/roles.ts, API /api/role-chat, логика lib/roleChat.ts.
- Без DEEPSEEK_API_KEY чат на заготовках (решение владельца). С ключом: max_tokens 220, 8 последних сообщений, 300 символов, 12 сообщений в диалоге, 30/день с IP, 400/день всего.
- Блок «Инфраструктура» (#infra) и каталог ИИ-услуг с ценами $ и ₽ (#ai-services). Цены в каталоге предложены Claude, владельцу проверить.
- Демо глэмпинга: вписать адрес в GLAMP_DEMO_URL (content/contacts.ts), карточка появится в блоке чата.
- Vitest 36/36, Playwright 22/22 (--workers=1 --timeout=90000), lint, tsc и build прошли.
- Публикация: коммит → git switch main → git merge --ff-only feat/ai-showcase → git push origin main → npx vercel deploy --prod --yes.
- Отложено (как было): ошибки Telegram, лимиты в памяти (на Vercel сбрасываются при холодном старте).

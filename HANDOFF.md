# HANDOFF
- 17.12.2026, Claude. Ветка feat/new-design: новый дизайн из docs/new-design/site перенесён, main не тронут.
- Устройство: app/[lang]/route.ts (главная) и app/[lang]/[slug]/route.ts (27 решений + /resheniya) отдают готовый HTML. Разметка в lib/site/pages.gen.ts, тексты в content/site/ru.ts и en.ts (ключи одинаковые).
- Скрипты и стили эталона лежат в public/nd/ без изменений. Английские скрипты собираются командой: node tools/site/build-js.mjs (переводы в content/site/js-en.json).
- Заново вытащить разметку из эталона: node tools/site/extract.mjs (словарь не перезаписывается без --force).
- Старый сайт (чат с ролями, демо, калькулятор, API) теперь на /ru/demos и /en/demos.
- SEO: canonical, hreflang (ru, en, x-default=/ru), app/sitemap.ts, app/robots.ts. Домен меняется в переменной NEXT_PUBLIC_SITE_URL (lib/site/config.ts).
- Сверка с эталоном: node tools/site/compare.mjs (эталон на :3300, сайт на :3200). Отличается только блок «Работы» (добавлены 100+ заказов и +87%).
- Английский перевод сделал Gemini, проверен тестами tests/site.test.ts. Картинки для соцсетей (og-*.jpg) пока на русском.
- Дальше: доступность из России, домен, Вебмастер/Search Console/Метрика (START_HERE.md, разделы 6 и 8).

# HANDOFF
- 19.12.2026, Claude. Новый дизайн в main и на проде: https://botsmithstudio.com (домен на Namecheap, DNS: A @ 76.76.21.21, CNAME www cname.vercel-dns.com; продление до 18.12.2027, в ноябре 2027 перенести на Spaceship — дешевле).
- Языки: ru, en, vi, de, es. Список готовых в content/site/langs.json ("ready"); тексты content/site/<lang>.ts и js-<lang>.json; скрипты: node tools/site/build-js.mjs. Автоопределение языка в proxy.ts, переключатель языка в docs/new-design/site/ui.js.
- Первый экран: 3D-стол мастера (docs/new-design/site/home.js, блок «3D-стол мастера», window.bsDesk — услуги/цены/ссылки). Логотип с эффектом и плашки — public/nd/extras.js и style.css.
- Производительность: LOW-режим для слабых устройств (≤4 ядер/памяти) в home.js.
- Дальше: проработать предметы стола (клик по любой части телефона/ноутбука, детали моделей); www → без www редирект; проверить доступ из России; почта mikhail@botsmithstudio.com (Namecheap Email Forwarding → Gmail); Вебмастер/Search Console.

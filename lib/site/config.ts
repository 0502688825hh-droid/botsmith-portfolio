// Адрес сайта в одном месте: canonical, hreflang, sitemap, robots, Open Graph.
// Когда появится свой домен, впишите его в переменную NEXT_PUBLIC_SITE_URL на Vercel
// (или поменяйте значение по умолчанию здесь).
export const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://botsmith-portfolio.vercel.app").replace(/\/$/, "");

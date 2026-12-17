import { htmlResponse, isSiteLang, renderSitePage, SITE_LANGS } from "@/lib/site/render";

// Главная нового сайта: готовый HTML с сервера, тексты из content/site/*.ts.
export function generateStaticParams() {
  return SITE_LANGS.map((lang) => ({ lang }));
}

export async function GET(_req: Request, { params }: RouteContext<"/[lang]">) {
  const { lang } = await params;
  if (!isSiteLang(lang)) return htmlResponse(renderSitePage("404", "ru"), 404);
  return htmlResponse(renderSitePage("home", lang));
}

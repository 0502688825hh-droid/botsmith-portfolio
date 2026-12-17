import { htmlResponse, isSiteLang, renderSitePage, SITE_LANGS, SITE_SLUGS } from "@/lib/site/render";

// 27 страниц решений и каталог /resheniya.
export function generateStaticParams() {
  return SITE_LANGS.flatMap((lang) => SITE_SLUGS.map((slug) => ({ lang, slug })));
}

export async function GET(_req: Request, { params }: RouteContext<"/[lang]/[slug]">) {
  const { lang, slug } = await params;
  const l = isSiteLang(lang) ? lang : "ru";
  if (!isSiteLang(lang) || !SITE_SLUGS.includes(slug)) return htmlResponse(renderSitePage("404", l), 404);
  return htmlResponse(renderSitePage(slug, lang));
}

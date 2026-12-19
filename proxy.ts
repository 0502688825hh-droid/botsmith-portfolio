import { NextResponse, type NextRequest } from "next/server";
import LANGS_CFG from "@/content/site/langs.json";

// "/" → язык браузера, если он готов (langs.json), русскоязычные СНГ → "/ru", иначе "/en".
export function proxy(request: NextRequest) {
  // www.botsmithstudio.com/... → botsmithstudio.com/... (один адрес для поисковиков)
  const host = request.headers.get("host") ?? "";
  // Боевой сайт на *.vercel.app → основной домен (превью-сборки не трогаем)
  if (host.endsWith(".vercel.app") && process.env.VERCEL_ENV === "production") {
    const u = request.nextUrl.clone();
    u.protocol = "https:";
    u.host = "botsmithstudio.com";
    u.port = "";
    return NextResponse.redirect(u, 308);
  }
  if (host.startsWith("www.")) {
    const u = request.nextUrl.clone();
    u.host = host.slice(4);
    u.port = "";
    return NextResponse.redirect(u, 308);
  }
  if (request.nextUrl.pathname !== "/") return NextResponse.next();
  const accept = request.headers.get("accept-language") ?? "";
  const primary = accept.split(",")[0]?.trim().toLowerCase() ?? "";
  const code = primary.slice(0, 2);
  const lang = /^(ru|uk|be|kk)\b/.test(primary) ? "ru" : LANGS_CFG.ready.includes(code) ? code : "en";
  const url = request.nextUrl.clone();
  url.pathname = `/${lang}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next/|nd/|api/|favicon).*)"] };

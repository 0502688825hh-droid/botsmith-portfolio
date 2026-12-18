import { NextResponse, type NextRequest } from "next/server";
import LANGS_CFG from "@/content/site/langs.json";

// "/" → язык браузера, если он готов (langs.json), русскоязычные СНГ → "/ru", иначе "/en".
export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept-language") ?? "";
  const primary = accept.split(",")[0]?.trim().toLowerCase() ?? "";
  const code = primary.slice(0, 2);
  const lang = /^(ru|uk|be|kk)\b/.test(primary) ? "ru" : LANGS_CFG.ready.includes(code) ? code : "en";
  const url = request.nextUrl.clone();
  url.pathname = `/${lang}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/"] };

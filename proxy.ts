import { NextResponse, type NextRequest } from "next/server";

// "/" → "/ru" for Russian-speaking browsers, otherwise "/en".
export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept-language") ?? "";
  const primary = accept.split(",")[0]?.trim().toLowerCase() ?? "";
  const lang = /^(ru|uk|be|kk)\b/.test(primary) ? "ru" : "en";
  const url = request.nextUrl.clone();
  url.pathname = `/${lang}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/"] };

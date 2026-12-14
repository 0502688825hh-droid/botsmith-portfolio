import { answer } from "@/lib/assistant";
import { clientIp } from "@/lib/clientIp";
import { isLang } from "@/content";

export async function POST(request: Request) {
  let body: { q?: unknown; lang?: unknown } = {};
  try {
    body = await request.json();
  } catch {}
  const q = typeof body.q === "string" ? body.q.trim() : "";
  const lang = typeof body.lang === "string" && isLang(body.lang) ? body.lang : "en";
  if (!q || q.length > 300) return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  const result = await answer(q, lang, clientIp(request));
  return Response.json({ ok: true, ...result });
}

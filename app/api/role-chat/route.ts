import { parseRequest, roleReply } from "@/lib/roleChat";
import { clientIp } from "@/lib/clientIp";

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 16_000) return Response.json({ ok: false, error: "too_long" }, { status: 413 });
  let body: unknown = null;
  try {
    body = JSON.parse(raw);
  } catch {}
  const parsed = parseRequest(body);
  if ("error" in parsed) return Response.json({ ok: false, error: parsed.error }, { status: 400 });
  const result = await roleReply(parsed, clientIp(request));
  return Response.json({ ok: true, ...result });
}

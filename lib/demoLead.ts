import { rateLimit } from "./rateLimit";
import { sendTelegram } from "./telegram";

export const LEAD_STEPS = ["received", "checked", "saved", "notified"] as const;
const HOUR = 60 * 60 * 1000;
const LIMITS = { name: 80, contact: 120, task: 1000 } as const;

type Result = { status: number; body: Record<string, unknown> };

function field(input: Record<string, unknown>, key: keyof typeof LIMITS): string | null {
  const v = input[key];
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t.length > 0 && t.length <= LIMITS[key] ? t : null;
}

export async function handleDemoLead(input: unknown, ip: string): Promise<Result> {
  if (!input || typeof input !== "object") return { status: 400, body: { ok: false, error: "invalid" } };
  const data = input as Record<string, unknown>;
  const name = field(data, "name");
  const contact = field(data, "contact");
  const task = field(data, "task");
  if (!name || !contact || !task) return { status: 400, body: { ok: false, error: "invalid" } };

  if (!rateLimit(`lead:${ip}`, 5, HOUR)) return { status: 429, body: { ok: false, error: "rate_limited" } };

  const steps = [...LEAD_STEPS];
  // Honeypot: bots fill the hidden "website" field. Pretend success, send nothing.
  if (typeof data.website === "string" && data.website.trim() !== "") {
    return { status: 200, body: { ok: true, steps, sent: false } };
  }

  const { sent } = await sendTelegram(`🧪 Botsmith demo lead\n👤 ${name}\n📨 ${contact}\n📝 ${task}`);
  return { status: 200, body: { ok: true, steps, sent } };
}

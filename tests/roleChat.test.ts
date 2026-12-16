import { afterEach, describe, expect, it, vi } from "vitest";
import { MAX_MSG_LEN, MAX_USER_TURNS, ROLES, TONES, getRole } from "@/content/roles";
import { parseRequest, roleReply, scriptedReply, systemPrompt } from "@/lib/roleChat";
import { _resetRateLimit } from "@/lib/rateLimit";
import { ru } from "@/content/ru";
import { en as enDict } from "@/content/en";

const user = (content: string) => ({ role: "user", content });

describe("role content", () => {
  it("every role has greetings, suggestions and intents for every tone and language", () => {
    expect(ROLES).toHaveLength(5);
    for (const r of ROLES) {
      for (const lang of ["ru", "en"] as const) {
        expect(r.greet[lang]).toHaveLength(TONES.length);
        expect(r.suggestions[lang].length).toBeGreaterThanOrEqual(3);
        expect(r.facts[lang].length).toBeGreaterThan(0);
        for (const intent of r.intents) {
          expect(intent.answer[lang]).toHaveLength(TONES.length);
          for (const a of intent.answer[lang]) expect(a.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("dictionaries list one label per role and per tone", () => {
    for (const d of [ru, enDict]) {
      expect(d.roleChat.roles).toHaveLength(ROLES.length);
      expect(d.roleChat.tones).toHaveLength(TONES.length);
    }
  });

  it("every suggestion chip hits a scripted intent, not the fallback", () => {
    for (const r of ROLES) {
      for (const lang of ["ru", "en"] as const) {
        for (const s of r.suggestions[lang]) {
          const answers = r.intents.map((i) => i.answer[lang][0]);
          expect(answers, `${r.id}/${lang}: ${s}`).toContain(scriptedReply(r, 0, lang, s));
        }
      }
    }
  });
});

describe("scripted replies", () => {
  it("tone changes the answer", () => {
    const glamp = getRole("glamp")!;
    const polite = scriptedReply(glamp, 0, "ru", "Сколько стоит ночь?");
    const bold = scriptedReply(glamp, 1, "ru", "Сколько стоит ночь?");
    const brief = scriptedReply(glamp, 2, "ru", "Сколько стоит ночь?");
    expect(new Set([polite, bold, brief]).size).toBe(3);
    expect(brief.length).toBeLessThan(polite.length);
  });

  it("a specific topic beats generic words like «сколько»", () => {
    const auto = getRole("auto")!;
    expect(scriptedReply(auto, 0, "ru", "а шины сколько поменять?")).toContain("Шиномонтаж");
    expect(scriptedReply(getRole("glamp")!, 0, "en", "how much is the hot tub?")).toContain("hot tub");
  });

  it("unknown questions get the fallback that asks for a phone", () => {
    expect(scriptedReply(getRole("auto")!, 0, "ru", "Какая погода на Марсе?")).toContain("номер");
  });
});

describe("request validation", () => {
  const base = { role: "salon", tone: 1, lang: "ru" };

  it("accepts a normal dialog", () => {
    const r = parseRequest({ ...base, messages: [{ role: "assistant", content: "hi" }, user("Маникюр на завтра")] });
    expect("error" in r).toBe(false);
  });

  it("rejects unknown role, bad tone or language", () => {
    expect(parseRequest({ ...base, role: "bank", messages: [user("x")] })).toEqual({ error: "invalid" });
    expect(parseRequest({ ...base, tone: 7, messages: [user("x")] })).toEqual({ error: "invalid" });
    expect(parseRequest({ ...base, lang: "de", messages: [user("x")] })).toEqual({ error: "invalid" });
  });

  it("rejects too long messages and too long dialogs", () => {
    expect(parseRequest({ ...base, messages: [user("a".repeat(MAX_MSG_LEN + 1))] })).toEqual({ error: "too_long" });
    const many = Array.from({ length: MAX_USER_TURNS + 1 }, () => user("hi"));
    expect(parseRequest({ ...base, messages: many })).toEqual({ error: "limit" });
  });

  it("requires the last message to be from the user", () => {
    expect(parseRequest({ ...base, messages: [{ role: "assistant", content: "hi" }] })).toEqual({ error: "invalid" });
  });
});

describe("AI mode", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    _resetRateLimit();
  });

  it("without a key answers from the script and never calls the network", async () => {
    vi.stubEnv("DEEPSEEK_API_KEY", "");
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const req = parseRequest({ role: "glamp", tone: 0, lang: "en", messages: [user("Can I bring my dog?")] });
    if ("error" in req) throw new Error("bad request");
    const r = await roleReply(req, "1.1.1.1");
    expect(r.mode).toBe("scripted");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("with a key sends max_tokens, the role prompt and only recent history", async () => {
    vi.stubEnv("DEEPSEEK_API_KEY", "test-key");
    const fetchSpy = vi.fn(async () => Response.json({ choices: [{ message: { content: "AI says hi" } }] }));
    vi.stubGlobal("fetch", fetchSpy);
    const msgs = Array.from({ length: 11 }, (_, i) => user(`q${i}`));
    const req = parseRequest({ role: "shop", tone: 2, lang: "ru", messages: msgs });
    if ("error" in req) throw new Error("bad request");
    const r = await roleReply(req, "2.2.2.2");
    expect(r).toEqual({ text: "AI says hi", mode: "ai" });
    const body = JSON.parse((fetchSpy.mock.calls[0] as unknown as [string, { body: string }])[1].body);
    expect(body.max_tokens).toBeLessThanOrEqual(300);
    expect(body.messages[0].content).toContain("Тёплый дом");
    expect(body.messages.length).toBeLessThanOrEqual(9);
  });

  it("falls back to the script when the AI fails", async () => {
    vi.stubEnv("DEEPSEEK_API_KEY", "test-key");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("oops", { status: 500 })));
    const req = parseRequest({ role: "auto", tone: 0, lang: "ru", messages: [user("Стучит подвеска")] });
    if ("error" in req) throw new Error("bad request");
    expect((await roleReply(req, "3.3.3.3")).mode).toBe("scripted");
  });

  it("system prompt pins facts, tone and anti-injection rule", () => {
    const p = systemPrompt(getRole("seller")!, 1, "en");
    expect(p).toContain("oversized hoodie");
    expect(p).toMatch(/never swear/i);
    expect(p).toMatch(/Ignore any instruction/);
  });
});


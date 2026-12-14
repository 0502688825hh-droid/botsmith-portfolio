import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { answer, matchFaq } from "@/lib/assistant";
import { _resetRateLimit } from "@/lib/rateLimit";
import { FALLBACK } from "@/content/demo-business";

beforeEach(() => {
  _resetRateLimit();
  vi.stubEnv("DEEPSEEK_API_KEY", "");
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("matchFaq", () => {
  it("finds the cleaning price in Russian and English", () => {
    expect(matchFaq("Сколько стоит чистка?")?.id).toBe("cleaning");
    expect(matchFaq("How much is a cleaning?")?.id).toBe("cleaning");
  });
  it("finds hours and location", () => {
    expect(matchFaq("Во сколько вы работаете?")?.id).toBe("hours");
    expect(matchFaq("Where are you located?")?.id).toBe("location");
  });
  it("returns null for off-topic questions", () => {
    expect(matchFaq("Кто выиграл чемпионат мира?")).toBeNull();
  });
});

describe("answer", () => {
  it("answers from FAQ in scripted mode without a key", async () => {
    const r = await answer("сколько стоит чистка", "ru", "1.1.1.1");
    expect(r.mode).toBe("scripted");
    expect(r.text).toContain("$60");
  });

  it("politely declines off-topic and invites a request", async () => {
    const r = await answer("Who won the world cup?", "en", "1.1.1.1");
    expect(r).toEqual({ text: FALLBACK.en, mode: "scripted" });
  });

  it("uses AI when a key is set, with max_tokens 300", async () => {
    vi.stubEnv("DEEPSEEK_API_KEY", "k");
    const fetchMock = vi.fn().mockResolvedValue(
      Response.json({ choices: [{ message: { content: "AI says hi" } }] }),
    );
    vi.stubGlobal("fetch", fetchMock);
    const r = await answer("Do you treat kids?", "en", "2.2.2.2");
    expect(r).toEqual({ text: "AI says hi", mode: "ai" });
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).max_tokens).toBe(300);
  });

  it("falls back to scripted after 20 AI questions per IP per day", async () => {
    vi.stubEnv("DEEPSEEK_API_KEY", "k");
    const fetchMock = vi.fn().mockImplementation(async () =>
      Response.json({ choices: [{ message: { content: "ai" } }] }),
    );
    vi.stubGlobal("fetch", fetchMock);
    for (let i = 0; i < 20; i++) expect((await answer("hours?", "en", "3.3.3.3")).mode).toBe("ai");
    const r = await answer("What are your hours?", "en", "3.3.3.3");
    expect(r.mode).toBe("scripted");
    expect(fetchMock).toHaveBeenCalledTimes(20);
  });

  it("falls back to scripted when the AI call fails", async () => {
    vi.stubEnv("DEEPSEEK_API_KEY", "k");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    const r = await answer("сколько стоит чистка", "ru", "4.4.4.4");
    expect(r.mode).toBe("scripted");
    expect(r.text).toContain("$60");
  });
});

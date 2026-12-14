import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { handleDemoLead } from "@/lib/demoLead";
import { _resetRateLimit, rateLimit } from "@/lib/rateLimit";
import { sendTelegram } from "@/lib/telegram";

const valid = { name: "Anna", contact: "@anna", task: "Need a booking bot" };

describe("rateLimit", () => {
  beforeEach(() => _resetRateLimit());
  it("allows up to limit, then blocks", () => {
    for (let i = 0; i < 5; i++) expect(rateLimit("ip", 5, 3_600_000)).toBe(true);
    expect(rateLimit("ip", 5, 3_600_000)).toBe(false);
    expect(rateLimit("other", 5, 3_600_000)).toBe(true);
  });
});

describe("handleDemoLead", () => {
  beforeEach(() => {
    _resetRateLimit();
    vi.unstubAllEnvs();
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "");
    vi.stubEnv("TELEGRAM_CHAT_ID", "");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("valid input returns 4 steps and sent:false without env", async () => {
    const r = await handleDemoLead(valid, "1.1.1.1");
    expect(r.status).toBe(200);
    expect(r.body).toEqual({ ok: true, steps: ["received", "checked", "saved", "notified"], sent: false });
  });

  it("filled honeypot is accepted silently and never sent", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "t");
    vi.stubEnv("TELEGRAM_CHAT_ID", "c");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const r = await handleDemoLead({ ...valid, website: "http://spam" }, "1.1.1.2");
    expect(r.body).toMatchObject({ ok: true, sent: false });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("6th submission from one IP within an hour gets 429", async () => {
    for (let i = 0; i < 5; i++) expect((await handleDemoLead(valid, "9.9.9.9")).status).toBe(200);
    const r = await handleDemoLead(valid, "9.9.9.9");
    expect(r.status).toBe(429);
    expect(r.body).toEqual({ ok: false, error: "rate_limited" });
  });

  it("rejects empty or oversized fields with 400", async () => {
    expect((await handleDemoLead({ ...valid, name: " " }, "2.2.2.2")).status).toBe(400);
    expect((await handleDemoLead({ ...valid, task: "x".repeat(1001) }, "2.2.2.3")).status).toBe(400);
    expect((await handleDemoLead(null, "2.2.2.4")).status).toBe(400);
  });

  it("sends to Telegram when env is set", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "tok");
    vi.stubEnv("TELEGRAM_CHAT_ID", "42");
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const r = await handleDemoLead(valid, "3.3.3.3");
    expect(r.body).toMatchObject({ ok: true, sent: true });
    expect(fetchMock.mock.calls[0][0]).toBe("https://api.telegram.org/bottok/sendMessage");
  });
});

describe("sendTelegram", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });
  it("returns sent:false when Telegram fails, without throwing", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "tok");
    vi.stubEnv("TELEGRAM_CHAT_ID", "42");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network")));
    expect(await sendTelegram("hi")).toEqual({ sent: false });
  });
});

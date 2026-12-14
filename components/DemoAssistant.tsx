"use client";

import { useState, type FormEvent } from "react";
import type { Dict, Lang } from "@/content/types";

type Msg = { from: "user" | "bot"; text: string };

export function DemoAssistant({ t, lang }: { t: Dict["demos"]["assistant"]; lang: Lang }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);

  async function ask(question: string) {
    const text = question.trim().slice(0, 300);
    if (!text || busy) return;
    setMsgs((m) => [...m, { from: "user", text }]);
    setQ("");
    setBusy(true);
    try {
      const res = await fetch("/api/demo-assistant", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ q: text, lang }),
      });
      const data = (await res.json()) as { ok: boolean; text?: string };
      setMsgs((m) => [...m, { from: "bot", text: data.ok && data.text ? data.text : "…" }]);
    } catch {
      setMsgs((m) => [...m, { from: "bot", text: "…" }]);
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void ask(q);
  }

  return (
    <div>
      <p className="mb-3 text-xs text-zinc-500">{t.businessNote}</p>
      <div data-testid="chat-log" aria-live="polite" className="h-48 space-y-2 overflow-y-auto rounded-lg border border-line bg-ink p-3 text-sm">
        {msgs.map((m, i) => (
          <p
            key={i}
            data-from={m.from}
            className={m.from === "user" ? "ml-8 rounded-lg bg-forge/15 p-2 text-right" : "mr-8 rounded-lg bg-panel p-2 text-zinc-300"}
          >
            {m.text}
          </p>
        ))}
        {busy ? <p className="mr-8 animate-pulse p-2 text-zinc-500">…</p> : null}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {t.suggestions.map((s) => (
          <button key={s} type="button" onClick={() => void ask(s)} className="rounded-full border border-line px-3 py-1 text-xs text-zinc-400 hover:border-forge hover:text-forge">
            {s}
          </button>
        ))}
      </div>
      <form onSubmit={onSubmit} className="mt-3 flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          maxLength={300}
          placeholder={t.placeholder}
          aria-label={t.placeholder}
          className="min-w-0 flex-1 rounded-lg border border-line bg-ink px-3 py-2 text-sm outline-none focus:border-forge"
        />
        <button type="submit" disabled={busy} className="rounded-lg btn-primary px-4 text-sm font-semibold disabled:opacity-60">
          {t.send}
        </button>
      </form>
    </div>
  );
}

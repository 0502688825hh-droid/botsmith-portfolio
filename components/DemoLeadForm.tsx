"use client";

import { useState, type FormEvent } from "react";
import type { Dict } from "@/content/types";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "done"; sent: boolean; shown: number }
  | { kind: "error"; message: string };

const input =
  "w-full rounded-lg border border-line bg-ink px-3 py-2 text-sm outline-none placeholder:text-zinc-600 focus:border-forge";

export function DemoLeadForm({ t, demoMode }: { t: Dict["demos"]["lead"]; demoMode: string }) {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/demo-lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form)),
      });
      if (res.status === 429) return setState({ kind: "error", message: t.tooMany });
      const data = (await res.json()) as { ok: boolean; sent?: boolean };
      if (!res.ok || !data.ok) return setState({ kind: "error", message: t.error });
      const sent = Boolean(data.sent);
      for (let i = 1; i <= t.steps.length; i++) {
        setState({ kind: "done", sent, shown: i });
        await new Promise((r) => setTimeout(r, 350));
      }
    } catch {
      setState({ kind: "error", message: t.error });
    }
  }

  if (state.kind === "done") {
    return (
      <div data-testid="lead-result">
        <ol className="space-y-2 text-sm">
          {t.steps.slice(0, state.shown).map((s) => (
            <li key={s} className="flex items-center gap-2">
              <span className="text-forge">✓</span> {s}
            </li>
          ))}
        </ol>
        {!state.sent && state.shown === t.steps.length ? (
          <p data-testid="demo-mode" className="mt-4 rounded-lg bg-forge/10 p-3 text-xs text-forge-soft">
            {demoMode}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input name="name" required maxLength={80} placeholder={t.name} aria-label={t.name} className={input} />
      <input name="contact" required maxLength={120} placeholder={t.contact} aria-label={t.contact} className={input} />
      <textarea name="task" required maxLength={1000} rows={3} placeholder={t.task} aria-label={t.task} className={input} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {state.kind === "error" ? <p className="text-sm text-red-400">{state.message}</p> : null}
      <button
        type="submit"
        disabled={state.kind === "sending"}
        className="w-full rounded-full btn-primary px-4 py-2.5 text-sm font-semibold disabled:opacity-60"
      >
        {state.kind === "sending" ? t.sending : t.submit}
      </button>
    </form>
  );
}

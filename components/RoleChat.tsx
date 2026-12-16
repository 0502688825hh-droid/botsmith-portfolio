"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { MAX_MSG_LEN, MAX_USER_TURNS, ROLES } from "@/content/roles";
import type { Dict, Lang } from "@/content/types";

type Msg = { role: "user" | "assistant"; content: string; mode?: "scripted" | "ai" };

function greeting(roleIdx: number, tone: number, lang: Lang): Msg[] {
  return [{ role: "assistant", content: ROLES[roleIdx].greet[lang][tone] }];
}

export function RoleChat({ t, lang, glampUrl }: { t: Dict["roleChat"]; lang: Lang; glampUrl: string }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [tone, setTone] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>(() => greeting(0, 0, lang));
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const log = useRef<HTMLDivElement>(null);

  const role = ROLES[roleIdx];
  const used = msgs.filter((m) => m.role === "user").length;
  const left = MAX_USER_TURNS - used;

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  function restart(nextRole = roleIdx, nextTone = tone) {
    setRoleIdx(nextRole);
    setTone(nextTone);
    setMsgs(greeting(nextRole, nextTone, lang));
    setError("");
    setQ("");
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy || left <= 0) return;
    if (content.length > MAX_MSG_LEN) {
      setError(t.tooLong);
      return;
    }
    const next: Msg[] = [...msgs, { role: "user", content }];
    setMsgs(next);
    setQ("");
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/role-chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ role: role.id, tone, lang, messages: next.map(({ role, content }) => ({ role, content })) }),
      });
      const data = (await res.json()) as { ok: boolean; text?: string; mode?: "scripted" | "ai" };
      if (data.ok && data.text) setMsgs((m) => [...m, { role: "assistant", content: data.text!, mode: data.mode }]);
      else setError(t.error);
    } catch {
      setError(t.error);
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(q);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.25fr]" data-testid="role-chat">
      <div className="min-w-0 space-y-6">
        <fieldset>
          <legend className="mb-3 text-sm uppercase tracking-wider text-muted">{t.roleLabel}</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
            {ROLES.map((r, i) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={i === roleIdx}
                onClick={() => restart(i, tone)}
                className={`flex items-center gap-2 rounded-2xl border px-3 py-3 text-left text-sm transition ${
                  i === roleIdx ? "border-forge bg-forge/15 text-white" : "border-line bg-panel/60 text-zinc-300 hover:border-forge/60"
                }`}
              >
                <span aria-hidden="true" className="text-lg">{r.emoji}</span>
                <span>{t.roles[i]}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-sm uppercase tracking-wider text-muted">{t.toneLabel}</legend>
          <div className="inline-flex rounded-full border border-line bg-panel/60 p-1">
            {t.tones.map((label, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={i === tone}
                onClick={() => restart(roleIdx, i)}
                className={`rounded-full px-4 py-2 text-sm transition ${i === tone ? "btn-primary font-semibold" : "text-zinc-300 hover:text-white"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="text-sm leading-relaxed text-muted">{t.note}</p>
        {glampUrl ? (
          <a
            href={glampUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="glamp-demo"
            className="glow-border block rounded-2xl p-5 transition hover:-translate-y-0.5"
          >
            <p className="font-display font-medium">🏕 {t.glamp.title}</p>
            <p className="mt-1 text-sm text-muted">{t.glamp.text}</p>
            <p className="mt-3 text-sm font-semibold text-spark">{t.glamp.cta} →</p>
          </a>
        ) : null}
      </div>

      <div className="glow-border min-w-0 rounded-[28px] p-1 shadow-[0_40px_120px_-40px_rgb(109_75_255/0.7)]">
        <div className="flex h-full flex-col overflow-hidden rounded-[24px] bg-[#0a0f2a]">
          <div className="flex items-center gap-3 border-b border-line/70 px-5 py-4">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-forge to-spark text-lg" aria-hidden="true">
              {role.emoji}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold" data-testid="role-business">{role.business[lang]}</p>
              <p className="text-xs text-spark">{t.tones[tone]}</p>
            </div>
            <button type="button" onClick={() => restart()} className="shrink-0 rounded-full border border-line px-3 py-1 text-xs text-zinc-400 hover:border-forge hover:text-white">
              {t.reset}
            </button>
          </div>
          <div ref={log} data-testid="role-log" aria-live="polite" className="flex h-[340px] flex-col gap-3 overflow-y-auto px-4 py-5 text-sm sm:h-[380px]">
            {msgs.map((m, i) =>
              m.role === "user" ? (
                <p key={i} data-from="user" className="pop-in ml-10 self-end whitespace-pre-line break-words rounded-2xl rounded-br-md bg-forge px-4 py-2.5 text-white">
                  {m.content}
                </p>
              ) : (
                <div key={i} data-from="bot" className="pop-in mr-10 self-start">
                  <p className="whitespace-pre-line break-words rounded-2xl rounded-bl-md bg-white/[0.07] px-4 py-2.5 text-zinc-200">{m.content}</p>
                  {m.mode ? <span className="mt-1 block text-[11px] text-zinc-500">{m.mode === "ai" ? t.ai : t.scripted}</span> : null}
                </div>
              ),
            )}
            {busy ? (
              <p className="flex gap-1 self-start rounded-2xl bg-white/[0.07] px-4 py-3" aria-hidden="true">
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-zinc-300" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-zinc-300" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-zinc-300" />
              </p>
            ) : null}
          </div>
          <div className="border-t border-line/70 p-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {role.suggestions[lang].map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={busy || left <= 0}
                  onClick={() => void send(s)}
                  className="rounded-full border border-line px-3 py-1 text-xs text-zinc-300 hover:border-spark hover:text-spark disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>
            {left <= 0 ? (
              <p className="rounded-xl bg-forge/10 p-3 text-sm text-forge-soft" data-testid="role-limit">{t.limit}</p>
            ) : (
              <form onSubmit={onSubmit} className="flex gap-2">
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  maxLength={MAX_MSG_LEN}
                  placeholder={t.placeholder}
                  aria-label={t.placeholder}
                  className="min-w-0 flex-1 rounded-xl border border-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-forge"
                />
                <button type="submit" disabled={busy || !q.trim()} className="btn-primary rounded-xl px-4 text-sm font-semibold disabled:opacity-60">
                  {t.send}
                </button>
              </form>
            )}
            <div className="mt-2 flex justify-between gap-3 text-[11px] text-zinc-500">
              <span>{t.left.replace("{n}", String(Math.max(left, 0)))}</span>
              {error ? <span className="text-amber-300">{error}</span> : <span>{q.length}/{MAX_MSG_LEN}</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import type { Dict } from "@/content/types";

type Booked = { service: string; slot: string; name: string; sent: boolean };

function Choice({ name, options, value, onChange, legend }: { name: string; options: string[]; value: string; onChange: (v: string) => void; legend: string }) {
  return (
    <fieldset>
      <legend className="mb-2 text-xs uppercase tracking-wider text-zinc-500">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className={`cursor-pointer rounded-full border px-3 py-1 text-sm ${value === o ? "border-forge bg-forge/15 text-forge-soft" : "border-line text-zinc-400 hover:border-zinc-500"}`}
          >
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function DemoBooking({ t, demoMode, errors }: { t: Dict["demos"]["booking"]; demoMode: string; errors: { tooMany: string; error: string } }) {
  const [service, setService] = useState("");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [booked, setBooked] = useState<Booked | null>(null);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!service || !slot || !name.trim()) return;
    setBusy(true);
    setError("");
    let sent = false;
    try {
      const res = await fetch("/api/demo-lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: name.trim(), contact: "booking demo", task: `Booking: ${service}, ${slot}` }),
      });
      if (!res.ok) {
        setBusy(false);
        return setError(res.status === 429 ? errors.tooMany : errors.error);
      }
      const data = (await res.json()) as { sent?: boolean };
      sent = Boolean(data.sent);
    } catch {
      setBusy(false);
      return setError(errors.error);
    }
    setBusy(false);
    setBooked({ service, slot, name: name.trim(), sent });
  }

  if (booked) {
    return (
      <div data-testid="booking-done" className="rounded-lg border border-forge/40 bg-forge/10 p-4 text-sm">
        <p className="text-base font-semibold text-forge-soft">✓ {t.done}</p>
        <p className="mt-2 text-zinc-300">
          {booked.name} · {booked.service} · {booked.slot}
        </p>
        {!booked.sent ? <p className="mt-3 text-xs text-zinc-500">{demoMode}</p> : null}
        <button
          type="button"
          onClick={() => {
            setBooked(null);
            setService("");
            setSlot("");
            setName("");
          }}
          className="mt-4 text-xs text-forge underline"
        >
          {t.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Choice name="service" legend={t.service} options={t.services} value={service} onChange={setService} />
      <Choice name="slot" legend={t.slot} options={t.slots} value={slot} onChange={setSlot} />
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        maxLength={80}
        placeholder={t.name}
        aria-label={t.name}
        className="w-full rounded-lg border border-line bg-ink px-3 py-2 text-sm outline-none focus:border-forge"
      />
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
      <button
        type="submit"
        disabled={busy || !service || !slot || !name.trim()}
        className="w-full rounded-full bg-forge px-4 py-2.5 text-sm font-semibold text-ink hover:bg-forge-soft disabled:opacity-50"
      >
        {t.confirm}
      </button>
    </form>
  );
}

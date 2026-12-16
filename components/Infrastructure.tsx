import type { Dict } from "@/content/types";
import { InfraTerminal } from "./InfraTerminal";
import { Section } from "./ui";

// Desktop: three paths converge into the server (or fan out of it). Mobile: one vertical arrow.
function Connector({ fanOut = false }: { fanOut?: boolean }) {
  const paths = fanOut
    ? ["M0 100 C40 100 40 20 80 20", "M0 100 L80 100", "M0 100 C40 100 40 180 80 180"]
    : ["M0 20 C40 20 40 100 80 100", "M0 100 L80 100", "M0 180 C40 180 40 100 80 100"];
  return (
    <>
      <svg viewBox="0 0 80 200" className="hidden h-48 w-20 self-center lg:block" aria-hidden="true">
        {paths.map((d) => (
          <g key={d}>
            <path d={d} fill="none" stroke="rgb(139 108 255 / 0.25)" strokeWidth="2" />
            <path d={d} fill="none" stroke="#3ee6d4" strokeWidth="2" className="flow-line" />
          </g>
        ))}
      </svg>
      <svg viewBox="0 0 20 48" className="mx-auto h-12 w-5 lg:hidden" aria-hidden="true">
        <path d="M10 0 L10 48" fill="none" stroke="rgb(139 108 255 / 0.25)" strokeWidth="2" />
        <path d="M10 0 L10 48" fill="none" stroke="#3ee6d4" strokeWidth="2" className="flow-line" />
      </svg>
    </>
  );
}

export function Infrastructure({ d }: { d: Dict }) {
  const t = d.infra;
  const [inputs, server, outputs] = t.columns;
  const column = (c: { title: string; items: string[] }, center = false) => (
    <div className={`min-w-0 rounded-3xl p-5 ${center ? "glow-border pulse-node" : "border border-line bg-panel/50"}`}>
      <p className={`font-display text-sm font-medium ${center ? "text-spark" : "text-forge-soft"}`}>{c.title}</p>
      <ul className="mt-4 space-y-2">
        {c.items.map((it) => (
          <li key={it} className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-3 py-2 text-sm text-zinc-200">
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${center ? "bg-spark" : "bg-forge"}`} aria-hidden="true" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <Section id="infra" title={t.title} subtitle={t.subtitle}>
      <p className="mb-4 text-xs uppercase tracking-wider text-muted">{t.example}</p>
      <div data-testid="infra-diagram" className="grid items-stretch lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {column(inputs)}
        <Connector />
        {column(server, true)}
        <Connector fanOut />
        {column(outputs)}
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <InfraTerminal lines={t.terminal} />
        <div className="grid gap-3 sm:grid-cols-2">
          {t.cards.map((c) => (
            <div key={c.title} className="min-w-0 rounded-2xl border border-line bg-panel/50 p-5">
              <h3 className="font-display text-base font-medium">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

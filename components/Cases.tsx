import Image from "next/image";
import type { Dict } from "@/content/types";
import { Section } from "./ui";

export function Cases({ d }: { d: Dict }) {
  const items = d.cases.items.filter((c) => c.published);
  return (
    <Section id="cases" title={d.cases.title} subtitle={d.cases.subtitle}>
      <div className="space-y-20">
        {items.map((c, i) => (
          <article key={c.id} data-case={c.id} className="grid items-center gap-10 lg:grid-cols-2">
            <div className={`relative min-w-0 ${i % 2 ? "lg:order-2" : ""}`}>
              <div className="absolute -inset-3 -z-10 sm:-inset-6 rounded-[40px] bg-gradient-to-br from-forge/25 via-transparent to-spark/20 blur-2xl" aria-hidden="true" />
              {c.images[0] ? (
                <div className="glow-border overflow-hidden rounded-2xl p-0">
                  <div className="flex gap-1.5 border-b border-line/70 bg-[#0a0f2a] px-4 py-3" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <Image
                    src={c.images[0]}
                    alt={c.title}
                    width={1280}
                    height={800}
                    className="aspect-[16/11] w-full object-cover object-left-top"
                  />
                </div>
              ) : null}
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-2xl font-bold leading-snug">{c.title}</h3>
              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="font-semibold text-forge-soft">{d.cases.labels.problem}</dt>
                  <dd className="mt-1.5 leading-relaxed text-muted">{c.problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-spark">{d.cases.labels.solution}</dt>
                  <dd className="mt-1.5 leading-relaxed text-zinc-300">{c.solution}</dd>
                </div>
              </dl>
              {c.result && (
                <p className="mt-6 rounded-2xl border border-spark/30 bg-spark/10 px-4 py-3 font-semibold leading-snug text-zinc-50">
                  <span className="mr-2 text-spark">{d.cases.labels.result}:</span>
                  {c.result}
                </p>
              )}
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={d.cases.labels.stack}>
                {c.stack.map((s) => (
                  <li key={s} className="rounded-lg border border-line bg-panel/70 px-2.5 py-1 text-sm text-zinc-300">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

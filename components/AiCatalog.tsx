import type { Dict, Lang } from "@/content/types";
import { CONTACT_TELEGRAM } from "@/content/contacts";
import { Section } from "./ui";

// Same December 2026 CBR snapshot the estimate calculator uses (components/Solutions.tsx).
const RUB_PER_USD = 82.7937;

export function rubles(usd: number): string {
  const rub = Math.round((usd * RUB_PER_USD) / 1000) * 1000;
  return `${rub.toLocaleString("ru-RU").replace(/\s/g, " ")} ₽`;
}

export function AiCatalog({ d, lang }: { d: Dict; lang: Lang }) {
  const t = d.aiCatalog;
  return (
    <Section id="ai-services" title={t.title} subtitle={t.subtitle}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.items.map((it, i) => {
          const text = encodeURIComponent(t.message.replace("{title}", it.title));
          return (
            <article
              key={it.title}
              data-testid="ai-service"
              className={`glow-border group flex min-w-0 flex-col rounded-3xl p-6 transition hover:-translate-y-1 ${i === 0 ? "lg:col-span-2" : ""}`}
            >
              <h3 className="font-display text-lg font-medium">{it.title}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{it.text}</p>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="bg-gradient-to-r from-forge-soft to-spark bg-clip-text font-display text-2xl font-bold text-transparent">
                    {t.from} ${it.usd}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {lang === "ru" ? `≈ ${rubles(it.usd)} · ` : ""}
                    {t.days}: {it.days}
                  </p>
                </div>
                <a
                  href={`https://t.me/${CONTACT_TELEGRAM}?text=${text}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-forge/60 px-4 py-2 text-sm font-semibold text-forge-soft transition group-hover:bg-forge group-hover:text-white"
                >
                  {t.discuss}
                </a>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-6 text-sm text-zinc-500">{t.note}</p>
    </Section>
  );
}

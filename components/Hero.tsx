import type { Dict } from "@/content/types";
import { CONTACT_TELEGRAM } from "@/content/contacts";

export function Hero({ d }: { d: Dict }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 pt-20 sm:pt-28">
      <span className="inline-block rounded-full border border-forge/40 bg-forge/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-forge-soft">
        {d.hero.badge}
      </span>
      <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">{d.hero.title}</h1>
      <p className="mt-6 max-w-2xl text-lg text-zinc-400">{d.hero.subtitle}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <a href="#demos" className="rounded-full bg-forge px-6 py-3 font-semibold text-ink hover:bg-forge-soft">
          {d.hero.ctaPrimary}
        </a>
        <a
          href={`https://t.me/${CONTACT_TELEGRAM}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line px-6 py-3 font-semibold hover:border-forge"
        >
          {d.hero.ctaSecondary}
        </a>
      </div>
    </section>
  );
}

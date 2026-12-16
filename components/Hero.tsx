import type { Dict } from "@/content/types";
import { CONTACT_TELEGRAM } from "@/content/contacts";
import { HeroChat } from "./HeroChat";
import { Hero3D } from "./Hero3D";

export function Hero({ d }: { d: Dict }) {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0 -z-0" aria-hidden="true" />
      <Hero3D />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-forge/40 bg-forge/10 px-3 py-1 text-sm text-forge-soft">
            <span className="h-2 w-2 animate-pulse rounded-full bg-spark" aria-hidden="true" />
            {d.hero.badge}
          </span>
          <h1 className="mt-6 font-display text-[2.15rem] font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[2.75rem]">
            <span className="bg-gradient-to-br from-white via-white to-forge-soft bg-clip-text text-transparent">{d.hero.title}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{d.hero.subtitle}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#chat" className="btn-primary rounded-full px-7 py-3.5 font-semibold">
              {d.hero.ctaPrimary}
            </a>
            <a
              href={`https://t.me/${CONTACT_TELEGRAM}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line bg-white/[0.03] px-7 py-3.5 font-semibold hover:border-forge"
            >
              {d.hero.ctaSecondary}
            </a>
          </div>
          <ul className="mt-9 flex flex-wrap gap-2">
            {d.hero.chips.map((c) => (
              <li key={c} className="rounded-lg border border-line/80 bg-panel/60 px-3 py-1.5 text-sm text-zinc-300">
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center lg:justify-end">
          <HeroChat chat={d.hero.chat} />
        </div>
      </div>
    </section>
  );
}

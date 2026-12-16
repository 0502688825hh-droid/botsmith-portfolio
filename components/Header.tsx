import type { Dict, Lang } from "@/content/types";
import { LangSwitch } from "./LangSwitch";

export function Header({ d, lang }: { d: Dict; lang: Lang }) {
  const links = [
    ["cases", d.nav.cases],
    ["chat", d.nav.demos],
    ["infra", d.nav.infra],
    ["ai-services", d.nav.catalog],
    ["process", d.nav.process],
    ["contact", d.nav.contact],
  ] as const;
  return (
    <header className="sticky top-0 z-20 border-b border-line/60 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href={`/${lang}`} className="font-display text-lg font-bold tracking-tight">
          Bot<span className="bg-gradient-to-r from-forge to-spark bg-clip-text text-transparent">smith</span>
        </a>
        <nav className="hidden gap-5 text-sm text-zinc-400 lg:flex">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="hover:text-zinc-100">
              {label}
            </a>
          ))}
        </nav>
        <LangSwitch lang={lang} />
      </div>
    </header>
  );
}

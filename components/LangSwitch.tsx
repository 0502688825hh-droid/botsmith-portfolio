import type { Lang } from "@/content/types";

export function LangSwitch({ lang }: { lang: Lang }) {
  const other: Lang = lang === "ru" ? "en" : "ru";
  return (
    <a
      href={`/${other}`}
      data-testid="lang-switch"
      className="rounded-full border border-line px-3 py-1 text-xs font-semibold uppercase text-zinc-300 hover:border-forge hover:text-forge"
    >
      {other}
    </a>
  );
}

"use client";

import type { MouseEvent } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/content/types";

export function LangSwitch({ lang }: { lang: Lang }) {
  const other: Lang = lang === "ru" ? "en" : "ru";
  const href = `/${other}`;
  const router = useRouter();

  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    const hash = window.location.hash;
    if (!hash) return;
    e.preventDefault();
    router.push(`${href}${hash}`);
  }

  return (
    <a
      href={href}
      hrefLang={other}
      onClick={onClick}
      data-testid="lang-switch"
      className="rounded-full border border-line px-3 py-1 text-xs font-semibold uppercase text-zinc-300 hover:border-forge hover:text-forge"
    >
      {other}
    </a>
  );
}

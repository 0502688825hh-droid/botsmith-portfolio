import { en } from "./en";
import { ru } from "./ru";
import type { Dict, Lang } from "./types";

export function getDict(lang: Lang): Dict {
  return lang === "ru" ? ru : en;
}

export function isLang(value: string): value is Lang {
  return value === "ru" || value === "en";
}

import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/lib/site/config";
import { SITE_LANGS, SITE_SLUGS } from "@/lib/site/render";

const UPDATED = "2026-12-17";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/resheniya", ...SITE_SLUGS.filter((s) => s !== "resheniya").map((s) => "/" + s)];
  return paths.flatMap((p) =>
    SITE_LANGS.map((lang) => ({
      url: `${SITE_ORIGIN}/${lang}${p}`,
      lastModified: UPDATED,
      alternates: { languages: { ru: `${SITE_ORIGIN}/ru${p}`, en: `${SITE_ORIGIN}/en${p}` } },
    })),
  );
}

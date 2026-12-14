import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Manrope, Unbounded } from "next/font/google";
import { getDict, isLang } from "@/content";
import { LANGS } from "@/content/types";
import "../globals.css";

const body = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-body" });
const display = Unbounded({ subsets: ["latin", "cyrillic"], variable: "--font-display-face", weight: ["500", "700"] });

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = getDict(lang);
  return {
    title: d.meta.title,
    description: d.meta.description,
    alternates: { languages: { ru: "/ru", en: "/en" } },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={`${body.variable} ${display.variable} antialiased scroll-smooth`}>
      <body className="relative min-h-screen overflow-x-clip bg-ink font-sans text-zinc-100">{children}</body>
    </html>
  );
}

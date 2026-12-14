import { notFound } from "next/navigation";
import { getDict, isLang } from "@/content";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Cases } from "@/components/Cases";
import { Demos } from "@/components/Demos";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = getDict(lang);
  return (
    <>
      <Header d={d} lang={lang} />
      <main>
        <Hero d={d} />
        <Cases d={d} />
        <Demos d={d} lang={lang} />
        <Services d={d} />
        <Process d={d} />
        <Contact d={d} />
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-zinc-500">{d.footer.note}</footer>
    </>
  );
}

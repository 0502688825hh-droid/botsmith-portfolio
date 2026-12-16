import { notFound } from "next/navigation";
import { getDict, isLang } from "@/content";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Solutions } from "@/components/Solutions";
import { Cases } from "@/components/Cases";
import { Marquee } from "@/components/Marquee";
import { Capabilities } from "@/components/Capabilities";
import { Demos } from "@/components/Demos";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";
import { RoleChat } from "@/components/RoleChat";
import { Infrastructure } from "@/components/Infrastructure";
import { AiCatalog } from "@/components/AiCatalog";
import { Section } from "@/components/ui";
import { GLAMP_DEMO_URL } from "@/content/contacts";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = getDict(lang);
  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <Header d={d} lang={lang} />
      <main className="relative">
        <Hero d={d} />
        <Marquee items={d.marquee} />
        <Capabilities d={d} />
        <Section id="chat" title={d.roleChat.title} subtitle={d.roleChat.subtitle}>
          <RoleChat t={d.roleChat} lang={lang} glampUrl={GLAMP_DEMO_URL} />
        </Section>
        <Cases d={d} />
        <Solutions d={d} />
        <Demos d={d} lang={lang} />
        <Infrastructure d={d} />
        <AiCatalog d={d} lang={lang} />
        <Services d={d} />
        <Process d={d} />
        <Contact d={d} />
      </main>
      <footer className="relative border-t border-line py-8 text-center text-sm text-muted">{d.footer.note}</footer>
    </>
  );
}

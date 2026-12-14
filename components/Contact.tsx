import type { Dict } from "@/content/types";
import { CONTACT_EMAIL, CONTACT_TELEGRAM } from "@/content/contacts";

export function Contact({ d }: { d: Dict }) {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:py-24">
      <div className="relative overflow-hidden rounded-[36px] border border-forge/40 bg-gradient-to-br from-[#2a1d7a] via-[#141a52] to-[#0b3a46] px-6 py-14 text-center sm:px-14 sm:py-20">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-spark/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-forge/40 blur-3xl" aria-hidden="true" />
        <h2 className="relative mx-auto max-w-2xl font-display text-3xl font-bold leading-tight sm:text-5xl">{d.contact.title}</h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg text-zinc-300">{d.contact.text}</p>
        <div className="relative mt-10 flex flex-wrap justify-center gap-3">
          <a
            data-testid="contact-telegram"
            href={`https://t.me/${CONTACT_TELEGRAM}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-7 py-3.5 font-semibold text-ink hover:bg-zinc-200"
          >
            {d.contact.telegram}
          </a>
          <a
            data-testid="contact-email"
            href={`mailto:${CONTACT_EMAIL}`}
            className="rounded-full border border-white/40 px-7 py-3.5 font-semibold hover:bg-white/10"
          >
            {d.contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}

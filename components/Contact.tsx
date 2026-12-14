import type { Dict } from "@/content/types";
import { CONTACT_EMAIL, CONTACT_TELEGRAM } from "@/content/contacts";
import { Section } from "./ui";

export function Contact({ d }: { d: Dict }) {
  return (
    <Section id="contact" title={d.contact.title} subtitle={d.contact.text}>
      <div className="flex flex-wrap gap-3">
        <a
          data-testid="contact-telegram"
          href={`https://t.me/${CONTACT_TELEGRAM}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-forge px-6 py-3 font-semibold text-ink hover:bg-forge-soft"
        >
          {d.contact.telegram}
        </a>
        <a
          data-testid="contact-email"
          href={`mailto:${CONTACT_EMAIL}`}
          className="rounded-full border border-line px-6 py-3 font-semibold hover:border-forge"
        >
          {d.contact.email}
        </a>
      </div>
    </Section>
  );
}

import type { Dict, Lang } from "@/content/types";
import { Card, Section } from "./ui";
import { DemoLeadForm } from "./DemoLeadForm";
import { DemoAssistant } from "./DemoAssistant";
import { DemoBooking } from "./DemoBooking";

export function Demos({ d, lang }: { d: Dict; lang: Lang }) {
  const { lead, assistant, booking } = d.demos;
  return (
    <Section id="demos" title={d.demos.title} subtitle={d.demos.subtitle}>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card data-demo="lead" className="relative">
          <h3 className="font-display text-lg font-medium">{lead.title}</h3>
          <p className="mb-5 mt-2 text-sm text-zinc-400">{lead.text}</p>
          <DemoLeadForm t={lead} demoMode={d.demos.demoMode} />
        </Card>
        <Card data-demo="assistant">
          <h3 className="font-display text-lg font-medium">{assistant.title}</h3>
          <p className="mb-5 mt-2 text-sm text-zinc-400">{assistant.text}</p>
          <DemoAssistant t={assistant} lang={lang} />
        </Card>
        <Card data-demo="booking">
          <h3 className="font-display text-lg font-medium">{booking.title}</h3>
          <p className="mb-5 mt-2 text-sm text-zinc-400">{booking.text}</p>
          <DemoBooking t={booking} demoMode={d.demos.demoMode} errors={{ tooMany: lead.tooMany, error: lead.error }} />
        </Card>
      </div>
    </Section>
  );
}

import type { Dict } from "@/content/types";
import { Card, Section } from "./ui";

export function Services({ d }: { d: Dict }) {
  return (
    <Section id="services" title={d.services.title} subtitle={d.services.intro}>
      <div className="grid gap-4 sm:grid-cols-2">
        {d.services.items.map((s) => (
          <Card key={s.title}>
            <p className="bg-gradient-to-r from-forge-soft to-spark bg-clip-text font-display text-3xl font-bold text-transparent">{s.price}</p>
            <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
          </Card>
        ))}
      </div>
      <h3 className="mt-14 font-display text-2xl font-bold">{d.services.more}</h3>
      <p className="mt-3 max-w-2xl text-muted">{d.services.pricing}</p>
      <div className="mt-7 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {d.services.catalog.map(service => (
          <article key={service.title} className="border-t border-line py-6">
            <h4 className="font-display text-lg font-semibold text-spark">{service.title}</h4>
            <p className="mt-2 leading-relaxed text-muted">{service.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

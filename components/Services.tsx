import type { Dict } from "@/content/types";
import { Card, Section } from "./ui";

export function Services({ d }: { d: Dict }) {
  return (
    <Section id="services" title={d.services.title}>
      <div className="grid gap-4 sm:grid-cols-2">
        {d.services.items.map((s) => (
          <Card key={s.title}>
            <p className="bg-gradient-to-r from-forge-soft to-spark bg-clip-text font-display text-3xl font-bold text-transparent">{s.price}</p>
            <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

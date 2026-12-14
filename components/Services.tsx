import type { Dict } from "@/content/types";
import { Card, Section } from "./ui";

export function Services({ d }: { d: Dict }) {
  return (
    <Section id="services" title={d.services.title}>
      <div className="grid gap-4 sm:grid-cols-2">
        {d.services.items.map((s) => (
          <Card key={s.title}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <span className="font-mono text-forge">{s.price}</span>
            </div>
            <p className="mt-2 text-sm text-zinc-400">{s.text}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

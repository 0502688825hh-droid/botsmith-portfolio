import type { Dict, Lang } from "@/content/types";
import { Card, Section } from "./ui";

export function Demos({ d }: { d: Dict; lang: Lang }) {
  const blocks = [d.demos.lead, d.demos.assistant, d.demos.booking];
  return (
    <Section id="demos" title={d.demos.title} subtitle={d.demos.subtitle}>
      <div className="grid gap-6 lg:grid-cols-3">
        {blocks.map((b) => (
          <Card key={b.title}>
            <h3 className="text-lg font-semibold">{b.title}</h3>
            <p className="mt-2 text-sm text-zinc-400">{b.text}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

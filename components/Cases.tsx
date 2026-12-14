import Image from "next/image";
import type { Dict } from "@/content/types";
import { Card, Section } from "./ui";

export function Cases({ d }: { d: Dict }) {
  const items = d.cases.items.filter((c) => c.published);
  return (
    <Section id="cases" title={d.cases.title} subtitle={d.cases.subtitle}>
      <div className="grid gap-6 lg:grid-cols-3">
        {items.map((c) => (
          <Card key={c.id} data-case={c.id} className="flex flex-col">
            {c.images[0] ? (
              <Image
                src={c.images[0]}
                alt={c.title}
                width={800}
                height={500}
                className="mb-5 aspect-[16/10] w-full rounded-lg border border-line object-cover object-left-top"
              />
            ) : null}
            <h3 className="text-lg font-semibold">{c.title}</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="font-medium text-forge-soft">{d.cases.labels.problem}</dt>
                <dd className="mt-1 text-zinc-400">{c.problem}</dd>
              </div>
              <div>
                <dt className="font-medium text-forge-soft">{d.cases.labels.solution}</dt>
                <dd className="mt-1 text-zinc-400">{c.solution}</dd>
              </div>
            </dl>
            <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label={d.cases.labels.stack}>
              {c.stack.map((s) => (
                <li key={s} className="rounded-md border border-line px-2 py-0.5 text-xs text-zinc-400">
                  {s}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}

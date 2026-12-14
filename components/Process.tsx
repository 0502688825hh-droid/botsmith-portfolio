import type { Dict } from "@/content/types";
import { Section } from "./ui";

export function Process({ d }: { d: Dict }) {
  return (
    <Section id="process" title={d.process.title}>
      <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-forge via-spark to-transparent lg:block" aria-hidden="true" />
        {d.process.steps.map((s, i) => (
          <li key={s.title} className="relative">
            <span className="relative grid h-12 w-12 place-items-center rounded-full bg-ink font-display font-bold text-white ring-2 ring-forge">
              {i + 1}
            </span>
            <h3 className="mt-5 font-display text-lg font-medium">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

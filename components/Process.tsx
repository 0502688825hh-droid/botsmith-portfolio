import type { Dict } from "@/content/types";
import { Section } from "./ui";

export function Process({ d }: { d: Dict }) {
  return (
    <Section id="process" title={d.process.title}>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {d.process.steps.map((s, i) => (
          <li key={s.title} className="border-t border-line pt-5">
            <span className="font-mono text-sm text-forge">0{i + 1}</span>
            <h3 className="mt-2 font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-zinc-400">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

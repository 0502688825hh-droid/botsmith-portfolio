import type { Dict } from "@/content/types";
import { Icon } from "./Icon";
import { Section } from "./ui";

export function Capabilities({ d }: { d: Dict }) {
  const items = d.capabilities.items;
  return (
    <Section id="capabilities" title={d.capabilities.title} subtitle={d.capabilities.subtitle}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <div
            key={it.title}
            className={`glow-border group min-w-0 rounded-3xl p-6 sm:p-7 ${i === 0 || i === 3 || i === 4 ? "lg:col-span-2" : ""}`}
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-forge/30 to-spark/20 text-spark ring-1 ring-forge/40">
              <Icon name={it.icon} className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-lg font-medium">{it.title}</h3>
            <p className="mt-2 max-w-md leading-relaxed text-muted">{it.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

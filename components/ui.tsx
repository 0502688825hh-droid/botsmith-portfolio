import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:py-24">
      <Reveal>
        <h2 className="max-w-3xl font-display text-[1.75rem] font-bold leading-tight tracking-tight sm:text-4xl">{title}</h2>
        {subtitle ? <p className="mt-4 max-w-2xl text-lg text-muted">{subtitle}</p> : null}
      </Reveal>
      <Reveal className="mt-12">{children}</Reveal>
    </section>
  );
}

export function Card({ children, className = "", ...rest }: { children: ReactNode; className?: string } & Record<`data-${string}`, string>) {
  return (
    <div className={`glow-border min-w-0 rounded-3xl p-6 sm:p-7 ${className}`} {...rest}>
      {children}
    </div>
  );
}

import type { ReactNode } from "react";

export function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-3 max-w-2xl text-zinc-400">{subtitle}</p> : null}
      <div className="mt-10">{children}</div>
    </section>
  );
}

export function Card({ children, className = "", ...rest }: { children: ReactNode; className?: string } & Record<`data-${string}`, string>) {
  return (
    <div className={`min-w-0 rounded-2xl border border-line bg-panel/80 p-6 ${className}`} {...rest}>
      {children}
    </div>
  );
}

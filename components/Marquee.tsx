export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative border-y border-line/70 bg-panel/40 py-5" aria-label={items.join(", ")}>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <ul className="marquee-track flex w-max gap-10" aria-hidden="true">
          {row.map((t, i) => (
            <li key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-lg font-medium text-zinc-300">
              {t}
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-forge to-spark" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

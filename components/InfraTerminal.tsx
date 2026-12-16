"use client";

import { useEffect, useRef, useState } from "react";

// A fake deploy log that prints line by line when it scrolls into view, then loops.
export function InfraTerminal({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(lines.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    async function play() {
      while (!cancelled) {
        setShown(0);
        for (let i = 1; i <= lines.length && !cancelled; i++) {
          await wait(i === 1 ? 400 : 750);
          setShown(i);
        }
        await wait(4000);
      }
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        io.disconnect();
        void play();
      }
    });
    if (ref.current) io.observe(ref.current);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [lines]);

  return (
    <div ref={ref} className="min-w-0 overflow-hidden rounded-2xl border border-line bg-[#050716] font-mono text-[13px]" aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b border-line/70 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-zinc-500">deploy@vps</span>
      </div>
      <div className="min-h-[230px] space-y-1.5 p-4">
        {lines.slice(0, shown).map((l, i) => (
          <p
            key={i}
            className={`pop-in break-words ${l.startsWith("⚠") ? "text-amber-300" : l.startsWith("✓") ? "text-spark" : l.startsWith("$") ? "text-white" : "text-zinc-400"}`}
          >
            {l}
          </p>
        ))}
        <span className="inline-block h-4 w-2 animate-pulse bg-spark/80 align-middle" />
      </div>
    </div>
  );
}

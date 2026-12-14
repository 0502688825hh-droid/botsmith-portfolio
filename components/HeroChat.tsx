"use client";

import { useEffect, useState } from "react";
import type { Dict } from "@/content/types";

type Chat = Dict["hero"]["chat"];

// Plays the scripted conversation once per loop: client message, bot "typing", bot reply, lead card...
export function HeroChat({ chat }: { chat: Chat }) {
  const total = chat.messages.length;
  const [shown, setShown] = useState(total);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    async function play() {
      while (!cancelled) {
        setShown(0);
        await wait(700);
        for (let i = 0; i < total && !cancelled; i++) {
          if (chat.messages[i].from !== "client") {
            setTyping(true);
            await wait(1100);
            setTyping(false);
          }
          setShown(i + 1);
          await wait(1300);
        }
        await wait(5000);
      }
    }
    void play();
    return () => {
      cancelled = true;
    };
  }, [chat.messages, total]);

  return (
    <div className="glow-border relative w-full max-w-[400px] rounded-[28px] p-1 shadow-[0_40px_120px_-30px_rgb(109_75_255/0.7)]">
      <div className="overflow-hidden rounded-[24px] bg-[#0a0f2a]">
        <div className="flex items-center gap-3 border-b border-line/70 px-5 py-4">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-forge to-spark font-display text-sm font-bold text-white">
            B
          </div>
          <div>
            <p className="text-sm font-semibold">{chat.name}</p>
            <p className="text-xs text-spark">{typing ? chat.typing : chat.status}</p>
          </div>
        </div>
        <div className="flex h-[360px] flex-col justify-end gap-3 px-4 py-5 text-sm sm:h-[400px]" aria-live="off">
          {chat.messages.slice(0, shown).map((m, i) => {
            if (m.from === "client") {
              return (
                <p key={i} className="pop-in ml-10 self-end whitespace-pre-line rounded-2xl rounded-br-md bg-forge px-4 py-2.5 text-white">
                  {m.text}
                </p>
              );
            }
            if (m.from === "card") {
              return (
                <div key={i} className="pop-in mr-8 rounded-2xl rounded-bl-md border border-spark/30 bg-spark/10 p-3">
                  <p className="whitespace-pre-line leading-relaxed text-zinc-100">{m.text}</p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {chat.buttons.map((b) => (
                      <span key={b} className="rounded-lg bg-white/10 py-1.5 text-center text-xs font-medium">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <p key={i} className="pop-in mr-10 self-start whitespace-pre-line rounded-2xl rounded-bl-md bg-white/[0.07] px-4 py-2.5 text-zinc-200">
                {m.text}
              </p>
            );
          })}
          {typing ? (
            <p className="flex gap-1 self-start rounded-2xl bg-white/[0.07] px-4 py-3" aria-hidden="true">
              <span className="typing-dot h-1.5 w-1.5 rounded-full bg-zinc-300" />
              <span className="typing-dot h-1.5 w-1.5 rounded-full bg-zinc-300" />
              <span className="typing-dot h-1.5 w-1.5 rounded-full bg-zinc-300" />
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

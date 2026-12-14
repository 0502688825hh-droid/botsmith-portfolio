"use client";

import { useState, useSyncExternalStore } from "react";
import type { Dict } from "@/content/types";
import { TelegramChat } from "./HeroChat";
import { Card, Section } from "./ui";

const subscribe = () => () => {};

export function Solutions({ d }: { d: Dict }) {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const s = d.solutions;
  const [filter, setFilter] = useState(0);
  return (
    <>
      <Section id="solutions" title={s.title}>
        <div className="mb-7 flex flex-wrap gap-2">
          {s.filters.map((name, i) => (
            <button key={name} disabled={!ready} aria-pressed={filter === i} onClick={() => setFilter(i)}
              className="cursor-pointer rounded-full border border-line px-4 py-2 text-sm hover:border-spark aria-pressed:bg-forge">
              {name}
            </button>
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {s.items.filter(item => !filter || item.tags.includes(filter)).map(item => (
            <Card key={item.title} className="flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-widest text-spark">{s.example}</p>
              <h3 className="mt-2 font-display text-2xl font-bold">{item.title}</h3>
              <TelegramChat compact chat={d.hero.chat} messages={item.messages} />
              <dl className="mt-auto space-y-3 pt-5 text-sm">
                <div><dt className="text-muted">{s.task}</dt><dd>{item.task}</dd></div>
                <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-3">
                  <dt className="text-muted">{s.quote}</dt>
                  <dd className="font-semibold text-spark">3–7 {s.days} · {d.services.items[item.service].price}</dd>
                </div>
              </dl>
            </Card>
          ))}
        </div>
      </Section>
      <Estimate d={d} ready={ready} />
    </>
  );
}

// December 2026 snapshot: https://cbr.ru/eng/currency_base/daily
const currencies = ["$", "$", "CA$", "A$"];
const rubles = [82.7937, 82.7937, 57.5836, 53.7662];

function Estimate({ d, ready }: { d: Dict; ready: boolean }) {
  const t = d.estimate;
  const [market, setMarket] = useState(0);
  const [chosen, setChosen] = useState([0]);
  const [bot, automation, dashboard, mvp] = d.services.items.map(s => Number(s.price.split("$")[1]));
  const rates = [bot, bot, automation, dashboard, automation, dashboard];
  const base = chosen.reduce((sum, index) => sum + rates[index], 0);
  const low = chosen.length === rates.length ? mvp : base;
  // Clutch web development guide: US, CA, AU $100–149/h.
  // Model one hour per $100 of base scope, discount RUB 2000 once per project.
  const high = market ? low / 100 * 149 : base + automation;
  const money = (usd: number) => currencies[market] + Math.round(
    market ? (usd * rubles[0] - 2000) / rubles[market] : usd
  );
  const quote = chosen.length
    ? `${money(low)}–${money(high)} · 3–${7 * chosen.length} ${d.solutions.days}`
    : t.empty;
  const message = [t.intro, t.markets[market], chosen.map(i => t.options[i]).join(", "), quote].join("\n");
  return (
    <Section id="estimate" title={t.title}>
      <Card className="grid items-center gap-8 md:grid-cols-2">
        <fieldset disabled={!ready} className="min-w-0">
          <label className="flex flex-wrap items-center gap-3 text-sm">{t.market}
            <select className="rounded-xl border border-line bg-panel p-3" value={market}
              onChange={e => setMarket(Number(e.target.value))}>
              {t.markets.map((name, i) => <option key={name} value={i}>{name}</option>)}
            </select>
          </label>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {t.options.map((name, i) => (
              <label key={name} className="flex cursor-pointer items-center gap-3 rounded-xl border border-line p-3 text-sm has-checked:border-forge has-checked:bg-forge/15">
                <input type="checkbox" className="size-4 accent-forge" checked={chosen.includes(i)}
                  onChange={e => setChosen(e.target.checked ? [...chosen, i] : chosen.filter(n => n !== i))} />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <output className="font-display text-2xl font-bold text-spark">{quote}</output>
          <p className="my-5 text-sm text-muted">{market ? t.localNote : t.note}</p>
          {chosen.length > 0 && <a className="btn-primary" href={`https://t.me/ermakmikle?text=${encodeURIComponent(message)}`}>{t.discuss}</a>}
        </div>
      </Card>
    </Section>
  );
}

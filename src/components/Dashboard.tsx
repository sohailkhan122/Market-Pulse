"use client";

import {
  CALENDAR_WHY_ROMAN,
  DEFINITIONS_ROMAN,
  DRIVERS_ROMAN,
  MACRO_ROMAN,
  RATE_NAMES_ROMAN,
  SOURCES_ROMAN,
  SPOT_NAMES_ROMAN,
  UI,
  romanizeValue,
  type Lang,
} from "@/lib/i18n";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Quote = {
  id: string;
  symbol: string;
  name: string;
  price: number | null;
  changePercent: number | null;
  previousClose: number | null;
  dayHigh: number | null;
  dayLow: number | null;
  fiftyTwoWeekHigh: number | null;
  fiftyTwoWeekLow: number | null;
};

type MacroCard = {
  id: string;
  title: string;
  value: string;
  detail: string;
  period: string | null;
  source: string;
  nextUpdate: string;
};

type CalendarEvent = {
  date: string;
  time: string;
  tz: string;
  name: string;
  covers: string;
  source: string;
  sourceUrl: string;
  why: string;
  assets: string[];
};

type Driver = {
  id: string;
  pair: string;
  title: string;
  summary: string;
  drivers: Array<{ name: string; effect: string }>;
  read: string;
};

type Definition = {
  term: string;
  short: string;
  howItMoves: string;
  when: string;
};

type Source = {
  region: string;
  agency: string;
  url: string;
  extra?: string;
  how: string;
};

type QuotesResponse = { updatedAt: string; quotes: Quote[] };
type MacroResponse = {
  updatedAt: string;
  cards: MacroCard[];
  notes: string[];
  calendar: CalendarEvent[];
  definitions: Definition[];
  drivers: Driver[];
  sources: Source[];
};

const SPOT_IDS = ["eur", "gold", "jpy", "jpe"] as const;

function formatPrice(id: string, price: number | null, impliedWord = "implied") {
  if (price == null) return "—";
  if (id === "gold") return price.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
  if (id === "ust2" || id === "ust10") return `${price.toFixed(3)}%`;
  if (id === "ff") return `${(100 - price).toFixed(3)}% ${impliedWord}`;
  if (id === "eur") return price.toFixed(5);
  if (id === "jpy" || id === "jpe") return price.toFixed(3);
  return price.toLocaleString("en-US", { maximumFractionDigits: 3, minimumFractionDigits: 2 });
}

function tone(change: number | null) {
  if (change == null) return "text-[var(--muted)]";
  if (change > 0) return "text-[var(--up)]";
  if (change < 0) return "text-[var(--down)]";
  return "text-[var(--muted)]";
}

function clock(iso?: string) {
  if (!iso) return "waiting";
  return new Date(iso).toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function Dashboard() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [quotesAt, setQuotesAt] = useState<string>();
  const [macro, setMacro] = useState<MacroResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [flash, setFlash] = useState<Record<string, number>>({});
  const [mounted, setMounted] = useState(false);
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    setMounted(true);
    const saved = window.localStorage.getItem("market-pulse-lang");
    if (saved === "roman" || saved === "en") setLang(saved);
  }, []);

  const setLanguage = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem("market-pulse-lang", next);
  };

  const t = UI[lang];
  const roman = lang === "roman";

  const quotesBusy = useRef(false);

  const loadQuotes = useCallback(async () => {
    if (quotesBusy.current) return;
    quotesBusy.current = true;
    try {
    const res = await fetch("/api/quotes", { cache: "no-store" });
    if (!res.ok) throw new Error("Quotes unavailable");
    const data = (await res.json()) as QuotesResponse;
    setQuotes((prev) => {
      const nextFlash: Record<string, number> = {};
      for (const q of data.quotes) {
        const old = prev.find((p) => p.id === q.id);
        if (old && old.price != null && q.price != null && old.price !== q.price) {
          nextFlash[q.id] = q.price > old.price ? 1 : -1;
        }
      }
      if (Object.keys(nextFlash).length) {
        setFlash(nextFlash);
        window.setTimeout(() => setFlash({}), 900);
      }
      return data.quotes;
    });
    setQuotesAt(data.updatedAt);
    } finally {
      quotesBusy.current = false;
    }
  }, []);

  const loadMacro = useCallback(async () => {
    const res = await fetch("/api/macro", { cache: "no-store" });
    if (!res.ok) throw new Error("Macro unavailable");
    setMacro((await res.json()) as MacroResponse);
  }, []);

  useEffect(() => {
    let alive = true;
    const boot = async () => {
      try {
        await Promise.all([loadQuotes(), loadMacro()]);
        if (alive) setError(null);
      } catch (e) {
        if (alive) setError(e instanceof Error ? e.message : "Load failed");
      }
    };
    void boot();
    const q = window.setInterval(() => void loadQuotes().catch(() => undefined), 2_000);
    const m = window.setInterval(() => void loadMacro().catch(() => undefined), 60_000);
    return () => {
      alive = false;
      window.clearInterval(q);
      window.clearInterval(m);
    };
  }, [loadQuotes, loadMacro]);

  const spots = useMemo(
    () => SPOT_IDS.map((id) => quotes.find((q) => q.id === id)).filter(Boolean) as Quote[],
    [quotes],
  );
  const rates = useMemo(
    () => quotes.filter((q) => ["dxy", "ust2", "ust10", "ff"].includes(q.id)),
    [quotes],
  );

  const definitions = roman ? DEFINITIONS_ROMAN : (macro?.definitions ?? []);
  const drivers = roman ? DRIVERS_ROMAN : (macro?.drivers ?? []);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-5 sm:gap-10 sm:px-8 sm:py-8">
      <div className="sticky top-0 z-30 -mx-4 flex items-center justify-center border-b border-[var(--line)] bg-[rgba(7,16,24,0.92)] px-4 py-2.5 backdrop-blur-md sm:-mx-8 sm:px-8">
        <div
          role="tablist"
          aria-label="Language"
          className="grid w-full max-w-sm grid-cols-2 rounded-full border border-[var(--line)] p-1 sm:max-w-xs"
        >
          {(
            [
              ["en", "English"],
              ["roman", "Roman"],
            ] as const
          ).map(([id, label]) => {
            const active = lang === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setLanguage(id)}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--gold)] text-[#071018]"
                    : "bg-transparent text-[var(--muted)]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl min-w-0">
          <p className="mb-2 text-[11px] font-semibold tracking-[0.22em] text-[var(--gold)] uppercase sm:text-xs sm:tracking-[0.28em]">
            {t.kicker}
          </p>
          <h1 className="text-[1.7rem] leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {t.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:mt-4 sm:text-base sm:leading-7">
            {t.intro}
          </p>
        </div>
        <div className="panel w-full shrink-0 rounded-2xl px-4 py-3 text-sm text-[var(--muted)] lg:w-auto">
          <div>
            {t.prices}{" "}
            <span className="text-foreground">{mounted ? clock(quotesAt) : t.waiting}</span>
          </div>
          <div>
            {t.macro}{" "}
            <span className="text-foreground">{mounted ? clock(macro?.updatedAt) : t.waiting}</span>
          </div>
          {error ? <div className="mt-1 text-[var(--down)]">{error}</div> : null}
        </div>
      </header>

      <nav className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 text-sm [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
        {[
          ["#markets", t.navMarkets],
          ["#outlook", t.navOutlook],
          ["#why", t.navWhy],
          ["#defs", t.navDefs],
          ["#calendar", t.navCal],
          ["#sources", t.navSources],
        ].map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="shrink-0 rounded-full border border-[var(--line)] px-3 py-1.5 whitespace-nowrap text-[var(--muted)] hover:border-[var(--gold)] hover:text-[var(--gold)]"
          >
            {label}
          </a>
        ))}
      </nav>

      <section id="markets" className="scroll-mt-8">
        <h2 className="mb-4 text-xl font-semibold sm:text-2xl">{t.liveMarkets}</h2>
        <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
          {spots.length
            ? spots.map((q) => (
                <SpotCard key={q.id} quote={q} flash={flash[q.id]} labels={t} roman={roman} />
              ))
            : Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} />)}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {rates.map((q) => (
            <div key={q.id} className="panel min-w-0 rounded-xl px-3 py-3 sm:px-4">
              <div className="text-[11px] tracking-wide text-[var(--muted)] uppercase sm:text-xs">
                {roman ? (RATE_NAMES_ROMAN[q.id] ?? q.name) : q.name}
              </div>
              <div className="mt-1 font-mono text-lg break-all sm:text-xl">
                {formatPrice(q.id, q.price, t.implied)}
              </div>
              <div className={`text-sm ${tone(q.changePercent)}`}>
                {q.changePercent == null ? "—" : `${q.changePercent >= 0 ? "+" : ""}${q.changePercent.toFixed(2)}%`}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="outlook" className="scroll-mt-8">
        <h2 className="mb-2 text-xl font-semibold sm:text-2xl">{t.outlook}</h2>
        <p className="mb-5 max-w-3xl text-sm text-[var(--muted)] sm:text-base">{t.outlookIntro}</p>
        {macro?.notes?.length && !roman ? (
          <p className="mb-4 text-sm text-[var(--gold)]">{macro.notes.join(" ")}</p>
        ) : null}
        <div className="grid gap-4 lg:grid-cols-2">
          {(macro?.cards ?? []).map((card) => {
            const r = MACRO_ROMAN[card.id];
            return (
            <article key={card.id} className="panel min-w-0 rounded-2xl p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-medium sm:text-lg">{roman && r ? r.title : card.title}</h3>
                <span className="shrink-0 rounded-full border border-[var(--line)] px-2 py-0.5 text-xs text-[var(--muted)]">
                  {card.source}
                </span>
              </div>
              <p className="mt-3 font-mono text-base break-words text-[var(--gold)] sm:text-lg">
                {roman ? romanizeValue(card.id, card.value) : card.value}
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                {roman && r ? r.detail : card.detail}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--muted)]">
                <span>
                  {t.latestPeriod}: {card.period ?? t.pending}
                </span>
                <span>
                  {t.nextChange}: {roman && r ? r.nextUpdate : card.nextUpdate}
                </span>
              </div>
            </article>
            );
          })}
        </div>
      </section>

      <section id="why" className="scroll-mt-8">
        <h2 className="mb-4 text-xl font-semibold sm:text-2xl">{t.whyTitle}</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {drivers.map((d) => (
            <article key={d.id} id={d.id} className="panel scroll-mt-20 rounded-2xl p-4 sm:p-5">
              <p className="text-xs tracking-[0.2em] text-[var(--gold)] uppercase">{d.pair}</p>
              <h3 className="mt-1 text-xl font-semibold">{d.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{d.summary}</p>
              <ul className="mt-4 space-y-3">
                {d.drivers.map((item) => (
                  <li key={item.name}>
                    <div className="text-sm font-medium">{item.name}</div>
                    <div className="text-sm leading-6 text-[var(--muted)]">{item.effect}</div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-5 text-[var(--gold)]">{d.read}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="defs" className="scroll-mt-8">
        <h2 className="mb-4 text-xl font-semibold sm:text-2xl">{t.defsTitle}</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {definitions.map((def) => (
            <article key={def.term} className="panel rounded-2xl p-4 sm:p-5">
              <h3 className="text-lg font-medium text-[var(--gold)]">{def.term}</h3>
              <p className="mt-2 text-sm leading-6">{def.short}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{def.howItMoves}</p>
              <p className="mt-3 text-xs uppercase tracking-wide text-[var(--muted)]">{t.whenUpdates}</p>
              <p className="text-sm leading-6">{def.when}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="calendar" className="scroll-mt-8">
        <h2 className="mb-2 text-xl font-semibold sm:text-2xl">{t.calTitle}</h2>
        <p className="mb-5 max-w-3xl text-sm text-[var(--muted)]">{t.calIntro}</p>
        <div className="grid gap-3 md:hidden">
          {(macro?.calendar ?? []).map((ev) => (
            <article key={`${ev.date}-${ev.name}`} className="panel rounded-2xl p-4">
              <p className="font-mono text-sm">{ev.date}</p>
              <p className="text-xs text-[var(--muted)]">
                {ev.time} {ev.tz}
              </p>
              <a className="mt-2 block font-medium hover:text-[var(--gold)]" href={ev.sourceUrl} target="_blank" rel="noreferrer">
                {ev.name}
              </a>
              <p className="text-xs text-[var(--muted)]">{ev.source} · {ev.covers}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                {roman ? (CALENDAR_WHY_ROMAN[`${ev.date}|${ev.name}`] ?? ev.why) : ev.why}
              </p>
              <div className="mt-2 flex flex-wrap gap-1">
                {ev.assets.map((a) => (
                  <span key={a} className="rounded-full border border-[var(--line)] px-2 py-0.5 text-xs">
                    {a}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="panel hidden overflow-x-auto rounded-2xl md:block">
          <table className="min-w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-[var(--muted)]">
              <tr>
                <th className="px-4 py-3">{t.colDate}</th>
                <th className="px-4 py-3">{t.colRelease}</th>
                <th className="px-4 py-3">{t.colCovers}</th>
                <th className="px-4 py-3">{t.colWhy}</th>
                <th className="px-4 py-3">{t.colHits}</th>
              </tr>
            </thead>
            <tbody>
              {(macro?.calendar ?? []).map((ev) => (
                <tr key={`${ev.date}-${ev.name}`} className="border-t border-[var(--line)]">
                  <td className="whitespace-nowrap px-4 py-3 font-mono">
                    {ev.date}
                    <div className="text-xs text-[var(--muted)]">
                      {ev.time} {ev.tz}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <a className="hover:text-[var(--gold)]" href={ev.sourceUrl} target="_blank" rel="noreferrer">
                      {ev.name}
                    </a>
                    <div className="text-xs text-[var(--muted)]">{ev.source}</div>
                  </td>
                  <td className="px-4 py-3 text-[var(--muted)]">{ev.covers}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">
                    {roman ? (CALENDAR_WHY_ROMAN[`${ev.date}|${ev.name}`] ?? ev.why) : ev.why}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {ev.assets.map((a) => (
                        <span key={a} className="rounded-full border border-[var(--line)] px-2 py-0.5 text-xs">
                          {a}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="sources" className="scroll-mt-8 pb-10">
        <h2 className="mb-4 text-xl font-semibold sm:text-2xl">{t.sourcesTitle}</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {(macro?.sources ?? []).map((s) => (
            <article key={s.region} className="panel rounded-2xl p-4 sm:p-5">
              <h3 className="font-medium">
                {roman ? (SOURCES_ROMAN[s.region]?.region ?? s.region) : s.region}
              </h3>
              <a className="text-sm text-[var(--gold)]" href={s.url} target="_blank" rel="noreferrer">
                {s.agency}
              </a>
              {s.extra ? (
                <>
                  {" · "}
                  <a className="text-sm text-[var(--gold)]" href={s.extra} target="_blank" rel="noreferrer">
                    IMF Data
                  </a>
                </>
              ) : null}
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                {roman ? (SOURCES_ROMAN[s.region]?.how ?? s.how) : s.how}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function SpotCard({
  quote,
  flash,
  labels,
  roman,
}: {
  quote: Quote;
  flash?: number;
  labels: (typeof UI)["en"];
  roman: boolean;
}) {
  const driverHref = `#${quote.id}`;
  const name = roman ? (SPOT_NAMES_ROMAN[quote.id] ?? quote.name) : quote.name;
  return (
    <article
      className="panel min-w-0 rounded-2xl p-4 transition-colors sm:p-5"
      style={{
        background:
          flash === 1
            ? "linear-gradient(180deg, rgba(61,214,140,0.12), rgba(255,255,255,0.02))"
            : flash === -1
              ? "linear-gradient(180deg, rgba(255,107,122,0.12), rgba(255,255,255,0.02))"
              : undefined,
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold sm:text-xl">{name}</h3>
          <p className="text-xs break-all text-[var(--muted)]">{quote.symbol}</p>
        </div>
        <a href={driverHref} className="shrink-0 text-right text-[11px] leading-4 text-[var(--gold)] hover:underline sm:text-xs">
          {labels.whatMoves}
        </a>
      </div>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-2 sm:mt-6">
        <div className="font-mono text-[1.7rem] leading-none tracking-tight sm:text-4xl">
          {formatPrice(quote.id, quote.price, labels.implied)}
        </div>
        <div className={`text-base font-medium sm:text-lg ${tone(quote.changePercent)}`}>
          {quote.changePercent == null ? "—" : `${quote.changePercent >= 0 ? "+" : ""}${quote.changePercent.toFixed(2)}%`}
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-2 text-xs text-[var(--muted)]">
        <div>
          {labels.day} {quote.dayLow?.toFixed(quote.id === "gold" ? 1 : 3) ?? "—"} –{" "}
          {quote.dayHigh?.toFixed(quote.id === "gold" ? 1 : 3) ?? "—"}
        </div>
        <div>
          {labels.prev} {formatPrice(quote.id, quote.previousClose, labels.implied)}
        </div>
        <div className="col-span-2">
          {labels.w52} {quote.fiftyTwoWeekLow?.toFixed(quote.id === "gold" ? 0 : 3) ?? "—"} –{" "}
          {quote.fiftyTwoWeekHigh?.toFixed(quote.id === "gold" ? 0 : 3) ?? "—"}
        </div>
      </dl>
    </article>
  );
}

function Skeleton() {
  return <div className="panel h-52 animate-pulse rounded-2xl" />;
}

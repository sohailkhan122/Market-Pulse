const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

export type Quote = {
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

type YahooMeta = {
  symbol?: string;
  regularMarketPrice?: number;
  regularMarketChangePercent?: number;
  previousClose?: number;
  chartPreviousClose?: number;
  regularMarketDayHigh?: number;
  regularMarketDayLow?: number;
  fiftyTwoWeekHigh?: number;
  fiftyTwoWeekLow?: number;
};

type YahooChart = {
  chart?: {
    result?: Array<{
      meta?: YahooMeta;
      indicators?: { quote?: Array<{ close?: Array<number | null>; high?: Array<number | null>; low?: Array<number | null> }> };
    }>;
  };
};

function lastFinite(values: Array<number | null> | undefined) {
  if (!values) return null;
  for (let i = values.length - 1; i >= 0; i--) {
    const v = values[i];
    if (typeof v === "number" && Number.isFinite(v)) return v;
  }
  return null;
}

async function fetchChart(symbol: string, range: string, interval: string) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=${range}&interval=${interval}`;
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/json" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Yahoo ${symbol} ${res.status}`);
  return (await res.json()) as YahooChart;
}

function pctChange(price: number | null, previous: number | null) {
  if (price == null || previous == null || previous === 0) return null;
  return ((price - previous) / previous) * 100;
}

async function fetchYahooInstrument(symbols: string[]): Promise<{ symbol: string; quote: Omit<Quote, "id" | "name"> } | null> {
  for (const symbol of symbols) {
    try {
      const [intraday, daily] = await Promise.all([
        fetchChart(symbol, "1d", "5m"),
        fetchChart(symbol, "5d", "1d"),
      ]);
      const intra = intraday.chart?.result?.[0];
      const day = daily.chart?.result?.[0];
      if (!intra?.meta && !day?.meta) continue;

      const intraCloses = intra?.indicators?.quote?.[0]?.close;
      const dailyCloses = (day?.indicators?.quote?.[0]?.close ?? []).filter(
        (v): v is number => typeof v === "number" && Number.isFinite(v),
      );

      const price =
        intra?.meta?.regularMarketPrice ??
        lastFinite(intraCloses) ??
        day?.meta?.regularMarketPrice ??
        dailyCloses.at(-1) ??
        null;

      let previousClose =
        intra?.meta?.previousClose ??
        (dailyCloses.length >= 2 ? dailyCloses[dailyCloses.length - 2] : null) ??
        day?.meta?.previousClose ??
        null;

      if (
        previousClose != null &&
        price != null &&
        dailyCloses.length >= 2 &&
        Math.abs(previousClose - price) / price < 0.00005
      ) {
        previousClose = dailyCloses[dailyCloses.length - 2];
      }

      const highs = intra?.indicators?.quote?.[0]?.high;
      const lows = intra?.indicators?.quote?.[0]?.low;

      return {
        symbol,
        quote: {
          symbol,
          price,
          previousClose,
          changePercent: pctChange(price, previousClose) ?? intra?.meta?.regularMarketChangePercent ?? null,
          dayHigh: intra?.meta?.regularMarketDayHigh || lastFinite(highs) || day?.meta?.regularMarketDayHigh || null,
          dayLow: intra?.meta?.regularMarketDayLow || lastFinite(lows) || day?.meta?.regularMarketDayLow || null,
          fiftyTwoWeekHigh: day?.meta?.fiftyTwoWeekHigh ?? intra?.meta?.fiftyTwoWeekHigh ?? null,
          fiftyTwoWeekLow: day?.meta?.fiftyTwoWeekLow ?? intra?.meta?.fiftyTwoWeekLow ?? null,
        },
      };
    } catch {
      /* next ticker */
    }
  }
  return null;
}

async function fetchGoldSpot(): Promise<number | null> {
  try {
    const res = await fetch("https://api.gold-api.com/price/XAU", {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { price?: number };
    return typeof json.price === "number" && json.price > 100 ? json.price : null;
  } catch {
    return null;
  }
}

export const INSTRUMENTS: Array<{ id: string; name: string; symbols: string[]; group: "spot" | "rates" }> = [
  { id: "eur", name: "EUR / USD", symbols: ["EURUSD=X"], group: "spot" },
  { id: "gold", name: "Gold (XAU / USD)", symbols: ["GC=F"], group: "spot" },
  { id: "jpy", name: "USD / JPY", symbols: ["USDJPY=X"], group: "spot" },
  { id: "jpe", name: "EUR / JPY", symbols: ["EURJPY=X"], group: "spot" },
  { id: "dxy", name: "US Dollar Index", symbols: ["DX-Y.NYB", "DX=F"], group: "spot" },
  { id: "ust2", name: "2-year Treasury yield", symbols: ["2YY=F", "^UST2YR"], group: "rates" },
  { id: "ust10", name: "10-year Treasury yield", symbols: ["^TNX"], group: "rates" },
  { id: "ff", name: "Fed funds futures (front)", symbols: ["ZQ=F", "FF=F"], group: "rates" },
];

export async function fetchMarketQuotes(): Promise<Quote[]> {
  const [rows, goldSpot] = await Promise.all([
    Promise.all(
      INSTRUMENTS.map(async (item) => {
        const hit = await fetchYahooInstrument(item.symbols);
        return {
          id: item.id,
          name: item.name,
          symbol: hit?.symbol ?? item.symbols[0],
          price: hit?.quote.price ?? null,
          changePercent: hit?.quote.changePercent ?? null,
          previousClose: hit?.quote.previousClose ?? null,
          dayHigh: hit?.quote.dayHigh ?? null,
          dayLow: hit?.quote.dayLow ?? null,
          fiftyTwoWeekHigh: hit?.quote.fiftyTwoWeekHigh ?? null,
          fiftyTwoWeekLow: hit?.quote.fiftyTwoWeekLow ?? null,
        } satisfies Quote;
      }),
    ),
    fetchGoldSpot(),
  ]);

  const byId = new Map(rows.map((q) => [q.id, q]));
  const gold = byId.get("gold");
  if (gold && goldSpot) {
    gold.price = goldSpot;
    gold.symbol = "XAU";
    gold.changePercent = pctChange(gold.price, gold.previousClose);
  }

  const eur = byId.get("eur");
  const jpy = byId.get("jpy");
  const jpe = byId.get("jpe");
  if (eur?.price && jpy?.price && jpe) {
    const cross = eur.price * jpy.price;
    const prev =
      eur.previousClose && jpy.previousClose ? eur.previousClose * jpy.previousClose : jpe.previousClose;
    jpe.price = cross;
    jpe.previousClose = prev;
    jpe.changePercent = pctChange(cross, prev);
    jpe.symbol = "EURUSD×USDJPY";
  }

  return rows;
}

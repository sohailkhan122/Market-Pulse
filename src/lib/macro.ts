import { fetchBlsSeries } from "./bls";
import { fetchFredCsv, latest, momPct, yoyPercent } from "./fred";
import { mergeSnapshot, readCache, writeCache, type MacroSnapshot } from "./macro-cache";
import { fetchMarketQuotes } from "./yahoo";

export type MacroCard = {
  id: string;
  title: string;
  value: string;
  detail: string;
  period: string | null;
  source: string;
  nextUpdate: string;
};

function fmtPct(n: number | null | undefined, digits = 2) {
  if (n == null || Number.isNaN(n)) return "—";
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(digits)}%`;
}

function fmtNum(n: number | null | undefined, digits = 1) {
  if (n == null || Number.isNaN(n)) return "—";
  return n.toLocaleString("en-US", { maximumFractionDigits: digits });
}

function settled<T>(r: PromiseSettledResult<T>): T | null {
  return r.status === "fulfilled" ? r.value : null;
}

function cardsFromSnapshot(s: MacroSnapshot, sources: Record<string, string>): MacroCard[] {
  return [
    {
      id: "cpi",
      title: "1. CPI and core CPI",
      value: `Headline YoY ${fmtPct(s.cpiYoy)} · Core YoY ${fmtPct(s.coreCpiYoy)} · MoM ${fmtPct(s.cpiMom)} / ${fmtPct(s.coreCpiMom)}`,
      detail:
        "Current CPI percentages (year-over-year and month-over-month). A high core print lifts USD and real yields and usually hits gold.",
      period: s.cpiPeriod,
      source: sources.cpi,
      nextUpdate: "13 Jan 2027, 8:30 a.m. ET — December 2026 CPI",
    },
    {
      id: "pce",
      title: "2. PCE inflation",
      value: `PCE YoY ${fmtPct(s.pceYoy)} · Core PCE YoY ${fmtPct(s.corePceYoy)} · MoM ${fmtPct(s.pceMom)} / ${fmtPct(s.corePceMom)}`,
      detail:
        "Fed preferred gauge. CPI moves the morning; PCE is what the FOMC writes about. Compare to the 2% target.",
      period: s.pcePeriod,
      source: sources.pce,
      nextUpdate: "23 Dec 2026, 8:30 a.m. ET — November 2026 Personal Income and Outlays",
    },
    {
      id: "jobs",
      title: "3. Payrolls and unemployment",
      value: `Payrolls Δ ${s.payrollDelta != null ? `${s.payrollDelta >= 0 ? "+" : ""}${fmtNum(s.payrollDelta, 0)}k` : "—"} · U-rate ${s.unemployment != null ? `${s.unemployment.toFixed(1)}%` : "—"}`,
      detail:
        "Employment Situation: jobs and unemployment rate. Strong jobs = fewer cuts. Next official print is 8 Jan 2027.",
      period: s.jobsPeriod,
      source: sources.jobs,
      nextUpdate: "8 Jan 2027, 8:30 a.m. ET — December 2026 Employment Situation",
    },
    {
      id: "ahe",
      title: "4. Average hourly earnings",
      value:
        s.aheLevel != null
          ? `$${s.aheLevel.toFixed(2)} · YoY ${fmtPct(s.aheYoy)} · MoM ${fmtPct(s.aheMom)}`
          : "—",
      detail: "Wage speed. Fast AHE keeps services CPI sticky. Soft wages can fade a strong NFP.",
      period: s.ahePeriod,
      source: sources.ahe,
      nextUpdate: "Same morning as NFP — 8 Jan 2027",
    },
    {
      id: "gdp",
      title: "5. GDP and consumption",
      value: `Real GDP ${fmtPct(s.gdpSaar, 1)} SAAR`,
      detail:
        "Real GDP growth rate (seasonally adjusted annual rate). Strong growth lets the Fed stay tighter; a stall raises cut odds.",
      period: s.gdpPeriod,
      source: sources.gdp,
      nextUpdate: "23 Dec 2026 — Q3 2026 GDP third estimate (with PCE)",
    },
    {
      id: "pmi",
      title: "6. ISM / PMI",
      value: s.pmi != null ? `ISM Manufacturing ${fmtNum(s.pmi, 1)}` : "ISM calendar live; wait for the print",
      detail:
        "50 = expansion. ISM manufacturing: first business day. ISM services: third business day. Next manufacturing: 5 Jan 2027.",
      period: s.pmiPeriod,
      source: sources.pmi,
      nextUpdate: "5 Jan 2027 10:00 ET manufacturing · 7 Jan 2027 10:00 ET services",
    },
    {
      id: "y2",
      title: "7. Two-year Treasury yield",
      value: fmtPct(s.y2),
      detail: "Near-term Fed path. Jumps on CPI, NFP and FOMC more than the 10-year does.",
      period: s.yieldPeriod,
      source: sources.y2,
      nextUpdate: "Live market; reprice at 8:30 a.m. ET on major US releases",
    },
    {
      id: "y10",
      title: "8. Ten-year nominal and real yields",
      value: `Nominal ${fmtPct(s.y10)} · Real ${fmtPct(s.y10Real)}`,
      detail: "Gold tracks the real (TIPS) 10-year more than the nominal 10-year. Rising real yields are gold-negative.",
      period: s.yieldPeriod,
      source: sources.y10,
      nextUpdate: "Daily market; large jumps on inflation and FOMC days",
    },
    {
      id: "path",
      title: "9. Expected policy-rate path",
      value: `2y ${fmtPct(s.y2)} · next FOMC 27 Jan 2027`,
      detail:
        "Update after FOMC and after CPI/NFP/PCE. SEP / dot plot meetings: Mar, Jun, Sep, Nov 2027. Fed-funds futures are on the live rates strip.",
      period: s.yieldPeriod,
      source: sources.path,
      nextUpdate: "27 Jan 2027 FOMC · 17 Mar 2027 FOMC + SEP",
    },
  ];
}

export async function buildMacroDashboard(): Promise<{
  cards: MacroCard[];
  notes: string[];
  snapshotUpdatedAt: string;
}> {
  const notes: string[] = [];
  const cache = await readCache();
  const live: Partial<MacroSnapshot> = {};
  const sources: Record<string, string> = {
    cpi: "Cached official release",
    pce: "Cached official release",
    jobs: "Cached official release",
    ahe: "Cached official release",
    gdp: "Cached official release",
    pmi: "ISM calendar",
    y2: "Live market",
    y10: "Live market",
    path: "2y yield + FOMC calendar",
  };

  const [blsRes, quotesRes, pce, corePce, gdp, napm, dgs2, dgs10, dfii10, cpiFred, coreFred, payems, unrate, aheFred] =
    await Promise.allSettled([
      fetchBlsSeries(),
      fetchMarketQuotes(),
      fetchFredCsv("PCEPI", 24),
      fetchFredCsv("PCEPILFE", 24),
      fetchFredCsv("A191RL1Q225SBEA", 12),
      fetchFredCsv("NAPM", 18),
      fetchFredCsv("DGS2", 10),
      fetchFredCsv("DGS10", 10),
      fetchFredCsv("DFII10", 10),
      fetchFredCsv("CPIAUCSL", 24),
      fetchFredCsv("CPILFESL", 24),
      fetchFredCsv("PAYEMS", 24),
      fetchFredCsv("UNRATE", 24),
      fetchFredCsv("CES0500000003", 24),
    ]);

  const bls = settled(blsRes);
  if (bls?.cpi?.yoy != null) {
    live.cpiYoy = bls.cpi.yoy;
    live.cpiMom = bls.cpi.mom;
    live.cpiPeriod = bls.cpi.latest?.period ?? null;
    sources.cpi = "BLS (live)";
  }
  if (bls?.coreCpi?.yoy != null) {
    live.coreCpiYoy = bls.coreCpi.yoy;
    live.coreCpiMom = bls.coreCpi.mom;
    sources.cpi = "BLS (live)";
  }
  if (bls?.payrolls?.mom != null) {
    live.payrollDelta = bls.payrolls.mom;
    live.jobsPeriod = bls.payrolls.latest?.period ?? null;
    sources.jobs = "BLS (live)";
  }
  if (bls?.unemployment?.latest) {
    live.unemployment = bls.unemployment.latest.value;
    live.jobsPeriod = bls.unemployment.latest.period;
    sources.jobs = "BLS (live)";
  }
  if (bls?.ahe?.latest) {
    live.aheLevel = bls.ahe.latest.value;
    live.aheYoy = bls.ahe.yoy;
    live.aheMom = bls.ahe.mom;
    live.ahePeriod = bls.ahe.latest.period;
    sources.ahe = "BLS (live)";
  } else if (!bls) {
    notes.push("BLS daily limit hit — showing last official CPI/jobs percentages until the next successful pull.");
  }

  const cpiPts = settled(cpiFred);
  const corePts = settled(coreFred);
  if (cpiPts) {
    live.cpiYoy = yoyPercent(cpiPts)?.value ?? live.cpiYoy;
    live.cpiMom = momPct(cpiPts);
    live.cpiPeriod = latest(cpiPts)?.date ?? live.cpiPeriod;
    sources.cpi = "FRED (live)";
  }
  if (corePts) {
    live.coreCpiYoy = yoyPercent(corePts)?.value ?? live.coreCpiYoy;
    live.coreCpiMom = momPct(corePts);
    sources.cpi = "FRED (live)";
  }

  const pcePts = settled(pce);
  const corePcePts = settled(corePce);
  if (pcePts) {
    live.pceYoy = yoyPercent(pcePts)?.value ?? null;
    live.pceMom = momPct(pcePts);
    live.pcePeriod = latest(pcePts)?.date ?? null;
    sources.pce = "FRED/BEA (live)";
  }
  if (corePcePts) {
    live.corePceYoy = yoyPercent(corePcePts)?.value ?? null;
    live.corePceMom = momPct(corePcePts);
    sources.pce = "FRED/BEA (live)";
  }

  const payPts = settled(payems);
  const urPts = settled(unrate);
  if (payPts && payPts.length >= 2) {
    live.payrollDelta = payPts[payPts.length - 1].value - payPts[payPts.length - 2].value;
    live.jobsPeriod = latest(payPts)?.date ?? null;
    sources.jobs = "FRED (live)";
  }
  if (urPts) {
    live.unemployment = latest(urPts)?.value ?? null;
    live.jobsPeriod = latest(urPts)?.date ?? live.jobsPeriod;
    sources.jobs = "FRED (live)";
  }

  const ahePts = settled(aheFred);
  if (ahePts) {
    live.aheLevel = latest(ahePts)?.value ?? null;
    live.aheYoy = yoyPercent(ahePts)?.value ?? null;
    live.aheMom = momPct(ahePts);
    live.ahePeriod = latest(ahePts)?.date ?? null;
    sources.ahe = "FRED (live)";
  }

  const gdpPts = settled(gdp);
  if (gdpPts) {
    live.gdpSaar = latest(gdpPts)?.value ?? null;
    live.gdpPeriod = latest(gdpPts)?.date ?? null;
    sources.gdp = "FRED/BEA (live)";
  }

  const pmiPts = settled(napm);
  if (pmiPts) {
    live.pmi = latest(pmiPts)?.value ?? null;
    live.pmiPeriod = latest(pmiPts)?.date ?? null;
    sources.pmi = "FRED/ISM (live)";
  }

  const y2Fred = settled(dgs2);
  const y10Fred = settled(dgs10);
  const realFred = settled(dfii10);
  if (y2Fred) {
    live.y2 = latest(y2Fred)?.value ?? null;
    live.yieldPeriod = latest(y2Fred)?.date ?? null;
    sources.y2 = "FRED (live)";
    sources.path = "FRED 2y + FOMC";
  }
  if (y10Fred) {
    live.y10 = latest(y10Fred)?.value ?? null;
    live.yieldPeriod = latest(y10Fred)?.date ?? live.yieldPeriod;
    sources.y10 = "FRED (live)";
  }
  if (realFred) {
    live.y10Real = latest(realFred)?.value ?? null;
    sources.y10 = "FRED (live)";
  }

  const quotes = settled(quotesRes);
  if (quotes) {
    const y2q = quotes.find((q) => q.id === "ust2");
    const y10q = quotes.find((q) => q.id === "ust10");
    if (y2q?.price != null) {
      live.y2 = y2q.price;
      live.yieldPeriod = new Date().toISOString().slice(0, 10);
      sources.y2 = "Yahoo live";
      sources.path = "Yahoo 2y + FOMC";
    }
    if (y10q?.price != null) {
      live.y10 = y10q.price;
      live.yieldPeriod = new Date().toISOString().slice(0, 10);
      sources.y10 = live.y10Real != null ? "Yahoo 10y + cached real" : "Yahoo live";
    }
  }

  const snapshot = mergeSnapshot(cache, live);
  await writeCache(snapshot);

  return {
    cards: cardsFromSnapshot(snapshot, sources),
    notes,
    snapshotUpdatedAt: snapshot.updatedAt,
  };
}

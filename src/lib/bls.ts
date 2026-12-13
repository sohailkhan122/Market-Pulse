export type BlsSeries = {
  id: string;
  title: string;
  latest: { period: string; value: number } | null;
  yoy: number | null;
  mom: number | null;
  history: Array<{ period: string; value: number }>;
};

type BlsResponse = {
  status?: string;
  Results?: {
    series?: Array<{
      seriesID: string;
      data: Array<{ year: string; period: string; periodName?: string; value: string }>;
    }>;
  };
};

const SERIES: Record<string, string> = {
  cpi: "CUSR0000SA0",
  coreCpi: "CUSR0000SA0L1E",
  payrolls: "CES0000000001",
  unemployment: "LNS14000000",
  ahe: "CES0500000003",
};

function periodLabel(year: string, period: string) {
  const month = period.replace("M", "");
  return `${year}-${month.padStart(2, "0")}`;
}

function toHistory(rows: Array<{ year: string; period: string; value: string }>) {
  return rows
    .filter((r) => r.period.startsWith("M") && r.value !== "-")
    .map((r) => ({
      period: periodLabel(r.year, r.period),
      value: Number(r.value),
    }))
    .filter((r) => Number.isFinite(r.value))
    .sort((a, b) => a.period.localeCompare(b.period));
}

function yoyFrom(history: Array<{ period: string; value: number }>) {
  if (history.length < 13) return null;
  const last = history[history.length - 1];
  const prior = history[history.length - 13];
  if (!prior.value) return null;
  return ((last.value - prior.value) / prior.value) * 100;
}

function momFrom(history: Array<{ period: string; value: number }>) {
  if (history.length < 2) return null;
  const last = history[history.length - 1];
  const prev = history[history.length - 2];
  if (!prev.value) return null;
  return ((last.value - prev.value) / prev.value) * 100;
}

export async function fetchBlsSeries(): Promise<Record<string, BlsSeries>> {
  const year = new Date().getUTCFullYear();
  const body = {
    seriesid: Object.values(SERIES),
    startyear: String(year - 2),
    endyear: String(year),
  };
  const res = await fetch("https://api.bls.gov/publicAPI/v2/timeseries/data/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`BLS ${res.status}`);
  const json = (await res.json()) as BlsResponse;
  if (json.status && json.status !== "REQUEST_SUCCEEDED") {
    throw new Error(json.status);
  }

  const byId = new Map(
    (json.Results?.series ?? []).map((s) => [s.seriesID, toHistory(s.data)]),
  );

  const titles: Record<string, string> = {
    cpi: "CPI-U (SA)",
    coreCpi: "Core CPI (ex food & energy)",
    payrolls: "Nonfarm payrolls (level, 000s)",
    unemployment: "Unemployment rate",
    ahe: "Average hourly earnings",
  };

  const out: Record<string, BlsSeries> = {};
  for (const [key, seriesId] of Object.entries(SERIES)) {
    const history = byId.get(seriesId) ?? [];
    const last = history[history.length - 1];
    out[key] = {
      id: seriesId,
      title: titles[key],
      latest: last ? { period: last.period, value: last.value } : null,
      yoy: key === "unemployment" || key === "payrolls" ? null : yoyFrom(history),
      mom:
        key === "payrolls"
          ? history.length > 1
            ? history[history.length - 1].value - history[history.length - 2].value
            : null
          : momFrom(history),
      history: history.slice(-18),
    };
  }
  return out;
}

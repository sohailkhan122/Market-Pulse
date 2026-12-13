const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

export type SeriesPoint = { date: string; value: number };

function parseCsv(text: string, id: string): SeriesPoint[] {
  if (/access denied|<!DOCTYPE|<HTML/i.test(text)) {
    throw new Error(`FRED ${id} blocked`);
  }
  const lines = text.trim().split(/\r?\n/);
  const points: SeriesPoint[] = [];
  for (let i = 1; i < lines.length; i++) {
    const [date, raw] = lines[i].split(",");
    const value = Number(raw);
    if (date && Number.isFinite(value)) points.push({ date, value });
  }
  if (points.length === 0) throw new Error(`Empty FRED series ${id}`);
  return points;
}

export async function fetchFredCsv(id: string, limit = 36): Promise<SeriesPoint[]> {
  const url = `https://fred.stlouisfed.org/graph/fredgraph.csv?id=${encodeURIComponent(id)}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": UA, Accept: "text/csv" },
      cache: "no-store",
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`FRED ${id} ${res.status}`);
    const text = await res.text();
    const points = parseCsv(text, id);
    return points.slice(-limit);
  } finally {
    clearTimeout(timer);
  }
}

export function latest(points: SeriesPoint[] | undefined) {
  if (!points?.length) return null;
  return points[points.length - 1];
}

export function yoyPercent(points: SeriesPoint[] | undefined) {
  if (!points || points.length < 13) return null;
  const last = points[points.length - 1];
  const prior = points[points.length - 13];
  if (!prior?.value) return null;
  return {
    date: last.date,
    value: ((last.value - prior.value) / prior.value) * 100,
  };
}

export function monthlyDiff(points: SeriesPoint[] | undefined) {
  if (!points || points.length < 2) return null;
  const last = points[points.length - 1];
  const prev = points[points.length - 2];
  return {
    date: last.date,
    value: last.value - prev.value,
    level: last.value,
  };
}

export function momPct(points: SeriesPoint[] | undefined) {
  if (!points || points.length < 2) return null;
  const last = points[points.length - 1];
  const prev = points[points.length - 2];
  if (!prev.value) return null;
  return ((last.value - prev.value) / prev.value) * 100;
}

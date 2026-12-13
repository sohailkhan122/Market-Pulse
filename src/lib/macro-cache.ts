import { promises as fs } from "fs";
import path from "path";
import seed from "@/data/macro-cache.json";

export type MacroSnapshot = {
  updatedAt: string;
  cpiYoy: number | null;
  coreCpiYoy: number | null;
  cpiMom: number | null;
  coreCpiMom: number | null;
  cpiPeriod: string | null;
  pceYoy: number | null;
  corePceYoy: number | null;
  pceMom: number | null;
  corePceMom: number | null;
  pcePeriod: string | null;
  payrollDelta: number | null;
  unemployment: number | null;
  jobsPeriod: string | null;
  aheLevel: number | null;
  aheYoy: number | null;
  aheMom: number | null;
  ahePeriod: string | null;
  gdpSaar: number | null;
  gdpPeriod: string | null;
  pmi: number | null;
  pmiPeriod: string | null;
  y2: number | null;
  y10: number | null;
  y10Real: number | null;
  yieldPeriod: string | null;
};

const CACHE_PATH = path.join(process.cwd(), "src", "data", "macro-cache.json");

export function readSeed(): MacroSnapshot {
  return { ...(seed as MacroSnapshot) };
}

export async function readCache(): Promise<MacroSnapshot> {
  try {
    const raw = await fs.readFile(CACHE_PATH, "utf8");
    return { ...readSeed(), ...(JSON.parse(raw) as MacroSnapshot) };
  } catch {
    return readSeed();
  }
}

export async function writeCache(next: MacroSnapshot) {
  try {
    await fs.writeFile(CACHE_PATH, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  } catch {
    /* read-only deploy environments can skip persistence */
  }
}

export function mergeSnapshot(
  base: MacroSnapshot,
  live: Partial<MacroSnapshot>,
): MacroSnapshot {
  const out: MacroSnapshot = { ...base };
  for (const [key, value] of Object.entries(live) as Array<[keyof MacroSnapshot, MacroSnapshot[keyof MacroSnapshot]]>) {
    if (value !== null && value !== undefined) out[key] = value as never;
  }
  out.updatedAt = new Date().toISOString();
  return out;
}

import { upcomingEvents } from "@/lib/calendar";
import { ASSET_DRIVERS, DEFINITIONS, PRIMARY_SOURCES } from "@/lib/knowledge";
import { buildMacroDashboard } from "@/lib/macro";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { cards, notes, snapshotUpdatedAt } = await buildMacroDashboard();
    return NextResponse.json({
      updatedAt: new Date().toISOString(),
      snapshotUpdatedAt,
      cards,
      notes,
      calendar: upcomingEvents(),
      definitions: DEFINITIONS,
      drivers: ASSET_DRIVERS,
      sources: PRIMARY_SOURCES,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Macro fetch failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}

import { fetchMarketQuotes } from "@/lib/yahoo";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const quotes = await fetchMarketQuotes();
    return NextResponse.json({
      updatedAt: new Date().toISOString(),
      quotes,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Quote fetch failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}

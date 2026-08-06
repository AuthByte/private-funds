import { NextResponse } from "next/server";
import { funds } from "@/data/funds";

/**
 * Placeholder quotes endpoint.
 * Replace the static `price` values with a broker / market-data API later.
 */
export async function GET() {
  const quotes = funds.map((f) => ({
    ticker: f.ticker,
    price: f.price,
    nav: f.nav,
    currency: "USD",
    asOf: f.priceAsOf,
    source: "static-placeholder",
  }));

  return NextResponse.json({
    quotes,
    note: "Wire this route to a live market-data provider when ready.",
  });
}

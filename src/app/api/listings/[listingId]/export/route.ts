import { NextRequest, NextResponse } from "next/server";
import { hasSession, unauthorizedResponse } from "@/lib/auth/session";
import { store } from "@/lib/db/memory";

const csvEscape = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ listingId: string }> },
) {
  if (!hasSession(request)) {
    return unauthorizedResponse();
  }

  const { listingId } = await context.params;
  const listing = store.listings.find((item) => item.id === listingId);
  if (!listing) {
    return NextResponse.json({ error: "Listing not found" }, { status: 404 });
  }

  const csv = [
    ["title", "description", "suggested_price", "channel"].join(","),
    [
      csvEscape(listing.title),
      csvEscape(listing.description),
      csvEscape(listing.suggested_price),
      csvEscape(listing.channel),
    ].join(","),
  ].join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${listing.id}.csv"`,
    },
  });
}

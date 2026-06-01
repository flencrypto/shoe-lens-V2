import { NextRequest, NextResponse } from "next/server";
import { hasSession, unauthorizedResponse } from "@/lib/auth/session";
import { store } from "@/lib/db/memory";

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
  return NextResponse.json({ listing });
}

export async function PATCH(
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

  const body = (await request.json()) as {
    title?: string;
    description?: string;
    suggested_price?: number;
  };

  listing.title = body.title?.trim() || listing.title;
  listing.description = body.description?.trim() || listing.description;
  listing.suggested_price = Number.isFinite(body.suggested_price)
    ? Number(body.suggested_price)
    : listing.suggested_price;
  listing.updated_at = new Date().toISOString();

  return NextResponse.json({ listing });
}

import { NextRequest, NextResponse } from "next/server";
import { analysisSchema } from "@/lib/ai/contracts";
import { generateListingDraft } from "@/lib/ai/listing";
import { hasSession, unauthorizedResponse } from "@/lib/auth/session";
import { logEvent, newId, store } from "@/lib/db/memory";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ productId: string }> },
) {
  if (!hasSession(request)) {
    return unauthorizedResponse();
  }

  const { productId } = await context.params;
  const product = store.products.find((item) => item.id === productId);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const analysisRecord = [...store.ai_analyses].reverse().find((item) => item.product_id === productId);
  if (!analysisRecord) {
    return NextResponse.json({ error: "Run analysis first" }, { status: 400 });
  }

  const analysis = analysisSchema.parse(JSON.parse(analysisRecord.raw_response_json));
  const draft = generateListingDraft(product.title, analysis);
  const timestamp = new Date().toISOString();
  const listingId = newId("listing");

  store.listings.push({
    id: listingId,
    product_id: product.id,
    channel: "generic-marketplace",
    title: draft.title,
    description: `${draft.shortDescription}\n\n${draft.fullDescription}\n\n${draft.bulletPoints.join("\n")}`,
    price_min: draft.priceMin,
    price_max: draft.priceMax,
    suggested_price: draft.suggestedPrice,
    tags_json: JSON.stringify(draft.tags),
    status: "draft",
    created_at: timestamp,
    updated_at: timestamp,
  });

  product.status = "ready";
  product.updated_at = timestamp;

  logEvent("listing.generated", { listingId, productId: product.id });

  return NextResponse.json({ listingId }, { status: 201 });
}

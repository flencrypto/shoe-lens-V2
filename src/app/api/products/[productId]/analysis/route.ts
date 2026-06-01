import { NextRequest, NextResponse } from "next/server";
import { hasSession, unauthorizedResponse } from "@/lib/auth/session";
import { analyzeWithHuggingFaceSpace } from "@/lib/ai/client";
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

  const imageUrls = store.product_images
    .filter((item) => item.product_id === productId)
    .map((item) => item.storage_url);

  const analysis = await analyzeWithHuggingFaceSpace(imageUrls);

  store.ai_analyses.push({
    id: newId("analysis"),
    product_id: productId,
    model_provider: "huggingface",
    model_name: "solelens-demo-space",
    model_version: "v0.1",
    prompt_version: "listing-analysis-2026-06",
    raw_response_json: JSON.stringify(analysis),
    confidence_score: analysis.confidence,
    created_at: new Date().toISOString(),
  });

  product.category = analysis.category;
  product.brand = analysis.brand_candidates[0] ?? null;
  product.condition = analysis.condition;
  product.status = "needs_review";
  product.updated_at = new Date().toISOString();

  logEvent("analysis.completed", { productId, confidence: analysis.confidence });
  return NextResponse.json({ analysis });
}

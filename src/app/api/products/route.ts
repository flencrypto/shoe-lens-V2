import { NextRequest, NextResponse } from "next/server";
import { hasSession, unauthorizedResponse } from "@/lib/auth/session";
import { logEvent, newId, store } from "@/lib/db/memory";
import { uploadProductImage } from "@/lib/storage";

const now = () => new Date().toISOString();

export async function GET(request: NextRequest) {
  if (!hasSession(request)) {
    return unauthorizedResponse();
  }

  return NextResponse.json({ products: store.products });
}

export async function POST(request: NextRequest) {
  if (!hasSession(request)) {
    return unauthorizedResponse();
  }

  const body = (await request.json()) as {
    title?: string;
    notes?: string;
    imageNames?: string[];
  };

  const title = body.title?.trim();
  if (!title) {
    return NextResponse.json({ error: "title is required" }, { status: 400 });
  }

  const productId = newId("prod");
  const timestamp = now();

  store.products.push({
    id: productId,
    workspace_id: "ws_demo",
    title,
    category: null,
    brand: null,
    size: null,
    condition: null,
    status: "draft",
    created_at: timestamp,
    updated_at: timestamp,
  });

  (body.imageNames ?? []).forEach((fileName, index) => {
    const uploaded = uploadProductImage({ productId, fileName, order: index });
    store.product_images.push({
      id: newId("img"),
      product_id: productId,
      storage_url: uploaded.storage_url,
      thumbnail_url: uploaded.thumbnail_url,
      sort_order: index,
      ai_quality_score: null,
      created_at: timestamp,
    });
  });

  logEvent("product.created", { productId, notes: body.notes ?? "" });

  return NextResponse.json({ productId }, { status: 201 });
}

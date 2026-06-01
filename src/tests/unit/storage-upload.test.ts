import { describe, expect, it } from "vitest";
import { uploadProductImage } from "@/lib/storage";

describe("uploadProductImage", () => {
  it("returns deterministic storage and thumbnail URLs", () => {
    const uploaded = uploadProductImage({ productId: "prod_1", fileName: "front view.jpg", order: 0 });
    expect(uploaded.storage_url).toContain("prod_1");
    expect(uploaded.storage_url).toContain("front-view.jpg");
    expect(uploaded.thumbnail_url).toContain("?w=512");
  });
});

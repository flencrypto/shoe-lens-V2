import { describe, expect, it } from "vitest";
import { generateListingDraft } from "@/lib/ai/listing";

describe("generateListingDraft", () => {
  it("creates title, tags, and price range", () => {
    const draft = generateListingDraft("Air Max", {
      category: "sneakers",
      brand_candidates: ["Nike"],
      model_candidates: ["Air Max 90"],
      condition: "used_good",
      visible_flaws: ["creasing"],
      colorway: "black/white",
      materials: ["mesh"],
      confidence: 0.8,
      listing_risks: ["verify size label"],
      recommended_photo_fixes: ["add outsole shot"],
    });

    expect(draft.title).toContain("Nike");
    expect(draft.tags).toContain("sneakers");
    expect(draft.priceMin).toBeLessThan(draft.priceMax);
  });
});

import { describe, expect, it } from "vitest";
import { analysisSchema } from "@/lib/ai/contracts";

describe("analysisSchema", () => {
  it("validates a complete AI payload", () => {
    const parsed = analysisSchema.parse({
      category: "sneakers",
      brand_candidates: ["Nike"],
      model_candidates: ["Air Max"],
      condition: "used_good",
      visible_flaws: ["minor outsole wear"],
      colorway: "black/white",
      materials: ["leather"],
      confidence: 0.82,
      listing_risks: ["verify size label"],
      recommended_photo_fixes: ["add sole photo"],
    });

    expect(parsed.category).toBe("sneakers");
  });

  it("rejects confidence above one", () => {
    expect(() =>
      analysisSchema.parse({
        category: "sneakers",
        brand_candidates: [],
        model_candidates: [],
        condition: "used",
        visible_flaws: [],
        colorway: "white",
        materials: [],
        confidence: 1.1,
        listing_risks: [],
        recommended_photo_fixes: [],
      }),
    ).toThrow();
  });
});

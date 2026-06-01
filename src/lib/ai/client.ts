import { analysisSchema, type AnalysisContract } from "@/lib/ai/contracts";

export const analyzeWithHuggingFaceSpace = async (imageUrls: string[]): Promise<AnalysisContract> => {
  const base: AnalysisContract = {
    category: "sneakers",
    brand_candidates: ["Nike"],
    model_candidates: ["Air Max"],
    condition: "used_good",
    visible_flaws: ["minor outsole wear", "creasing"],
    colorway: "black/white",
    materials: ["leather", "mesh"],
    confidence: imageUrls.length ? 0.82 : 0.65,
    listing_risks: ["verify size label", "check authenticity markers"],
    recommended_photo_fixes: ["add sole photo", "add size tag close-up"],
  };

  return analysisSchema.parse(base);
};

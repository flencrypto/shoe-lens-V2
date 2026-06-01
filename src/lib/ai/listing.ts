import type { AnalysisContract } from "@/lib/ai/contracts";

export interface ListingDraft {
  title: string;
  shortDescription: string;
  fullDescription: string;
  bulletPoints: string[];
  conditionDisclosure: string;
  tags: string[];
  priceMin: number;
  priceMax: number;
  suggestedPrice: number;
  missingInfoChecklist: string[];
}

export const generateListingDraft = (
  productTitle: string,
  analysis: AnalysisContract,
): ListingDraft => {
  const title = `${analysis.brand_candidates[0] ?? "Brand"} ${analysis.model_candidates[0] ?? productTitle} ${analysis.colorway}`.trim();
  const priceMin = 60;
  const priceMax = 110;

  return {
    title,
    shortDescription: `${analysis.condition.replace("_", " ")} ${analysis.category} listing ready for resale.`,
    fullDescription: [
      `${title} in ${analysis.condition.replace("_", " ")} condition.`,
      `Materials: ${analysis.materials.join(", ") || "Unknown"}.`,
      `Visible flaws: ${analysis.visible_flaws.join(", ") || "None noted"}.`,
    ].join(" "),
    bulletPoints: [
      `Category: ${analysis.category}`,
      `Condition: ${analysis.condition}`,
      `Colorway: ${analysis.colorway}`,
      ...analysis.listing_risks.map((risk) => `Risk check: ${risk}`),
    ],
    conditionDisclosure: `Please review photos carefully. Identified flaws: ${analysis.visible_flaws.join(", ") || "none"}.`,
    tags: [
      analysis.category,
      ...analysis.brand_candidates,
      ...analysis.model_candidates,
      analysis.colorway,
    ]
      .map((value) => value.toLowerCase().replace(/\s+/g, "-"))
      .filter(Boolean),
    priceMin,
    priceMax,
    suggestedPrice: Math.round((priceMin + priceMax) / 2),
    missingInfoChecklist: ["Verify size label", "Add outsole close-up", "Add authenticity marker photo"],
  };
};

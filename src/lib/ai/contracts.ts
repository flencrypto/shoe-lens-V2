import { z } from "zod";

export const analysisSchema = z.object({
  category: z.string().min(1),
  brand_candidates: z.array(z.string()).default([]),
  model_candidates: z.array(z.string()).default([]),
  condition: z.string().min(1),
  visible_flaws: z.array(z.string()).default([]),
  colorway: z.string().min(1),
  materials: z.array(z.string()).default([]),
  confidence: z.number().min(0).max(1),
  listing_risks: z.array(z.string()).default([]),
  recommended_photo_fixes: z.array(z.string()).default([]),
});

export type AnalysisContract = z.infer<typeof analysisSchema>;

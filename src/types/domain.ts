export type Plan = "free" | "pro" | "studio" | "marketplace";
export type ProductStatus = "draft" | "needs_review" | "ready" | "published";

export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url: string | null;
  plan: Plan;
  created_at: string;
}

export interface Workspace {
  id: string;
  name: string;
  owner_id: string;
  billing_status: "trial" | "active" | "past_due";
  created_at: string;
}

export interface Product {
  id: string;
  workspace_id: string;
  title: string;
  category: string | null;
  brand: string | null;
  size: string | null;
  condition: string | null;
  status: ProductStatus;
  created_at: string;
  updated_at: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  storage_url: string;
  thumbnail_url: string;
  sort_order: number;
  ai_quality_score: number | null;
  created_at: string;
}

export interface AiAnalysis {
  id: string;
  product_id: string;
  model_provider: string;
  model_name: string;
  model_version: string;
  prompt_version: string;
  raw_response_json: string;
  confidence_score: number;
  created_at: string;
}

export interface Listing {
  id: string;
  product_id: string;
  channel: string;
  title: string;
  description: string;
  price_min: number;
  price_max: number;
  suggested_price: number;
  tags_json: string;
  status: "draft" | "ready" | "published";
  created_at: string;
  updated_at: string;
}

export interface ConnectorAccount {
  id: string;
  workspace_id: string;
  provider: string;
  access_token_encrypted: string;
  refresh_token_encrypted: string;
  scopes_json: string;
  status: "connected" | "disconnected";
  created_at: string;
}

export interface Event {
  id: string;
  workspace_id: string;
  actor_id: string;
  type: string;
  payload_json: string;
  created_at: string;
}

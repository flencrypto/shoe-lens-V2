import type {
  AiAnalysis,
  ConnectorAccount,
  Event,
  Listing,
  Product,
  ProductImage,
  User,
  Workspace,
} from "@/types/domain";

export interface AppStore {
  users: User[];
  workspaces: Workspace[];
  products: Product[];
  product_images: ProductImage[];
  ai_analyses: AiAnalysis[];
  listings: Listing[];
  connector_accounts: ConnectorAccount[];
  events: Event[];
}

const now = () => new Date().toISOString();

const seeded: AppStore = {
  users: [
    {
      id: "user_demo",
      email: "demo@solelens.ai",
      name: "Demo Seller",
      avatar_url: null,
      plan: "pro",
      created_at: now(),
    },
  ],
  workspaces: [
    {
      id: "ws_demo",
      name: "Demo Workspace",
      owner_id: "user_demo",
      billing_status: "trial",
      created_at: now(),
    },
  ],
  products: [],
  product_images: [],
  ai_analyses: [],
  listings: [],
  connector_accounts: [],
  events: [],
};

const globalStore = globalThis as typeof globalThis & {
  __solelensStore?: AppStore;
};

export const store = globalStore.__solelensStore ?? seeded;
if (!globalStore.__solelensStore) {
  globalStore.__solelensStore = store;
}

export const newId = (prefix: string) => `${prefix}_${crypto.randomUUID()}`;

export const logEvent = (type: string, payload: Record<string, unknown>) => {
  store.events.push({
    id: newId("evt"),
    workspace_id: "ws_demo",
    actor_id: "user_demo",
    type,
    payload_json: JSON.stringify(payload),
    created_at: now(),
  });
};

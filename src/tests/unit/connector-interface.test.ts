import { describe, expect, it } from "vitest";
import { HuggingFaceSpaceConnector } from "@/lib/connectors/huggingface-space";

describe("connector interface", () => {
  it("implements connect, sync, publish, and disconnect", async () => {
    const connector = new HuggingFaceSpaceConnector();
    const auth = await connector.connect();
    const sync = await connector.sync({ workspaceId: "ws_demo" });
    const publish = await connector.publishListing({ listingId: "listing_1", channel: "ebay" });
    await connector.disconnect();

    expect(auth.status).toBe("connected");
    expect(sync.synced).toBeGreaterThanOrEqual(0);
    expect(publish.status).toBe("published");
  });
});

import type {
  Connector,
  ConnectorAuthResult,
  PublishListingInput,
  PublishResult,
  SyncInput,
  SyncResult,
} from "@/lib/connectors/types";

export class HuggingFaceSpaceConnector implements Connector {
  provider = "huggingface-space";

  async connect(): Promise<ConnectorAuthResult> {
    return { status: "connected", accountId: "hf-demo-account" };
  }

  async sync(input: SyncInput): Promise<SyncResult> {
    void input;
    return { synced: 1 };
  }

  async publishListing(input: PublishListingInput): Promise<PublishResult> {
    return { externalId: `${input.channel}-${input.listingId}`, status: "published" };
  }

  async disconnect(): Promise<void> {
    return;
  }
}

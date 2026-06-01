export interface ConnectorAuthResult {
  status: "connected";
  accountId: string;
}

export interface SyncInput {
  workspaceId: string;
}

export interface SyncResult {
  synced: number;
}

export interface PublishListingInput {
  listingId: string;
  channel: string;
}

export interface PublishResult {
  externalId: string;
  status: "published";
}

export interface Connector {
  provider: string;
  connect(): Promise<ConnectorAuthResult>;
  sync(input: SyncInput): Promise<SyncResult>;
  publishListing(input: PublishListingInput): Promise<PublishResult>;
  disconnect(): Promise<void>;
}

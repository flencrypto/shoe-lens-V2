const STORAGE_KEY = "solelens-offline-drafts";

export interface OfflineDraft {
  id: string;
  payload: Record<string, unknown>;
  createdAt: string;
}

export const enqueueOfflineDraft = (draft: OfflineDraft) => {
  if (typeof window === "undefined") return;
  const existing = readOfflineDrafts();
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, draft]));
};

export const readOfflineDrafts = (): OfflineDraft[] => {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as OfflineDraft[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

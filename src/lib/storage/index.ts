export interface UploadImageInput {
  productId: string;
  fileName: string;
  order: number;
}

export const uploadProductImage = ({ productId, fileName, order }: UploadImageInput) => {
  const safe = fileName.replace(/[^a-zA-Z0-9._-]/g, "-");
  const base = `https://blob.solelens.local/${productId}/${order}-${safe}`;
  return {
    storage_url: base,
    thumbnail_url: `${base}?w=512&q=80`,
  };
};

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface Props {
  listingId: string;
  initialTitle: string;
  initialDescription: string;
  initialSuggestedPrice: number;
}

export const ListingEditorForm = ({
  listingId,
  initialTitle,
  initialDescription,
  initialSuggestedPrice,
}: Props) => {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const [suggestedPrice, setSuggestedPrice] = useState(initialSuggestedPrice);
  const [saved, setSaved] = useState(false);

  const save = async () => {
    const response = await fetch(`/api/listings/${listingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, suggested_price: suggestedPrice }),
    });

    setSaved(response.ok);
  };

  return (
    <div className="space-y-3">
      <label className="block">
        <span className="mb-1 block text-sm">SEO title</span>
        <input className="w-full rounded border border-zinc-300 px-3 py-2" value={title} onChange={(event) => setTitle(event.target.value)} />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm">Full description</span>
        <textarea
          className="w-full rounded border border-zinc-300 px-3 py-2"
          rows={7}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm">Suggested price ($)</span>
        <input
          type="number"
          className="w-full rounded border border-zinc-300 px-3 py-2"
          value={suggestedPrice}
          onChange={(event) => setSuggestedPrice(Number(event.target.value))}
        />
      </label>
      <div className="flex items-center gap-3">
        <Button onClick={save}>Save listing</Button>
        <a className="rounded border px-3 py-2 text-sm" href={`/api/listings/${listingId}/export`}>
          Export CSV
        </a>
        {saved ? <span className="text-sm text-emerald-700">Saved.</span> : null}
      </div>
    </div>
  );
};

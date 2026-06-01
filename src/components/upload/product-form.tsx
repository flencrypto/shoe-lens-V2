"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export const ProductForm = () => {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [imageNames, setImageNames] = useState("pair-front.jpg\npair-sole.jpg");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    const response = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        notes,
        imageNames: imageNames
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
      }),
    });

    if (!response.ok) {
      setLoading(false);
      return;
    }

    const payload = (await response.json()) as { productId: string };
    router.push(`/products/${payload.productId}`);
  };

  return (
    <form className="space-y-3" onSubmit={onSubmit}>
      <label className="block">
        <span className="mb-1 block text-sm">Product title</span>
        <input
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="w-full rounded border border-zinc-300 px-3 py-2"
          placeholder="Nike Air Max 90"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm">Notes</span>
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          className="w-full rounded border border-zinc-300 px-3 py-2"
          rows={3}
          placeholder="Condition notes and details"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm">Photo file names (one per line)</span>
        <textarea
          value={imageNames}
          onChange={(event) => setImageNames(event.target.value)}
          className="w-full rounded border border-zinc-300 px-3 py-2"
          rows={3}
        />
      </label>
      <Button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create product"}
      </Button>
    </form>
  );
};

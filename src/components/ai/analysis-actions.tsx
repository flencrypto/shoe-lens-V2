"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface Props {
  productId: string;
  hasAnalysis: boolean;
}

export const AnalysisActions = ({ productId, hasAnalysis }: Props) => {
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  const runAnalysis = async () => {
    setBusy(true);
    await fetch(`/api/products/${productId}/analysis`, { method: "POST" });
    router.refresh();
    setBusy(false);
  };

  const generateListing = async () => {
    setBusy(true);
    const response = await fetch(`/api/products/${productId}/listing`, { method: "POST" });
    const payload = (await response.json()) as { listingId: string };
    router.push(`/listings/${payload.listingId}/edit`);
  };

  return (
    <div className="flex flex-wrap gap-3">
      <Button disabled={busy} onClick={runAnalysis}>
        Run AI analysis
      </Button>
      <Button disabled={busy || !hasAnalysis} onClick={generateListing} className="bg-emerald-700 hover:bg-emerald-600">
        Generate listing draft
      </Button>
    </div>
  );
};

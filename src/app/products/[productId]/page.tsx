import { AnalysisActions } from "@/components/ai/analysis-actions";
import { Sidebar } from "@/components/dashboard/sidebar";
import { analysisSchema } from "@/lib/ai/contracts";
import { store } from "@/lib/db/memory";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  const product = store.products.find((item) => item.id === productId);
  const images = store.product_images.filter((item) => item.product_id === productId);
  const analysisRecord = [...store.ai_analyses].reverse().find((item) => item.product_id === productId);
  const analysis = analysisRecord ? analysisSchema.parse(JSON.parse(analysisRecord.raw_response_json)) : null;

  if (!product) {
    return <main className="p-4">Product not found.</main>;
  }

  return (
    <main className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <section className="flex-1 space-y-4 p-4">
        <h1 className="text-2xl font-semibold">{product.title}</h1>
        <AnalysisActions productId={product.id} hasAnalysis={!!analysis} />
        <div className="grid gap-4 lg:grid-cols-2">
          <article className="rounded border border-zinc-200 bg-white p-4">
            <h2 className="mb-2 font-semibold">Uploaded photos</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {images.map((image) => (
                <li key={image.id}>{image.storage_url}</li>
              ))}
            </ul>
          </article>
          <article className="rounded border border-zinc-200 bg-white p-4">
            <h2 className="mb-2 font-semibold">AI Analysis Review</h2>
            {analysis ? (
              <pre className="overflow-auto rounded bg-zinc-900 p-3 text-xs text-zinc-100">{JSON.stringify(analysis, null, 2)}</pre>
            ) : (
              <p className="text-sm">Run analysis to detect category, condition, risks, and missing details.</p>
            )}
          </article>
        </div>
      </section>
    </main>
  );
}

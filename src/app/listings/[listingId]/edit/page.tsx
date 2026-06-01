import { ListingEditorForm } from "@/components/listing-editor/editor-form";
import { Sidebar } from "@/components/dashboard/sidebar";
import { store } from "@/lib/db/memory";

export default async function ListingEditorPage({
  params,
}: {
  params: Promise<{ listingId: string }>;
}) {
  const { listingId } = await params;
  const listing = store.listings.find((item) => item.id === listingId);

  if (!listing) {
    return <main className="p-4">Listing not found.</main>;
  }

  return (
    <main className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <section className="flex-1 p-4">
        <h1 className="mb-3 text-2xl font-semibold">Listing Editor</h1>
        <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
          <div className="rounded border border-zinc-200 bg-white p-4">
            <ListingEditorForm
              listingId={listing.id}
              initialTitle={listing.title}
              initialDescription={listing.description}
              initialSuggestedPrice={listing.suggested_price}
            />
          </div>
          <aside className="rounded border border-zinc-200 bg-white p-4 text-sm">
            <h2 className="mb-2 font-semibold">Missing info checklist</h2>
            <ul className="list-disc space-y-1 pl-5">
              <li>Verify size label</li>
              <li>Add outsole close-up</li>
              <li>Add authenticity marker photo</li>
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
}

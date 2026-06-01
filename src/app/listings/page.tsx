import Link from "next/link";
import { Sidebar } from "@/components/dashboard/sidebar";
import { store } from "@/lib/db/memory";

export default function ListingsPage() {
  return (
    <main className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <section className="flex-1 p-4">
        <h1 className="mb-3 text-2xl font-semibold">Listings</h1>
        <ul className="rounded border border-zinc-200 bg-white p-4 text-sm">
          {store.listings.length === 0 ? (
            <li>No listings yet.</li>
          ) : (
            store.listings.map((listing) => (
              <li key={listing.id}>
                <Link className="underline" href={`/listings/${listing.id}/edit`}>
                  {listing.title}
                </Link>
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  );
}

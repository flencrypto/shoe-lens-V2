import Link from "next/link";
import { Sidebar } from "@/components/dashboard/sidebar";
import { store } from "@/lib/db/memory";

export default function InventoryPage() {
  return (
    <main className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <section className="flex-1 p-4">
        <h1 className="mb-3 text-2xl font-semibold">Inventory</h1>
        <div className="rounded border border-zinc-200 bg-white p-4 text-sm">
          {store.products.length === 0 ? (
            <p>No inventory yet.</p>
          ) : (
            <ul className="space-y-2">
              {store.products.map((product) => (
                <li key={product.id}>
                  <Link className="underline" href={`/products/${product.id}`}>
                    {product.title}
                  </Link>{" "}
                  · {product.status}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}

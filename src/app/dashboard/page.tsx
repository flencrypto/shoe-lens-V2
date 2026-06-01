import Link from "next/link";
import { Sidebar } from "@/components/dashboard/sidebar";
import { store } from "@/lib/db/memory";

export default function DashboardPage() {
  const rows = store.products.slice(-8).reverse();

  return (
    <main className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <section className="flex-1 p-4">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <Link className="rounded bg-black px-4 py-2 text-white" href="/products/new">
            + New product
          </Link>
        </div>
        <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <div className="overflow-hidden rounded border border-zinc-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-zinc-100 text-left">
                <tr>
                  <th className="p-2">Title</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Updated</th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td className="p-3" colSpan={3}>
                      No products yet. Create your first listing.
                    </td>
                  </tr>
                ) : (
                  rows.map((product) => (
                    <tr key={product.id} className="border-t">
                      <td className="p-2">
                        <Link className="underline" href={`/products/${product.id}`}>
                          {product.title}
                        </Link>
                      </td>
                      <td className="p-2">{product.status}</td>
                      <td className="p-2">{new Date(product.updated_at).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <aside className="rounded border border-zinc-200 bg-white p-3 text-sm">
            <h2 className="mb-2 font-semibold">Insights</h2>
            <p>Track AI confidence, missing details, and publishing readiness from one workspace.</p>
          </aside>
        </div>
      </section>
    </main>
  );
}

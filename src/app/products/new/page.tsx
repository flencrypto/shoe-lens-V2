import { Sidebar } from "@/components/dashboard/sidebar";
import { ProductForm } from "@/components/upload/product-form";

export default function NewProductPage() {
  return (
    <main className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <section className="flex-1 p-4">
        <h1 className="mb-3 text-2xl font-semibold">New Product Capture</h1>
        <p className="mb-4 text-sm text-zinc-600">Mobile-safe capture flow and upload retry are handled by the PWA service worker.</p>
        <div className="max-w-2xl rounded border border-zinc-200 bg-white p-4">
          <ProductForm />
        </div>
      </section>
    </main>
  );
}

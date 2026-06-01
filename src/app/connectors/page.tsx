import { Sidebar } from "@/components/dashboard/sidebar";

const connectors = ["Google Drive", "Gmail", "Google Sheets/CSV", "Stripe", "Vercel Blob", "Hugging Face Space"];

export default function ConnectorsPage() {
  return (
    <main className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <section className="flex-1 p-4">
        <h1 className="mb-3 text-2xl font-semibold">Connectors</h1>
        <ul className="rounded border border-zinc-200 bg-white p-4 text-sm">
          {connectors.map((name) => (
            <li key={name} className="border-b py-2 last:border-b-0">
              {name} · connector-ready
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

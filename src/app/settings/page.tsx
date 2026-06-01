import { Sidebar } from "@/components/dashboard/sidebar";

export default function SettingsPage() {
  return (
    <main className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <section className="flex-1 p-4">
        <h1 className="mb-3 text-2xl font-semibold">Settings & Billing</h1>
        <div className="grid gap-3 text-sm md:grid-cols-3">
          <article className="rounded border border-zinc-200 bg-white p-3">
            <h2 className="font-semibold">Free</h2>
            <p>20 analyses/month · manual export</p>
          </article>
          <article className="rounded border border-zinc-200 bg-white p-3">
            <h2 className="font-semibold">Pro</h2>
            <p>300 analyses/month · bulk upload · CSV/Sheets</p>
          </article>
          <article className="rounded border border-zinc-200 bg-white p-3">
            <h2 className="font-semibold">Studio</h2>
            <p>Team workspace · automation · advanced analytics</p>
          </article>
        </div>
      </section>
    </main>
  );
}

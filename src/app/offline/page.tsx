export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-6">
      <h1 className="text-2xl font-semibold">You are offline</h1>
      <p className="mt-2 text-sm">Draft edits are queued and will sync when the network reconnects.</p>
    </main>
  );
}

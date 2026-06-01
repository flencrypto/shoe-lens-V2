export default function SignInPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center gap-4 px-6">
      <h1 className="text-2xl font-semibold">Sign in to SOLELENS</h1>
      <form action="/api/auth/signin" method="post" className="space-y-3 rounded border border-zinc-200 bg-white p-4">
        <label className="block">
          <span className="mb-1 block text-sm">Email</span>
          <input name="email" type="email" required defaultValue="demo@solelens.ai" className="w-full rounded border border-zinc-300 px-3 py-2" />
        </label>
        <button className="rounded bg-black px-4 py-2 text-white" type="submit">
          Continue
        </button>
      </form>
    </main>
  );
}

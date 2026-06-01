import Link from "next/link";
import { getSessionUserId } from "@/lib/auth/session";

export default async function Home() {
  const userId = await getSessionUserId();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center gap-4 px-6">
      <h1 className="text-3xl font-semibold">SOLELENS</h1>
      <p>Capture product photos, run AI analysis, and generate export-ready listings.</p>
      <Link className="w-fit rounded bg-black px-4 py-2 text-white" href={userId ? "/dashboard" : "/signin"}>
        {userId ? "Open dashboard" : "Sign in"}
      </Link>
    </main>
  );
}

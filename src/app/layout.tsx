import type { Metadata } from "next";
import "./globals.css";
import { PwaClient } from "@/components/pwa-client";

export const metadata: Metadata = {
  title: "SOLELENS",
  description: "AI-native listing intelligence for resale sellers",
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-zinc-50 text-zinc-900">
        <PwaClient />
        {children}
      </body>
    </html>
  );
}

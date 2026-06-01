import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

describe("PWA assets", () => {
  it("includes valid manifest metadata", () => {
    const manifestPath = path.resolve(process.cwd(), "public/manifest.webmanifest");
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as {
      name: string;
      icons: Array<{ src: string }>;
    };

    expect(manifest.name).toBe("SOLELENS");
    expect(manifest.icons.length).toBeGreaterThan(0);
  });

  it("service worker defines install and fetch handlers", () => {
    const swPath = path.resolve(process.cwd(), "public/sw.js");
    const source = fs.readFileSync(swPath, "utf8");

    expect(source).toContain("addEventListener(\"install\"");
    expect(source).toContain("addEventListener(\"fetch\"");
  });
});

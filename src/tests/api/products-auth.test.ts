import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "@/app/api/products/route";
import { SESSION_COOKIE } from "@/lib/auth/session";

describe("products route auth", () => {
  it("returns 401 without session cookie", async () => {
    const request = new NextRequest("http://localhost/api/products");
    const response = await GET(request);
    expect(response.status).toBe(401);
  });

  it("returns 200 with session cookie", async () => {
    const request = new NextRequest("http://localhost/api/products", {
      headers: { cookie: `${SESSION_COOKIE}=demo@solelens.ai` },
    });
    const response = await GET(request);
    expect(response.status).toBe(200);
  });
});

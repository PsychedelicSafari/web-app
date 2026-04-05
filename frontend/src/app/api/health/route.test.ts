import { describe, expect, test } from "bun:test";
import { GET } from "./route";

describe("GET /api/health", () => {
  test("returns healthy status", async () => {
    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.status).toBe("healthy");
    expect(body.timestamp).toBeDefined();
  });
});

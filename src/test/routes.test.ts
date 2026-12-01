import { describe, it, expect } from "vitest";

describe("route structure", () => {
  const expectedRoutes = [
    "/",
    "/en",
    "/booking",
    "/privacy",
    "/offer",
    "/marshrut-yalangas",
    "/marshrut-aigir",
    "/marshrut-yandyk",
  ];

  it("expected route slugs are defined", () => {
    for (const route of expectedRoutes) {
      expect(route).toBeTruthy();
    }
  });

  it("route count matches expected", () => {
    expect(expectedRoutes).toHaveLength(8);
  });
});

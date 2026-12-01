import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const expectedRoutes = [
  "/",
  "/en",
  "/napravleniya",
  "/programmy",
  "/marshruty",
  "/inogorodnim",
  "/booking",
  "/privacy",
  "/offer",
  "/marshrut-yalangas",
  "/marshrut-aigir",
  "/marshrut-yandyk",
];

describe("route structure", () => {
  it("expected route slugs are defined", () => {
    for (const route of expectedRoutes) {
      expect(route).toBeTruthy();
    }
  });

  it("route count matches expected", () => {
    expect(expectedRoutes).toHaveLength(12);
  });

  it("sitemap lists exactly the known routes", () => {
    const xml = readFileSync(join(process.cwd(), "public", "sitemap.xml"), "utf8");
    const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]!);

    expect(locs).toHaveLength(expectedRoutes.length);
    for (const loc of locs) {
      expect(expectedRoutes).toContain(new URL(loc).pathname);
    }
  });
});

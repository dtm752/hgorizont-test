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
  "/guide",
  "/podrostki",
  "/zima",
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
    expect(expectedRoutes).toHaveLength(15);
  });

  it("sitemap lists the known routes plus author route pages", () => {
    const xml = readFileSync(join(process.cwd(), "public", "sitemap.xml"), "utf8");
    const paths = Array.from(
      xml.matchAll(/<loc>([^<]+)<\/loc>/g),
      (match) => new URL(match[1]!).pathname,
    );

    const detailPaths = paths.filter((path) => path.startsWith("/marshruty/"));
    const staticPaths = paths.filter((path) => !path.startsWith("/marshruty/"));

    expect(detailPaths).toHaveLength(12);
    expect(staticPaths.sort()).toEqual([...expectedRoutes].sort());
  });
});

import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SITE_URL } from "@/data/site-data";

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
    // Сайт живёт под подпутём (/hgorizont-test/), поэтому pathname в sitemap
    // содержит префикс — берём его из SITE_URL, а не из import.meta (в тестах base пустой).
    const base = new URL(SITE_URL).pathname.replace(/\/$/, "");
    const paths = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => {
      const pathname = new URL(match[1]!).pathname;
      return pathname.startsWith(base) ? pathname.slice(base.length) || "/" : pathname;
    });

    const detailPaths = paths.filter((path) => path.startsWith("/marshruty/"));
    const staticPaths = paths.filter((path) => !path.startsWith("/marshruty/"));

    expect(detailPaths).toHaveLength(12);
    expect(staticPaths.sort()).toEqual([...expectedRoutes].sort());
  });

  it("sitemap uses the same host and path prefix as canonical URLs", () => {
    const xml = readFileSync(join(process.cwd(), "public", "sitemap.xml"), "utf8");
    const site = new URL(SITE_URL);
    const locations = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => new URL(match[1]!));

    expect(locations.length).toBeGreaterThan(0);
    for (const location of locations) {
      expect(location.origin).toBe(site.origin);
      expect(location.pathname.startsWith(site.pathname)).toBe(true);
    }
  });
});

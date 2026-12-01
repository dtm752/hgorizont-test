import { describe, it, expect } from "vitest";
import {
  ASSETS,
  CONTACTS,
  DAY_ROUTES,
  GALLERY_ITEMS,
  HEADER_QUOTE,
  jpgFallback,
  LOGO,
  OG_IMAGE,
  SITE_URL,
  webpSrcSet,
} from "@/data/site-data";

describe("site-data integrity", () => {
  it("ASSETS contains all required image URLs", () => {
    expect(ASSETS.logo).toBeDefined();
    expect(ASSETS.heroRidge).toBeDefined();
    expect(ASSETS.yalangas).toBeDefined();
    expect(ASSETS.aigir).toBeDefined();
    expect(ASSETS.yandyk).toBeDefined();
    expect(ASSETS.rafting).toBeDefined();
    expect(ASSETS.guideAndrey).toBeDefined();
    expect(ASSETS.zubchatki).toBeDefined();
    expect(ASSETS.malinovaya).toBeDefined();
    expect(ASSETS.quadPassengers).toBeDefined();
    expect(ASSETS.gastro).toBeDefined();
  });

  it("ASSETS URLs are non-empty strings", () => {
    for (const [key, value] of Object.entries(ASSETS)) {
      expect(typeof value).toBe("string");
      expect(value.length).toBeGreaterThan(0);
    }
  });

  it("CONTACTS contains phone numbers and VK", () => {
    expect(CONTACTS.phonePrimary).toBeDefined();
    expect(CONTACTS.phonePrimaryHref).toBe("tel:+79177936180");
    expect(CONTACTS.vkUrl).toBe("https://vk.ru/ivaniutaandrei");
    expect(CONTACTS.orgsUrl).toBe("https://cryst-horizon.orgs.biz/");
  });

  it("DAY_ROUTES contains all 3 day routes", () => {
    expect(DAY_ROUTES).toHaveLength(3);
    const slugs = DAY_ROUTES.map((r) => r.slug);
    expect(slugs).toContain("/marshrut-yalangas");
    expect(slugs).toContain("/marshrut-aigir");
    expect(slugs).toContain("/marshrut-yandyk");
  });

  it("HEADER_QUOTE is non-empty", () => {
    expect(HEADER_QUOTE.length).toBeGreaterThan(0);
  });
});

describe("responsive images", () => {
  it("every day route exposes an imageName for srcset", () => {
    for (const route of DAY_ROUTES) {
      expect(typeof route.imageName).toBe("string");
      expect(route.imageName.length).toBeGreaterThan(0);
    }
  });

  it("every gallery item exposes an imageName for srcset", () => {
    for (const item of GALLERY_ITEMS) {
      expect(typeof item.imageName).toBe("string");
      expect(item.imageName.length).toBeGreaterThan(0);
    }
  });

  it("webpSrcSet offers 400/800/1200 widths plus the original", () => {
    const srcSet = webpSrcSet("hero-ridge-light");
    expect(srcSet).toContain("hero-ridge-light-400w.webp 400w");
    expect(srcSet).toContain("hero-ridge-light-800w.webp 800w");
    expect(srcSet).toContain("hero-ridge-light-1200w.webp 1200w");
    expect(srcSet).toContain("hero-ridge-light.webp 1672w");
  });

  it("webpSrcSet does not advertise widths wider than the source", () => {
    // guide-andrey.jpg is 960px wide, so a 1200w candidate would be a lie.
    const srcSet = webpSrcSet("guide-andrey");
    expect(srcSet).not.toContain("1200w");
    expect(srcSet).toContain("guide-andrey.webp 960w");
  });

  it("jpgFallback points at the JPEG original", () => {
    expect(jpgFallback("rafting")).toContain("assets/img/rafting.jpg");
  });
});

describe("brand assets", () => {
  it("logo assets are built from BASE_URL so they survive the GitHub Pages subpath", () => {
    // Hardcoding "/assets/..." breaks on Pages, where the app lives under
    // /khrustalny-gorizont-test/. Both logo URLs must go through BASE_URL.
    expect(LOGO.header).toBe(`${import.meta.env.BASE_URL}assets/logo-header.webp`);
    expect(LOGO.full).toBe(`${import.meta.env.BASE_URL}assets/logo-approved.webp`);
  });

  it("logo srcsets offer a 2x candidate", () => {
    expect(LOGO.headerSrcSet).toContain("logo-header-640.webp 640w");
    expect(LOGO.fullSrcSet).toContain("logo-approved-640.webp 640w");
  });

  it("ASSETS.logo points at the full lockup", () => {
    expect(ASSETS.logo).toBe(LOGO.full);
  });

  it("social card and canonical site URL are absolute", () => {
    expect(SITE_URL).toMatch(/^https:\/\//);
    expect(OG_IMAGE).toBe(`${SITE_URL}/assets/og-image.jpg`);
  });
});

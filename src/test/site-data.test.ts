import { describe, it, expect } from "vitest";
import {
  ASSETS,
  CONTACTS,
  DAY_ROUTES,
  HEADER_QUOTE,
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

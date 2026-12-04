import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  ASSETS,
  AUTHOR_ROUTES,
  CONTACTS,
  DAY_ROUTES,
  DIRECTIONS,
  GALLERY_ITEMS,
  HEADER_QUOTE,
  jpgFallback,
  LOGO,
  OG_IMAGE,
  SITE_URL,
  TRAVEL_FORMATS,
  TRUST_FACTS,
  webpSrcSet,
} from "@/data/site-data";
import { ALL_ROUTE_DETAILS } from "@/data/route-details";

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
    for (const value of Object.values(ASSETS)) {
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

  it("keeps the real Aigir and quad-transfer photos, not a placeholder panorama", () => {
    // Фото Айгира и квадро-заброски — собственные кадры владельца из VK.
    const aigir = GALLERY_ITEMS.find((item) => item.imageName === "aigir-real");
    const quad = GALLERY_ITEMS.find((item) => item.imageName === "quad-passengers");

    expect(aigir?.altRu).toContain("Айгир");
    expect(quad?.altRu.toLowerCase()).toContain("квадроцикл");

    // Ширина srcset должна совпадать с реальным кадром 1280×960,
    // иначе браузер получит кандидата шире оригинала.
    expect(webpSrcSet("quad-passengers")).toContain("quad-passengers.webp 1280w");
    expect(webpSrcSet("aigir-real")).toContain("aigir-real.webp 1280w");
    expect(webpSrcSet("zuby-shurale")).toContain("zuby-shurale.webp 1280w");
  });
});

describe("brand assets", () => {
  it("logo assets are built from BASE_URL so they survive the GitHub Pages subpath", () => {
    // Hardcoding "/assets/..." breaks on Pages, where the app lives under
    // /hgorizont-test/. Both logo URLs must go through BASE_URL.
    expect(LOGO.header).toBe(`${import.meta.env.BASE_URL}assets/logo-header.webp`);
    expect(LOGO.full).toBe(`${import.meta.env.BASE_URL}assets/logo-approved.webp`);
  });

  it("logo srcsets offer 640 and 1280 candidates", () => {
    expect(LOGO.headerSrcSet).toContain("logo-header-640.webp 640w");
    expect(LOGO.headerSrcSet).toContain("logo-header-1280.webp 1280w");
    expect(LOGO.fullSrcSet).toContain("logo-approved-640.webp 640w");
    expect(LOGO.fullSrcSet).toContain("logo-approved-1280.webp 1280w");
  });

  it("declares the real intrinsic logo sizes instead of a 320px thumbnail", () => {
    // Раньше в разметке стояли width=320 height=143 при файле 1280 px —
    // браузер резервировал место не по фактическим пропорциям логотипа.
    expect(LOGO.fullWidth).toBe(1280);
    expect(LOGO.fullHeight).toBe(460);
    expect(LOGO.headerWidth).toBe(1280);
    expect(LOGO.headerHeight).toBe(403);
    // Лок-ап без подписи ниже полного: в шапке название крупнее.
    expect(LOGO.headerHeight).toBeLessThan(LOGO.fullHeight);
  });

  it("ASSETS.logo points at the full lockup", () => {
    expect(ASSETS.logo).toBe(LOGO.full);
  });

  it("social card and canonical site URL are absolute", () => {
    expect(SITE_URL).toMatch(/^https:\/\//);
    expect(OG_IMAGE).toBe(`${SITE_URL}/assets/og-image.jpg`);
  });

  it("canonical URLs are built from SITE_URL, not hardcoded", () => {
    // Домен задаётся одной константой: при переезде на боевой хост
    // не должно остаться страниц с зашитым адресом.
    const routesDir = join(process.cwd(), "src");
    const host = new URL(SITE_URL).origin;
    const offenders: string[] = [];

    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) {
          // сами тесты содержат домен как строку-иглу — их не проверяем
          if (path.endsWith(join("src", "test"))) continue;
          walk(path);
          continue;
        }
        if (!/\.tsx?$/.test(name)) continue;
        if (path.endsWith(join("data", "site-data.ts"))) continue;

        const text = readFileSync(path, "utf8");
        if (text.includes(host)) offenders.push(path.replace(process.cwd(), ""));
      }
    };

    walk(routesDir);
    expect(offenders).toEqual([]);
  });
});

describe("company brief coverage", () => {
  it("describes the trust facts from the brief", () => {
    const text = TRUST_FACTS.map((fact) => `${fact.title} ${fact.detail}`).join(" ");
    expect(text).toContain("Лицензия");
    expect(text).toContain("ИП");
    expect(text).toContain("30 лет");
    expect(text).toContain("15 человек");
  });

  it("lists the full product portfolio, not only the three day routes", () => {
    const titles = DIRECTIONS.map((direction) => direction.title).join(" | ");
    expect(titles).toContain("Киргизия");
    expect(titles).toContain("Таганай");
    expect(titles).toContain("Солнечная Долина");
    expect(titles).toContain("Командные и семейные программы");
    expect(titles).toContain("Походы для детей");
    expect(DIRECTIONS.length).toBeGreaterThanOrEqual(8);
  });

  it("every direction states who it is for, format and status", () => {
    for (const direction of DIRECTIONS) {
      expect(direction.forWhom.length).toBeGreaterThan(0);
      expect(direction.format.length).toBeGreaterThan(0);
      expect(direction.status.length).toBeGreaterThan(0);
      expect(direction.slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("author route details cover all twelve routes and never invent prices", () => {
    expect(ALL_ROUTE_DETAILS).toHaveLength(12);

    const routeSlugs = new Set(AUTHOR_ROUTES.map((route) => route.slug));
    for (const detail of ALL_ROUTE_DETAILS) {
      expect(routeSlugs.has(detail.slug)).toBe(true);
      expect(detail.program.length).toBeGreaterThanOrEqual(3);
      expect(detail.faq.length).toBeGreaterThanOrEqual(3);
      const text = JSON.stringify(detail);
      expect(text).not.toMatch(/\d+\s?₽|руб\.|скидк/i);
    }
  });
});

describe("travel formats", () => {
  it("lists exactly the four formats that are actually sold", () => {
    expect(TRAVEL_FORMATS.map((format) => format.id)).toEqual([
      "day",
      "rafting",
      "multiday",
      "winter",
    ]);
  });

  it("every format is complete and points at a real page", () => {
    const routes = new Set(["/marshruty", "/programmy", "/zima"]);

    for (const format of TRAVEL_FORMATS) {
      expect(format.number).toMatch(/^\d{2}$/);
      expect(format.title.length).toBeGreaterThan(0);
      expect(format.duration.length).toBeGreaterThan(0);
      expect(format.season.length).toBeGreaterThan(0);
      expect(format.summary.length).toBeGreaterThan(40);
      expect(format.fits.length).toBeGreaterThanOrEqual(3);
      expect(format.linkLabel.length).toBeGreaterThan(0);
      expect(routes.has(format.to)).toBe(true);
    }
  });

  it("keeps the winter format honest about equipment", () => {
    const winter = TRAVEL_FORMATS.find((format) => format.id === "winter");
    const text = JSON.stringify(winter);
    // Снегоступы мы не обещаем «выдаём»: только обсуждаем заранее,
    // наличие аренды уточняется (см. /zima).
    expect(text).toContain("обсуждаем до выезда");
    expect(text).not.toMatch(/выдаём|выдаем|бесплатн/i);
  });

  it("never promises prices or dates in the format cards", () => {
    for (const format of TRAVEL_FORMATS) {
      expect(JSON.stringify(format)).not.toMatch(/\d+\s?₽|руб\.|скидк|\d{1,2}\.\d{2}\.\d{4}/i);
    }
  });
});

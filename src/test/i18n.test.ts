import { describe, it, expect } from "vitest";
import i18n from "@/i18n";

describe("i18n resources", () => {
  it("registers both RU and EN bundles", () => {
    expect(i18n.hasResourceBundle("ru", "translation")).toBe(true);
    expect(i18n.hasResourceBundle("en", "translation")).toBe(true);
  });

  it("resolves navigation keys instead of echoing them", () => {
    expect(i18n.t("header.nav.routes")).not.toBe("header.nav.routes");
    expect(i18n.t("header.nav.faq")).not.toBe("header.nav.faq");
    expect(i18n.t("footer.ctaRu")).not.toBe("footer.ctaRu");
  });

  it("gives Russian and English labels for the header menu", () => {
    expect(i18n.t("header.nav.routes", { lng: "ru" })).toBe("Маршруты");
    expect(i18n.t("header.nav.routes", { lng: "en" })).toBe("Routes");
    expect(i18n.t("header.nav.gallery", { lng: "ru" })).toBe("Галерея");
    expect(i18n.t("header.nav.gallery", { lng: "en" })).not.toBe("header.nav.gallery");
  });

  it("contains no double-encoded UTF-8 in Russian labels", () => {
    // Mojibake looks like "РњР°СЂС€СЂСѓС‚С‹" — a cyrillic letter followed by a
    // cp1251 punctuation glyph.
    for (const key of ["header.nav.routes", "footer.contacts", "common.copyright"]) {
      expect(i18n.t(key, { lng: "ru" })).not.toMatch(
        /[РС][ЃЂѓ„…†‡‰Љ‹ЊЋЌЎЏђ‘’“”•–—™љњћќўџ]/,
      );
    }
  });

  it("switches the active language on request", async () => {
    await i18n.changeLanguage("en");
    expect(i18n.language).toBe("en");
    expect(i18n.t("header.nav.routes")).toBe("Routes");
    await i18n.changeLanguage("ru");
    expect(i18n.t("header.nav.routes")).toBe("Маршруты");
  });
});

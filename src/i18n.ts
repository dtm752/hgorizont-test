import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ru from "@/locales/ru.json";
import en from "@/locales/en.json";

export const SUPPORTED_LANGUAGES = ["ru", "en"] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

const resources = {
  ru: { translation: ru },
  en: { translation: en },
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: "ru",
    fallbackLng: "ru",
    supportedLngs: [...SUPPORTED_LANGUAGES],
    // Resources are bundled, so there is nothing to fetch: synchronously, before
    // the first React render, so the UI never flashes raw keys like "header.nav.routes".
    initImmediate: false,
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });
}

/**
 * Приводит язык i18next к языку страницы.
 *
 * Вызывается из SiteHeader/SiteFooter: у нас два роута (/ и /en), а не
 * переключатель состояния, поэтому язык должен следовать за маршрутом.
 */
export function syncLanguage(lang: string): void {
  const next: SupportedLanguage = lang === "en" ? "en" : "ru";
  if (i18n.language !== next) {
    void i18n.changeLanguage(next);
  }
}

export default i18n;

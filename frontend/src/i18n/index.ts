import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import az from "./locales/az.json";
import en from "./locales/en.json";
import ru from "./locales/ru.json";

import { communityTranslations } from "./communityTranslations";

const savedLanguage = localStorage.getItem("clarimens_language");

const initialLanguage =
  savedLanguage && ["az", "en", "ru"].includes(savedLanguage)
    ? savedLanguage
    : "az";

i18n.use(initReactI18next).init({
  resources: {
    az: {
      translation: {
        ...az,
        community: communityTranslations.az,
      },
    },
    en: {
      translation: {
        ...en,
        community: communityTranslations.en,
      },
    },
    ru: {
      translation: {
        ...ru,
        community: communityTranslations.ru,
      },
    },
  },

  lng: initialLanguage,
  fallbackLng: "az",
  supportedLngs: ["az", "en", "ru"],

  interpolation: {
    escapeValue: false,
  },
});

document.documentElement.lang = initialLanguage;

i18n.on("languageChanged", (language) => {
  localStorage.setItem("clarimens_language", language);
  document.documentElement.lang = language;
});

export default i18n;
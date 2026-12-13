import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslations from './locales/en.json';
import esTranslations from './locales/es.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: enTranslations,
      },
      es: {
        translation: esTranslations,
      },
    },
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

// Keep <html lang> in sync with the active language (accessibility and SEO)
const syncHtmlLang = (lng: string) => {
  document.documentElement.lang = lng.startsWith('es') ? 'es' : 'en';
};
syncHtmlLang(i18n.resolvedLanguage ?? i18n.language ?? 'es');
i18n.on('languageChanged', syncHtmlLang);

export default i18n;

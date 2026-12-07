import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import fr from './fr.json';

// eslint-disable-next-line import/no-named-as-default-member -- `i18n` is the standard default export of i18next; the rule misfires on its named `use`.
i18n.use(initReactI18next).init({
  // Note: `compatibilityJSON: 'v4'` from the original draft is not needed —
  // i18next 27 uses JSON v4 format by default, and the option no longer exists.
  // `initImmediate` from the follow-up draft is also gone in i18next 27 —
  // with resources passed inline here, init is synchronous by default.
  resources: {
    en: { translation: en },
    fr: { translation: fr },
  },
  lng: 'en', // default language
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

import React, { createContext, useContext, useMemo, useState } from 'react';
import { translations } from '../i18n/translations.js';

const LanguageContext = createContext(null);
const storageKey = 'commerce-language';

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(localStorage.getItem(storageKey) || 'en');

  const value = useMemo(() => ({
    language,
    t: translations[language],
    setLanguage: (lang) => {
      localStorage.setItem(storageKey, lang);
      setLanguage(lang);
    }
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);

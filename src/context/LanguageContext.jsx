import React, { createContext, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS } from '../utils/translations';

const LanguageContext = createContext(null);
const LANG_KEY = 'cybershield_lang';

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'mr' ? 'mr' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore storage quota errors
    }
  }, [lang]);

  const setLang = (next) => setLangState(next === 'mr' ? 'mr' : 'en');
  const toggleLanguage = () => setLangState((prev) => (prev === 'en' ? 'mr' : 'en'));

  /** Helper to resolve bilingual objects `{ en, mr }` */
  const pick = (obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.en || '';
  };

  /** Dot-path translator for UI labels */
  const t = (path) => {
    const parts = path.split('.');
    let node = TRANSLATIONS[lang];
    for (const part of parts) {
      node = node?.[part];
    }
    if (node !== undefined) return node;
    // Fallback to English
    let fallback = TRANSLATIONS.en;
    for (const part of parts) {
      fallback = fallback?.[part];
    }
    return fallback ?? path;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t, pick }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

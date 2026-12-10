'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'abc-lang'; // same key as the original site, so saved choices carry over

const LangContext = createContext(null);

/**
 * languages:    [{code: 'en', native_name: 'English', is_default: true}, …]  (from the API)
 * translations: {en: {'form.send': '…'}, nl: {…}}                          (interface texts from the API)
 */
export function LanguageProvider({ translations, languages = [], children }) {
  const codes = useMemo(() => (languages.length ? languages.map((l) => l.code) : ['en']), [languages]);
  const defaultLang = languages.find((l) => l.is_default)?.code || codes[0];
  // Server render is in the default language (as the original HTML); the saved language is applied after load.
  const [lang, setLangState] = useState(defaultLang);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && codes.includes(saved)) setLangState(saved);
    } catch {
      /* storage unavailable – stay on English */
    }
  }, [codes]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      languages: codes,
      t: (key) => translations?.[lang]?.[key] || translations?.[defaultLang]?.[key] || key,
      l: (v) => (v ? v[lang] || v[defaultLang] || '' : ''),
    }),
    [lang, setLang, codes, defaultLang, translations],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>');
  return ctx;
}

/** Translated UI text – drop-in for an element's data-i18n text. */
export function T({ k }) {
  return <>{useLang().t(k)}</>;
}

/** Text of a localized content field ({ en, nl }). */
export function L({ v }) {
  return <>{useLang().l(v)}</>;
}

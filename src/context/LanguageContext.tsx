// src/context/LanguageContext.tsx
'use client';

import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Lang } from '../data/rulesContent';
import { fmt, UI_TEXT, UITranslation } from '../data/uiText';
import { GAME_CONFIG } from '../config/gameConfig';

const LANG_STORAGE_KEY = 'quadrabang_lang';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: UITranslation;
  translateError: (codeOrMessage: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('fr');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'fr' || saved === 'en') {
        setLangState(saved);
      }
    } catch {
      // Ignore en navigation privée
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore
    }
  };

  const t = UI_TEXT[lang];

  const translateError = (codeOrMessage: string) => {
    if (!codeOrMessage) return '';
    const template = t.errors[codeOrMessage];
    if (!template) return codeOrMessage;
    return fmt(template, { min: GAME_CONFIG.RULES.minPlayersToStart });
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, translateError }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside <LanguageProvider>');
  }
  return ctx;
}
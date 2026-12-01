// src/components/LanguageSwitch.tsx
'use client';

import { useLanguage } from '../context/LanguageContext';

interface LanguageSwitchProps {
  variant?: 'floating' | 'inline';
}

export default function LanguageSwitch({ variant = 'floating' }: LanguageSwitchProps) {
  const { lang, setLang } = useLanguage();

  const wrapperClass =
    variant === 'floating'
      ? 'fixed bottom-4 right-4 z-50 inline-flex rounded-full bg-slate-900/95 backdrop-blur-md border border-slate-700 p-1 shadow-xl shadow-black/50 text-xs font-bold'
      : 'inline-flex rounded-lg bg-slate-900 border border-slate-700 p-0.5 text-xs font-bold';

  const btnBase =
    variant === 'floating'
      ? 'px-3 py-1.5 rounded-full transition'
      : 'px-2.5 py-1 rounded-md transition';

  return (
    <div className={wrapperClass} role="group" aria-label="Language switcher">
      <button
        type="button"
        onClick={() => setLang('fr')}
        className={`${btnBase} ${
          lang === 'fr' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
        }`}
      >
        🇫🇷 FR
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`${btnBase} ${
          lang === 'en' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
        }`}
      >
        🇬🇧 EN
      </button>
    </div>
  );
}
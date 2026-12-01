// src/components/rules/RulesHeader.tsx
'use client';

import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { Lang, RULES_CONTENT } from '../../data/rulesContent';

interface RulesHeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export default function RulesHeader({ lang, onChangeLang }: RulesHeaderProps) {
  const t = RULES_CONTENT[lang].nav;

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col gap-2.5">
        {/* Ligne supérieure : Retour + Titre + Bascule FR / EN */}
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t.backHome}
          </Link>

          <div className="hidden sm:flex items-center gap-2 text-xs font-bold tracking-wide text-indigo-300">
            <BookOpen className="w-4 h-4" />
            <span>QUADRABANG • RULES</span>
          </div>

          {/* Bouton segmenté FR / EN */}
          <div className="inline-flex rounded-lg bg-slate-900 border border-slate-700 p-0.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => onChangeLang('fr')}
              className={`px-2.5 py-1 rounded-md transition ${
                lang === 'fr'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🇫🇷 FR
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2.5 py-1 rounded-md transition ${
                lang === 'en'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🇬🇧 EN
            </button>
          </div>
        </div>

        {/* Sommaire d'ancres cliquables (scrollable horizontalement sur mobile) */}
        <nav className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {t.anchors.map((anchor) => (
            <a
              key={anchor.id}
              href={`#${anchor.id}`}
              className="shrink-0 px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-medium text-slate-300 hover:text-indigo-300 transition"
            >
              {anchor.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
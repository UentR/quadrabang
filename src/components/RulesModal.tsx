// src/components/RulesModal.tsx
'use client';

import { useLanguage } from '../context/LanguageContext';
import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, ExternalLink, X } from 'lucide-react';
import { Lang, RULES_CONTENT } from '../data/rulesContent';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RulesModal({ isOpen, onClose }: RulesModalProps) {
  const { lang, setLang } = useLanguage();
  if (!isOpen) return null;
  const t = RULES_CONTENT[lang].modal;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
        {/* En-tête + bascule rapide FR/EN */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between gap-2">
          <h2 className="font-bold text-sm text-indigo-300 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" />
            <span>{t.title}</span>
          </h2>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-md bg-slate-950 border border-slate-700 p-0.5 text-[10px] font-bold">
              <button
                type="button"
                onClick={() => setLang('fr')}
                className={`px-2 py-0.5 rounded ${lang === 'fr' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 rounded ${lang === 'en' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.close}
              className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Antisèche condensée en 4 blocs */}
        <div className="p-4 overflow-y-auto space-y-3 text-xs text-slate-300 leading-relaxed">
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="font-bold text-white">{t.cardsTitle}</div>
            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
              <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-700 text-emerald-300">WORK +1</span>
              <span className="px-2 py-0.5 rounded bg-amber-950 border border-amber-700 text-amber-300">CHILL 0</span>
              <span className="px-2 py-0.5 rounded bg-red-950 border border-red-700 text-red-300">SABOTAGE -1</span>
            </div>
            <p className="text-[11px] font-semibold text-red-300">{t.obligation}</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="font-bold text-emerald-300">{t.morningTitle}</div>
            <p className="text-[11px]">{t.morningText}</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="font-bold text-amber-300">{t.strikesTitle}</div>
            <p className="text-[11px]">{t.strikesText}</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="font-bold text-indigo-300">{t.phasesTitle}</div>
            <ul className="space-y-1 text-[11px]">
              {t.phasesItems.map((line, i) => (
                <li key={i}>• {line}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Lien vers la page complète dans un nouvel onglet */}
        <div className="p-3.5 border-t border-slate-800 bg-slate-950/60">
          <Link
            href="/rules"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition"
          >
            <span>{t.fullGuideButton}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
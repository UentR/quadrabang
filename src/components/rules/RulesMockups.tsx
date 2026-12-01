// src/components/rules/RulesMockups.tsx
'use client';

import { AlertTriangle, CheckCircle2, ScrollText, ShieldAlert, Star } from 'lucide-react';
import { DECK_PREVIEW, Lang, RULES_CONTENT } from '../../data/rulesContent';

interface MockupProps {
  lang: Lang;
}

/** 1. Maquette des 2 Pioches séparées (barres de probabilité) */
export function DecksComparisonMockup({ lang }: MockupProps) {
  const t = RULES_CONTENT[lang].cards;

  const renderBar = (ratios: { work: number; chill: number; sabotage: number }) => (
    <div className="space-y-1.5">
      <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-950 border border-slate-800">
        {ratios.work > 0 && (
          <div style={{ width: `${ratios.work}%` }} className="bg-emerald-500 h-full" />
        )}
        {ratios.chill > 0 && (
          <div style={{ width: `${ratios.chill}%` }} className="bg-amber-400 h-full" />
        )}
        {ratios.sabotage > 0 && (
          <div style={{ width: `${ratios.sabotage}%` }} className="bg-red-500 h-full" />
        )}
      </div>
      <div className="flex flex-wrap gap-3 text-[11px] font-mono">
        <span className="text-emerald-400">WORK {ratios.work}%</span>
        <span className="text-amber-300">CHILL {ratios.chill}%</span>
        <span className="text-red-400">SABOTAGE {ratios.sabotage}%</span>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div className="p-4 rounded-xl bg-slate-900 border border-sky-800/70 space-y-2.5">
        <div className="text-xs font-bold text-sky-300">{t.applicantDeckTitle}</div>
        {renderBar(DECK_PREVIEW.applicant)}
        <p className="text-xs text-slate-400 leading-relaxed">{t.applicantDeckDesc}</p>
      </div>

      <div className="p-4 rounded-xl bg-slate-900 border border-amber-800/70 space-y-2.5">
        <div className="text-xs font-bold text-amber-300">{t.infiltratorDeckTitle}</div>
        {renderBar(DECK_PREVIEW.infiltrator)}
        <p className="text-xs text-slate-400 leading-relaxed">{t.infiltratorDeckDesc}</p>
      </div>
    </div>
  );
}

/** 2. Mini-maquette Écran 2A (Dispatch + Badge ⭐) */
export function DispatchMockup({ lang }: MockupProps) {
  return (
    <div className="p-3.5 rounded-xl bg-slate-950 border border-indigo-900/80 space-y-2.5 text-xs shadow-inner">
      <div className="flex items-center justify-between gap-2">
        <span className="px-2 py-0.5 rounded bg-indigo-900/80 text-indigo-200 text-[10px] font-bold uppercase">
          {lang === 'fr' ? 'Aperçu Écran 2A' : '2A Screen Preview'}
        </span>
        <span className="font-mono text-[10px] text-slate-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
          Quota: 2 Work
        </span>
      </div>
      <div className="font-bold text-sm text-white">Set Up the 2 Bars</div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-amber-500/40">
          <span className="font-semibold text-white flex items-center gap-1.5">
            Alice
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px]">
              <Star className="w-2.5 h-2.5 fill-amber-300" /> Teacher&apos;s Pet (2 cards)
            </span>
          </span>
          <span className="text-emerald-400 text-[10px] font-semibold">✓ Team</span>
        </div>
        <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
          <span className="text-slate-200">Lucas</span>
          <span className="text-emerald-400 text-[10px] font-semibold">✓ Team</span>
        </div>
      </div>
    </div>
  );
}

/** 3. Mini-maquette Écran Joueur (Choix de carte secret) */
export function GrindMockup({ lang }: MockupProps) {
  return (
    <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase text-sky-300">
          {lang === 'fr' ? 'Aperçu Main Joueur' : 'Player Hand Preview'}
        </span>
        <span className="text-[10px] text-slate-400">
          {lang === 'fr' ? 'Sélection : 1 / 1' : 'Selected: 1 / 1'}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="py-4 rounded-xl border-2 border-emerald-400 bg-emerald-950/60 text-center">
          <div className="font-bold text-emerald-300">WORK</div>
          <div className="text-[10px] text-emerald-200/80 font-mono">+1 • ✓</div>
        </div>
        <div className="py-4 rounded-xl border border-slate-700 bg-slate-900 text-center opacity-70">
          <div className="font-bold text-amber-300">CHILL</div>
          <div className="text-[10px] text-slate-400 font-mono">0</div>
        </div>
      </div>
    </div>
  );
}

/** 4. Mini-maquette Choix Morning Cut du 2A */
export function MorningCutMockup({ lang }: MockupProps) {
  return (
    <div className="p-3.5 rounded-xl bg-slate-950 border border-emerald-900/70 space-y-2 text-xs">
      <div className="text-[10px] font-bold uppercase text-amber-300">
        {lang === 'fr' ? 'Choix secret du 2A' : '2A Secret Morning Cut'}
      </div>
      <div className="p-2.5 rounded-lg bg-slate-900 border border-indigo-800/70 text-indigo-300 font-semibold">
        Focus Quadra — {lang === 'fr' ? 'Ne rien détourner' : 'Leave pile untouched'}
      </div>
      <div className="p-2.5 rounded-lg bg-emerald-600/90 border-2 border-white text-white font-bold flex items-center justify-between">
        <span>✓ Steal for Morning</span>
        <span className="text-[10px] font-mono bg-emerald-950/60 px-1.5 py-0.5 rounded">
          1 WORK → 1 CHILL
        </span>
      </div>
    </div>
  );
}

/** 5. Encadré Illustré : Exemple complet d'Audit de Soubeyran */
export function AuditExampleMockup({ lang }: MockupProps) {
  const t = RULES_CONTENT[lang].turn;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-indigo-950/40 border-2 border-indigo-500/60 space-y-4">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300">
        <ShieldAlert className="w-4 h-4" />
        <span>{t.auditExampleTitle}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center text-xs">
        {/* Cartes réellement jouées */}
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-[11px] font-bold text-slate-400">
            {lang === 'fr' ? '1. Cartes posées (Quota : 2)' : '1. Cards played (Quota: 2)'}
          </div>
          <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
            <span className="px-2 py-1 rounded bg-emerald-950 border border-emerald-700 text-emerald-300">WORK</span>
            <span className="px-2 py-1 rounded bg-emerald-950 border border-emerald-700 text-emerald-300">WORK</span>
            <span className="px-2 py-1 rounded bg-red-950 border border-red-700 text-red-300">SABOTAGE</span>
          </div>
        </div>

        {/* Action secrète du 2A */}
        <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-700/80 space-y-1.5">
          <div className="text-[11px] font-bold text-emerald-300">
            {lang === 'fr' ? '2. Le 2A active Steal for Morning' : '2. 2A picks Steal for Morning'}
          </div>
          <p className="text-[11px] text-slate-200">
            {lang === 'fr'
              ? '+1 Réserve Morning (secret), 1 WORK devient 1 CHILL annoncé (+1 Slackers).'
              : '+1 Morning Stash (hidden), 1 WORK becomes 1 announced CHILL (+1 Slackers).'}
          </p>
        </div>

        {/* Annonce publique */}
        <div className="p-3 rounded-xl bg-indigo-950 border border-indigo-400 space-y-1.5">
          <div className="text-[10px] font-bold uppercase text-indigo-300">
            {lang === 'fr' ? '3. Annonce officielle à tous' : '3. Public Audit Announcement'}
          </div>
          <div className="font-bold text-white text-xs leading-snug">
            &quot;1 WORK, 1 CHILL, 1 SABOTAGE — Net: 0 ({lang === 'fr' ? 'ÉCHEC' : 'FAILED'})&quot;
          </div>
        </div>
      </div>

      <p className="text-xs text-indigo-200/90 leading-relaxed flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
        <span>{t.auditExampleCaption}</span>
      </p>
    </div>
  );
}

/** 6. Mini-maquette du Journal d'Audit (Historique des tours) */
export function AuditLogMockup({ lang }: MockupProps) {
  return (
    <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
      <div className="flex items-center justify-between">
        <span className="font-bold text-indigo-300 flex items-center gap-1.5 text-[11px]">
          <ScrollText className="w-3.5 h-3.5" />
          {lang === 'fr' ? 'Journal d’Audit — Tour 2' : 'Audit Log — Turn 2'}
        </span>
        <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 text-[10px] font-bold">
          SUCCESS (+2 pts)
        </span>
      </div>
      <div className="text-slate-300 text-[11px]">
        <strong className="text-white">Krookh Factory</strong> (2A: Emma) —{' '}
        <span className="text-slate-400">Alice ⭐, Hugo, Chloe</span>
      </div>
      <div className="flex flex-wrap gap-2 text-[10px] font-mono text-slate-300">
        <span className="text-emerald-400">3 WORK</span>
        <span className="text-amber-300">1 CHILL</span>
        <span className="text-red-400">0 SABOTAGE</span>
        <span className="text-red-300 ml-auto">⚡ Strike → Hugo (1/2)</span>
      </div>
    </div>
  );
}

/** 7. Maquette des 4 Jauges de Soubeyran */
export function FourGaugesMockup({ lang }: MockupProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 text-xs">
      <div className="p-3 rounded-xl bg-slate-900 border border-slate-700">
        <div className="text-[10px] font-bold uppercase text-slate-400">
          {lang === 'fr' ? 'PUBLIC — Quadra' : 'PUBLIC — Quadra'}
        </div>
        <div className="text-lg font-extrabold text-white mt-0.5">14 / 20 pts</div>
        <div className="h-1.5 w-full bg-slate-800 rounded-full mt-2 overflow-hidden">
          <div className="h-full w-[70%] bg-indigo-500 rounded-full" />
        </div>
      </div>

      <div className="p-3 rounded-xl bg-slate-900 border border-slate-700">
        <div className="text-[10px] font-bold uppercase text-slate-400">
          {lang === 'fr' ? 'PUBLIC — Moquette' : 'PUBLIC — Carpet'}
        </div>
        <div className="text-lg font-extrabold text-white mt-0.5">4 / 5 Work</div>
        <div className="h-1.5 w-full bg-slate-800 rounded-full mt-2 overflow-hidden">
          <div className="h-full w-[80%] bg-emerald-500 rounded-full" />
        </div>
      </div>

      <div className="p-3 rounded-xl bg-slate-900 border border-amber-800/70">
        <div className="text-[10px] font-bold uppercase text-amber-400">
          {lang === 'fr' ? 'SECRET — Chill' : 'HIDDEN — Chill'}
        </div>
        <div className="text-lg font-extrabold text-amber-300 mt-0.5">? / 5</div>
        <div className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-amber-400" />
          {lang === 'fr' ? 'Révélé à 14h' : 'Revealed at 14h'}
        </div>
      </div>

      <div className="p-3 rounded-xl bg-slate-900 border border-emerald-800/70">
        <div className="text-[10px] font-bold uppercase text-emerald-400">
          {lang === 'fr' ? 'SECRET — Morning' : 'HIDDEN — Morning'}
        </div>
        <div className="text-lg font-extrabold text-emerald-300 mt-0.5">? / 4</div>
        <div className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          {lang === 'fr' ? 'Révélé à 14h' : 'Revealed at 14h'}
        </div>
      </div>
    </div>
  );
}
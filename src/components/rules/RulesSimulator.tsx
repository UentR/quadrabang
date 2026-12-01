// src/components/rules/RulesSimulator.tsx
'use client';

import { useState } from 'react';
import { FileDown, Sliders, Users } from 'lucide-react';
import { GAME_CONFIG } from '../../config/gameConfig';
import { getPreviewRoleCounts, Lang, RULES_CONTENT } from '../../data/rulesContent';

interface RulesSimulatorProps {
  lang: Lang;
}

const PLAYER_OPTIONS = Array.from({ length: 15 }, (_, idx) => idx + 6); // 6 à 20 joueurs

export default function RulesSimulator({ lang }: RulesSimulatorProps) {
  const [playerCount, setPlayerCount] = useState<number>(10);
  const t = RULES_CONTENT[lang].simulator;

  const roles = getPreviewRoleCounts(playerCount);
  const g = GAME_CONFIG.GAUGES;

  const quadraStart = g.fixedQuadraStart ?? Math.ceil(playerCount * g.quadraStartPerPlayer);
  const quadraTarget = g.fixedQuadraTarget ?? Math.ceil(playerCount * g.quadraTargetPerPlayer);
  const carpetTarget = g.fixedCarpetTarget ?? Math.ceil(playerCount / g.carpetPlayersPerWorkRequired);
  const chillTarget = g.fixedChillTarget ?? Math.round(roles.slackers * g.chillTargetPerSlacker);
  const morningTarget = g.fixedMorningTarget ?? Math.ceil(playerCount / g.morningPlayersPerCardRequired);

  return (
    <div className="space-y-5">
      {/* Sélecteur de nombre de joueurs */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Sliders className="w-4 h-4 text-indigo-400" />
            <span>{t.playersLabel}</span>
          </div>
          <span className="px-3 py-1 rounded-full bg-indigo-600 text-white font-mono text-sm font-bold">
            {playerCount} {lang === 'fr' ? 'joueurs' : 'players'}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PLAYER_OPTIONS.map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => setPlayerCount(count)}
              className={`w-10 h-9 rounded-lg font-mono text-xs font-bold transition ${
                playerCount === count
                  ? 'bg-indigo-600 text-white border-2 border-indigo-300 shadow'
                  : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-600'
              }`}
            >
              {count}
            </button>
          ))}
        </div>

        {/* Résultats : Rôles à gauche, Jauges à droite */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* Répartition des rôles */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-indigo-400" />
              {t.rolesTitle}
            </h4>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-800/60">
                <div className="text-emerald-300 font-bold text-xl">{roles.board2A}</div>
                <div className="text-slate-300 text-[11px]">{t.roleLabels.board2A}</div>
              </div>
              <div className="p-3 rounded-lg bg-sky-950/40 border border-sky-800/60">
                <div className="text-sky-300 font-bold text-xl">{roles.trueApplicants}</div>
                <div className="text-slate-300 text-[11px]">{t.roleLabels.trueApplicants}</div>
              </div>
              <div className="p-3 rounded-lg bg-amber-950/40 border border-amber-800/60">
                <div className="text-amber-300 font-bold text-xl">{roles.slackers}</div>
                <div className="text-slate-300 text-[11px]">{t.roleLabels.slackers}</div>
              </div>
              <div className="p-3 rounded-lg bg-red-950/40 border border-red-800/60">
                <div className="text-red-300 font-bold text-xl">{roles.spies}</div>
                <div className="text-slate-300 text-[11px]">{t.roleLabels.spies}</div>
              </div>
            </div>
          </div>

          {/* 4 Objectifs chiffrés */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t.gaugesTitle}
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                <div>
                  <div className="font-bold text-white">{t.gaugeLabels.quadra}</div>
                  <div className="text-[11px] text-slate-400">{t.gaugeLabels.quadraSub}</div>
                </div>
                <div className="font-mono font-bold text-indigo-300 text-sm">
                  {quadraStart} → {quadraTarget} pts
                </div>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                <div>
                  <div className="font-bold text-white">{t.gaugeLabels.carpet}</div>
                  <div className="text-[11px] text-slate-400">{t.gaugeLabels.carpetSub}</div>
                </div>
                <div className="font-mono font-bold text-emerald-300 text-sm">
                  {carpetTarget} Work
                </div>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-amber-900/50">
                <div>
                  <div className="font-bold text-amber-300">{t.gaugeLabels.chill}</div>
                  <div className="text-[11px] text-slate-400">{t.gaugeLabels.chillSub}</div>
                </div>
                <div className="font-mono font-bold text-amber-300 text-sm">
                  {chillTarget} Chill
                </div>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-emerald-900/50">
                <div>
                  <div className="font-bold text-emerald-300">{t.gaugeLabels.morning}</div>
                  <div className="text-[11px] text-slate-400">{t.gaugeLabels.morningSub}</div>
                </div>
                <div className="font-mono font-bold text-emerald-300 text-sm">
                  {morningTarget} Work
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bouton PDF optionnel en bas de page (déposez votre PDF dans public/rules-quadrabang.pdf) */}
      <div className="flex justify-center pt-2">
        <a
          href="/rules-quadrabang.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white transition"
        >
          <FileDown className="w-4 h-4 text-indigo-400" />
          <span>{t.pdfButton}</span>
        </a>
      </div>
    </div>
  );
}
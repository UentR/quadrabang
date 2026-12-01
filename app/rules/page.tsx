// app/rules/page.tsx
'use client';

import { useLanguage } from '../../src/context/LanguageContext';
import { useState } from 'react';
import { AlertTriangle, Sparkles, Star } from 'lucide-react';
import { Lang, RULES_CONTENT } from '../../src/data/rulesContent';
import RulesHeader from '../../src/components/rules/RulesHeader';
import RulesSimulator from '../../src/components/rules/RulesSimulator';
import {
  AuditExampleMockup,
  AuditLogMockup,
  DecksComparisonMockup,
  DispatchMockup,
  FourGaugesMockup,
  GrindMockup,
  MorningCutMockup,
} from '../../src/components/rules/RulesMockups';

export default function RulesPage() {
  const { lang, setLang } = useLanguage();
  const t = RULES_CONTENT[lang];

  // Associe chaque étape du tour à sa maquette visuelle dédiée
  const stepMockups = [
    <DispatchMockup key="dispatch" lang={lang} />,
    <GrindMockup key="grind" lang={lang} />,
    <MorningCutMockup key="morning" lang={lang} />,
    null, // L'étape 4 est illustrée juste dessous par l'encadré complet AuditExampleMockup
    <AuditLogMockup key="log" lang={lang} />,
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      <RulesHeader lang={lang} onChangeLang={setLang} />

      <main className="max-w-5xl mx-auto px-4 pt-8 space-y-16">
        {/* ==================== BLOC 1 : HERO & CONCEPT ==================== */}
        <section id="concept" className="scroll-mt-28 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-indigo-950/70 via-slate-900 to-slate-950 border border-indigo-800/60 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-900/70 border border-indigo-700/70 text-[11px] font-bold text-indigo-200">
              <Sparkles className="w-3.5 h-3.5" />
              {t.hero.badge}
            </span>

            <div className="space-y-1">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                {t.hero.title}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-indigo-300">
                {t.hero.subtitle}
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
              {t.hero.pitch}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {t.hero.highlights.map((h) => (
                <div
                  key={h.value}
                  className="p-3.5 rounded-2xl bg-slate-950/75 border border-slate-800"
                >
                  <div className="text-base font-extrabold text-white">{h.value}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{h.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== BLOC 2 : LES 4 FACTIONS ==================== */}
        <section id="factions" className="scroll-mt-28 space-y-5">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">{t.factions.title}</h2>
            <p className="text-sm text-slate-400">{t.factions.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {t.factions.items.map((faction) => (
              <div
                key={faction.id}
                className={`p-5 rounded-2xl border space-y-3 flex flex-col justify-between ${faction.colorClass}`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-white">{faction.name}</h3>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${faction.badgeClass}`}>
                      {faction.visibility}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-slate-100 leading-relaxed">
                    {faction.goal}
                  </p>

                  <ul className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
                    {faction.mechanics.map((m, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-slate-500 mt-0.5">•</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {faction.alert && (
                  <div className="p-3 rounded-xl bg-red-950/70 border border-red-600/80 text-xs font-bold text-red-200 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
                    <span>{faction.alert}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ==================== BLOC 3 : CARTES & 2 PAQUETS ==================== */}
        <section id="cards" className="scroll-mt-28 space-y-5">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">{t.cards.title}</h2>
            <p className="text-sm text-slate-400">{t.cards.subtitle}</p>
          </div>

          {/* Les 3 Cartes Action */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {t.cards.actionCards.map((card) => {
              const style =
                card.type === 'WORK'
                  ? 'border-emerald-700/80 bg-emerald-950/30 text-emerald-300'
                  : card.type === 'CHILL'
                  ? 'border-amber-700/80 bg-amber-950/30 text-amber-300'
                  : 'border-red-700/80 bg-red-950/30 text-red-300';

              return (
                <div key={card.type} className={`p-4 rounded-2xl border space-y-2 ${style}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-black text-base tracking-wide">{card.type}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-950/80 font-mono text-xs font-bold">
                      {card.score}
                    </span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Comparatif visuel des 2 pioches */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-slate-200">{t.cards.decksTitle}</h3>
            <DecksComparisonMockup lang={lang} />
          </div>

          {/* Encart Badge ⭐ Teacher's Pet */}
          <div className="p-4 rounded-2xl bg-amber-950/25 border border-amber-700/60 space-y-2">
            <div className="text-sm font-bold text-amber-300 flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-amber-300" />
              <span>{t.cards.badgeTitle}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                {t.cards.badgeNormal}
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-amber-600/50 text-amber-100 font-medium">
                {t.cards.badgeStar}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== BLOC 4 : BOUCLE D'UN TOUR ==================== */}
        <section id="turn" className="scroll-mt-28 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">{t.turn.title}</h2>
            <p className="text-sm text-slate-400">{t.turn.subtitle}</p>
          </div>

          <div className="space-y-4">
            {t.turn.steps.map((step, index) => (
              <div
                key={step.number}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
              >
                <div className={stepMockups[index] ? 'lg:col-span-7 space-y-2.5' : 'lg:col-span-12 space-y-2.5'}>
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-mono text-xs font-black flex items-center justify-center shrink-0">
                      {step.number}
                    </span>
                    <h3 className="text-base font-bold text-white">{step.title}</h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
                    {step.summary}
                  </p>

                  <ul className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
                    {step.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-indigo-400 mt-0.5">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {stepMockups[index] && (
                  <div className="lg:col-span-5">{stepMockups[index]}</div>
                )}
              </div>
            ))}
          </div>

          {/* Exemple concret d'Audit toujours visible (zéro accordéon) */}
          <AuditExampleMockup lang={lang} />
        </section>

        {/* ==================== BLOC 5 : LES 4 JAUGES & 3 PHASES ==================== */}
        <section id="phases" className="scroll-mt-28 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">{t.phases.title}</h2>
            <p className="text-sm text-slate-400">{t.phases.subtitle}</p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-slate-200">{t.phases.gaugesTitle}</h3>
            <FourGaugesMockup lang={lang} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.phases.items.map((item) => (
              <div
                key={item.phase}
                className={`p-5 rounded-2xl bg-slate-900 border ${item.accentClass} space-y-3`}
              >
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase text-indigo-300">
                    {item.phase}
                  </div>
                  <div className="text-[11px] text-slate-400">{item.timing}</div>
                  <h3 className="text-base font-bold text-white mt-1">{item.title}</h3>
                </div>

                <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                  {item.rules.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-slate-500">•</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Encadré Verdict Samedi 14h */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-emerald-950/40 border border-amber-700/60 space-y-1.5">
            <h3 className="text-base font-bold text-amber-300">{t.phases.verdictTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {t.phases.verdictText}
            </p>
          </div>
        </section>

        {/* ==================== BLOC 6 : SIMULATEUR DE SEUILS ==================== */}
        <section id="simulator" className="scroll-mt-28 space-y-5">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">{t.simulator.title}</h2>
            <p className="text-sm text-slate-400">{t.simulator.subtitle}</p>
          </div>

          <RulesSimulator lang={lang} />
        </section>
      </main>
    </div>
  );
}
// src/components/room/TurnHistoryPanel.tsx
'use client';

import { TurnLogEntry } from '../../types/game';
import { useLanguage } from '../../context/LanguageContext';
import { fmt } from '../../data/uiText';

interface TurnHistoryPanelProps {
  history: TurnLogEntry[];
}

export default function TurnHistoryPanel({ history }: TurnHistoryPanelProps) {
  const { t } = useLanguage();
  const h = t.history;
  const entries = [...(history || [])].sort((a, b) => b.turn - a.turn);

  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-white">
          {fmt(h.title, { count: entries.length })}
        </h3>
        <span className="text-[11px] text-slate-400">{h.publicAudit}</span>
      </div>

      {entries.length === 0 ? (
        <p className="text-xs text-slate-500 bg-slate-950 p-3 rounded-xl border border-slate-800/80">
          {h.empty}
        </p>
      ) : (
        <div className="flex flex-col gap-3 max-h-[540px] overflow-y-auto pr-1">
          {entries.map((entry) => (
            <div
              key={entry.turn}
              className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col gap-2.5 text-xs"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                <span className="font-bold text-indigo-300">
                  {fmt(h.turnPhase, { turn: entry.turn, phase: entry.phase })}
                </span>
                <span className="text-[11px] text-slate-400">
                  <strong className="text-white">
                    {fmt(h.quadraLabel, { pts: entry.quadraPointsAfter })}
                  </strong>
                </span>
              </div>

              {(entry.tasks || []).map((task) => (
                <div
                  key={task.taskId}
                  className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800/90 flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-white truncate">{task.title}</span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        task.quotaMet
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : 'bg-red-950 text-red-300 border border-red-800'
                      }`}
                    >
                      {fmt(h.netLabel, { score: task.netScore, quota: task.workQuota })}
                    </span>
                  </div>

                  <p className="text-[11px] text-emerald-300">
                    {fmt(h.leaderPrefix, { name: task.board2AName })}
                  </p>

                  <div className="flex flex-wrap gap-1 mt-0.5">
                    {(task.assignedPlayers || []).map((p) => (
                      <span
                        key={p.id}
                        className={`px-1.5 py-0.5 rounded text-[10px] ${
                          p.hasTryhardBadge
                            ? 'bg-amber-950 border border-amber-600 text-amber-200 font-bold'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {p.name}
                        {p.hasTryhardBadge ? ' ⭐' : ''}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-1 font-mono text-[10px]">
                    <span className="text-emerald-400">W:{task.announcedWork}</span>
                    <span className="text-amber-400">C:{task.announcedChill}</span>
                    <span className="text-red-400">S:{task.announcedSabotage}</span>
                  </div>
                </div>
              ))}

              {entry.carpet && (entry.carpet.assignedPlayers || []).length > 0 && (
                <div className="p-2 rounded-lg bg-indigo-950/20 border border-indigo-900/60 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-indigo-200">{t.common.carpetTitle}</span>
                    <span className="text-[10px] text-indigo-300">
                      {fmt(h.carpetProgress, {
                        progress: entry.carpet.netProgress,
                        total: entry.carpet.carpetTotalAfter,
                      })}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400">
                    {(entry.carpet.assignedPlayers || []).map((p) => p.name).join(', ')} •{' '}
                    <span className="font-mono">
                      W:{entry.carpet.announcedWork} C:{entry.carpet.announcedChill} S:
                      {entry.carpet.announcedSabotage}
                    </span>
                  </p>
                </div>
              )}

              {(entry.strikesIssued || []).length > 0 && (
                <div className="p-2 rounded-lg bg-red-950/30 border border-red-900/60 flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase text-red-300">
                    {h.strikesTitle}
                  </span>
                  {(entry.strikesIssued || []).map((s, idx) => (
                    <p key={idx} className="text-[11px] text-red-100">
                      • {fmt(h.sanctionedBy, { target: s.targetPlayerName, by: s.issuedBy2AName })}
                      {s.resultedInExclusion && (
                        <span className="ml-1 font-bold text-red-300">
                          {s.revealedInnocent ? h.excludedInnocent : h.excludedOnly}
                        </span>
                      )}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
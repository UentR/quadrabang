// src/components/room/GaugesAndRosterSidebar.tsx
'use client';

import { Player, RoomState } from '../../types/game';
import { useLanguage } from '../../context/LanguageContext';
import { fmt } from '../../data/uiText';

interface GaugesAndRosterSidebarProps {
  room: RoomState;
  me?: Player;
  getAssignmentLabel: (taskId: string | 'CARPET' | null | undefined) => string;
}

export default function GaugesAndRosterSidebar({
  room,
  me,
  getAssignmentLabel,
}: GaugesAndRosterSidebarProps) {
  const { t } = useLanguage();
  const s = t.sidebar;

  const allPlayers = Object.values(room.players || {});
  const activeWorkersCount = allPlayers.filter(
    (p) => p.role !== 'BOARD_2A' && !p.isExcluded
  ).length;

  const quadraPct = Math.min(
    100,
    Math.round((room.gauges.quadraPoints / Math.max(1, room.gauges.quadraTarget)) * 100)
  );
  const carpetPct = Math.min(
    100,
    Math.round((room.gauges.carpetProgress / Math.max(1, room.gauges.carpetTarget)) * 100)
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col gap-3">
        <h3 className="text-sm font-bold text-white">{s.gaugesTitle}</h3>

        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-300 font-medium">{s.quadraLabel}</span>
            <span className="font-bold text-emerald-400">
              {room.gauges.quadraPoints} / {room.gauges.quadraTarget} pts
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${quadraPct}%` }}
            />
          </div>
        </div>

        {room.phase === 1 && (
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-medium">{s.carpetLabel}</span>
              <span className="font-bold text-indigo-300">
                {room.gauges.carpetProgress} / {room.gauges.carpetTarget} WORK
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 transition-all duration-300"
                style={{ width: `${carpetPct}%` }}
              />
            </div>
          </div>
        )}

        {room.phase === 3 && (
          <div className="flex justify-between text-xs">
            <span className="text-slate-300 font-medium">{s.cleanupLabel}</span>
            <span className="font-bold text-amber-300">
              {room.gauges.cleanupScore} / {activeWorkersCount}
            </span>
          </div>
        )}

        {me?.role === 'BOARD_2A' && (
          <div className="mt-1 p-2.5 rounded-xl bg-amber-950/40 border border-amber-700/60 flex items-center justify-between text-xs">
            <span className="text-amber-200 font-semibold">{s.morningSecretLabel}</span>
            <span className="font-bold text-amber-300">
              {room.gauges.morningStash} / {room.gauges.morningTarget}
            </span>
          </div>
        )}
      </div>

      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col gap-2.5">
        <h3 className="text-sm font-bold text-white">
          {fmt(s.playersTitle, { count: allPlayers.length })}
        </h3>
        <div className="flex flex-col gap-1.5">
          {allPlayers.map((p) => {
            const is2A = p.role === 'BOARD_2A';
            const task = Object.values(room.activeTasks || {}).find(
              (item) => item.board2APlayerId === p.id
            );

            return (
              <div
                key={p.id}
                className={`px-3 py-2 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                  p.isExcluded
                    ? 'bg-red-950/20 border-red-900/50 text-slate-500 line-through'
                    : p.id === me?.id
                    ? 'bg-indigo-950/40 border-indigo-700/80 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-200'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold truncate">{p.name}</span>
                    {is2A && (
                      <span className="px-1.5 py-0.5 rounded bg-emerald-900/80 text-emerald-200 text-[10px] font-bold">
                        2A
                      </span>
                    )}
                    {p.hasTryhardBadge && <span title="Teacher's Pet">⭐</span>}
                  </div>
                  {!is2A && !p.isExcluded && (
                    <p className="text-[10px] text-slate-400 truncate">
                      {getAssignmentLabel(p.assignedTaskId)}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {room.step === '3_THE_GRIND' && !p.isExcluded && (
                    <span
                      className={`w-2 h-2 rounded-full ${
                        is2A
                          ? task?.morningChoice
                            ? 'bg-emerald-400'
                            : 'bg-amber-400 animate-pulse'
                          : p.hasSubmitted
                          ? 'bg-emerald-400'
                          : 'bg-amber-400 animate-pulse'
                      }`}
                      title={
                        is2A
                          ? task?.morningChoice
                            ? s.tooltipMorningDone
                            : s.tooltipMorningWait
                          : p.hasSubmitted
                          ? s.tooltipCardsDone
                          : s.tooltipCardsWait
                      }
                    />
                  )}

                  {!is2A && p.strikes > 0 && (
                    <span className="px-1.5 py-0.5 rounded bg-red-900/70 text-red-200 text-[10px] font-bold">
                      ⚠️ {p.strikes}/2
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
// src/components/room/AuditAnnouncementBanner.tsx
'use client';

import { useState } from 'react';
import { Player, RoomState } from '../../types/game';
import { nextTurn } from '../../lib/gameEngine';
import { useLanguage } from '../../context/LanguageContext';
import { fmt } from '../../data/uiText';

interface AuditAnnouncementBannerProps {
  room: RoomState;
  me?: Player;
}

export default function AuditAnnouncementBanner({ room, me }: AuditAnnouncementBannerProps) {
  const { t } = useLanguage();
  const a = t.auditBanner;
  const [advancing, setAdvancing] = useState(false);

  if (room.step !== '6_TRIBUNAL') return null;

  const tasks = Object.values(room.activeTasks || {});
  const canAdvance = me?.role === 'BOARD_2A' || me?.id === room.hostId;

  const remainingStrikesTotal = tasks.reduce((sum, task) => {
    const res = task.auditedResult;
    if (!res) return sum;
    return sum + Math.max(0, res.maxStrikesAllowed - res.strikesGivenThisTurn);
  }, 0);

  const currentLog = (room.turnHistory || []).find((h) => h.turn === room.turn);
  const innocentExcludedThisTurn = (currentLog?.strikesIssued || []).filter(
    (s) => s.revealedInnocent
  );

  const handleNextTurn = async () => {
    setAdvancing(true);
    try {
      await nextTurn(room.roomCode);
    } finally {
      setAdvancing(false);
    }
  };

  return (
    <section className="p-4 sm:p-5 bg-gradient-to-br from-indigo-950/90 via-slate-900 to-slate-900 border-2 border-indigo-500/70 rounded-2xl flex flex-col gap-4 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-block px-2 py-0.5 rounded bg-indigo-600/30 border border-indigo-400/50 text-[10px] font-bold uppercase tracking-wider text-indigo-200">
            {fmt(a.badge, { turn: room.turn })}
          </span>
          <h2 className="text-lg font-extrabold text-white mt-1">{a.title}</h2>
        </div>

        {canAdvance && (
          <button
            disabled={advancing}
            onClick={handleNextTurn}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 rounded-xl font-bold text-xs sm:text-sm transition shadow"
          >
            {advancing ? a.loading : room.turn >= 9 ? a.finishBtn : a.nextTurnBtn}
          </button>
        )}
      </div>

      {innocentExcludedThisTurn.length > 0 && (
        <div className="p-3 bg-red-950/80 border border-red-600 rounded-xl text-xs text-red-100">
          <strong>{a.hrErrorTitle}</strong>{' '}
          {fmt(a.hrErrorBody, {
            names: innocentExcludedThisTurn.map((s) => s.targetPlayerName).join(', '),
          })}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {tasks.map((task) => {
          const res = task.auditedResult;
          const leaderName = room.players[task.board2APlayerId]?.name || '2A';
          const teamNames = (task.assignedPlayerIds || []).map((pid) => {
            const p = room.players[pid];
            return p ? `${p.name}${p.hasTryhardBadge ? ' ⭐' : ''}` : pid;
          });

          return (
            <div
              key={task.taskId}
              className={`p-3.5 rounded-xl border ${
                res?.quotaMet
                  ? 'bg-emerald-950/30 border-emerald-700/70'
                  : 'bg-red-950/30 border-red-700/70'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] text-slate-400">
                    {fmt(a.leaderPrefix, { name: leaderName })}
                  </p>
                  <h3 className="text-sm font-bold text-white">{task.cardDetails.title}</h3>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                    res?.quotaMet
                      ? 'bg-emerald-900/80 text-emerald-200'
                      : 'bg-red-900/80 text-red-200'
                  }`}
                >
                  {res?.quotaMet ? a.validBadge : a.failBadge}
                </span>
              </div>

              <p className="text-[11px] text-slate-400 mt-1">
                {fmt(a.teamPrefix, {
                  names: teamNames.length > 0 ? teamNames.join(', ') : t.common.nobody,
                })}
              </p>

              {res && (
                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-700 text-emerald-300">
                    WORK: {res.announcedWork}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-amber-950 border border-amber-700 text-amber-300">
                    CHILL: {res.announcedChill}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-red-950 border border-red-700 text-red-300">
                    SABOTAGE: {res.announcedSabotage}
                  </span>
                  <span className="ml-auto font-sans text-slate-200 font-bold">
                    {fmt(a.netLabel, { score: res.netScore, quota: task.cardDetails.workQuota })}
                  </span>
                </div>
              )}
            </div>
          );
        })}

        {room.phase === 1 && room.carpetAuditedResult && (
          <div className="p-3.5 rounded-xl border border-indigo-700/60 bg-indigo-950/20">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-indigo-200">{t.common.carpetTitle}</h3>
              <span className="text-xs font-bold text-indigo-300">
                {fmt(a.carpetTotal, {
                  progress: room.carpetAuditedResult.netProgress,
                  current: room.gauges.carpetProgress,
                  target: room.gauges.carpetTarget,
                })}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-700 text-emerald-300">
                WORK: {room.carpetAuditedResult.announcedWork}
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-950 border border-amber-700 text-amber-300">
                CHILL: {room.carpetAuditedResult.announcedChill}
              </span>
              <span className="px-2 py-0.5 rounded bg-red-950 border border-red-700 text-red-300">
                SABOTAGE: {room.carpetAuditedResult.announcedSabotage}
              </span>
            </div>
          </div>
        )}
      </div>

      <p className="text-xs text-slate-300">
        <strong>{a.tribunalOpen}</strong>{' '}
        {remainingStrikesTotal > 0
          ? fmt(a.strikesRemaining, { count: remainingStrikesTotal })
          : a.noStrikesRemaining}
      </p>
    </section>
  );
}
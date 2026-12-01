// src/components/room/RoomHeader.tsx
'use client';

import { Player, RoomState } from '../../types/game';
import { GAME_CONFIG } from '../../config/gameConfig';
import { useLanguage } from '../../context/LanguageContext';
import { fmt } from '../../data/uiText';

interface RoomHeaderProps {
  room: RoomState;
  activePid: string;
  onSelectPid: (pid: string) => void;
  onOpenRules: () => void;
  onOpenRecovery: () => void;
}

export default function RoomHeader({
  room,
  activePid,
  onSelectPid,
  onOpenRules,
  onOpenRecovery,
}: RoomHeaderProps) {
  const { t } = useLanguage();
  const h = t.header;

  const allPlayers = Object.values(room.players || {});
  const activeWorkers = allPlayers.filter((p) => p.role !== 'BOARD_2A' && !p.isExcluded);
  const activeTasks = Object.values(room.activeTasks || {});

  const assignedCount = activeWorkers.filter((p) => Boolean(p.assignedTaskId)).length;
  const confirmed2ACount = activeTasks.filter((task) => task.dispatchConfirmed).length;

  const submittedCount = activeWorkers.filter((p) => p.hasSubmitted).length;
  const morningChosenCount = activeTasks.filter((task) => Boolean(task.morningChoice)).length;

  const me = room.players?.[activePid];

  return (
    <header className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 sm:p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="px-2.5 py-1 bg-indigo-950 border border-indigo-700/80 rounded-lg font-mono font-bold text-indigo-200 tracking-widest text-sm">
            {room.roomCode}
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-extrabold leading-tight">
              {t.home.title}{' '}
              <span className="text-slate-400 font-normal">
                • {fmt(h.turnLabel, { turn: room.turn, total: GAME_CONFIG.TURNS.totalTurns })}
              </span>
            </h1>
            {room.status === 'IN_PROGRESS' && (
              <p className="text-[11px] text-slate-400">
                {h.phases[room.phase]} —{' '}
                <span className="text-indigo-300 font-medium">{h.steps[room.step]}</span>
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {me && (
            <button
              onClick={onOpenRecovery}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs text-slate-300"
              title={h.recoveryTitle}
            >
              👤 {me.name}
            </button>
          )}
          <button
            onClick={onOpenRules}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-semibold text-white"
          >
            {h.rulesBtn}
          </button>
        </div>
      </div>

      {room.status === 'IN_PROGRESS' && room.step === '1_DISPATCH' && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-950/90 border border-slate-800 text-xs">
          <span className="text-slate-300">
            {h.assignmentsLabel}{' '}
            <strong className={assignedCount === activeWorkers.length ? 'text-emerald-400' : 'text-amber-300'}>
              {assignedCount}/{activeWorkers.length} {h.playersUnit}
            </strong>
          </span>
          <span className="text-slate-300">
            {h.teamsConfirmedLabel}{' '}
            <strong className={confirmed2ACount === activeTasks.length ? 'text-emerald-400' : 'text-indigo-300'}>
              {confirmed2ACount}/{activeTasks.length}
            </strong>
          </span>
        </div>
      )}

      {room.status === 'IN_PROGRESS' && room.step === '3_THE_GRIND' && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-950/90 border border-slate-800 text-xs">
          <span className="text-slate-300">
            {h.cardsReceivedLabel}{' '}
            <strong className={submittedCount === activeWorkers.length ? 'text-emerald-400' : 'text-amber-300'}>
              {submittedCount}/{activeWorkers.length} {h.playersUnit}
            </strong>
          </span>
          <span className="text-slate-300">
            {h.morningCutLabel}{' '}
            <strong className={morningChosenCount === activeTasks.length ? 'text-emerald-400' : 'text-indigo-300'}>
              {morningChosenCount}/{activeTasks.length}
            </strong>
          </span>
        </div>
      )}

      {GAME_CONFIG.SHOW_DEV_TOOLS && (
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-xs">
          <span className="text-amber-400 font-mono">{h.devViewAs}</span>
          <select
            value={activePid}
            onChange={(e) => onSelectPid(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-medium flex-1 max-w-xs"
          >
            {allPlayers.map((p: Player) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.role}
                {p.id === room.hostId ? ` • ${t.common.hostTag}` : ''})
              </option>
            ))}
          </select>
        </div>
      )}
    </header>
  );
}
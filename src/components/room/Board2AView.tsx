// src/components/room/Board2AView.tsx
'use client';

import { Player, RoomState } from '../../types/game';
import {
  assignPlayerAndBadge,
  issueStrike,
  submitMorningChoice,
  toggleDispatchConfirm,
} from '../../lib/gameEngine';
import { useLanguage } from '../../context/LanguageContext';
import { fmt } from '../../data/uiText';

interface Board2AViewProps {
  room: RoomState;
  me: Player;
  getAssignmentLabel: (taskId: string | 'CARPET' | null | undefined) => string;
  onError: (msg: string) => void;
}

export default function Board2AView({
  room,
  me,
  getAssignmentLabel,
  onError,
}: Board2AViewProps) {
  const { t, translateError } = useLanguage();
  const b = t.board2A;

  const myTask = Object.values(room.activeTasks || {}).find(
    (task) => task.board2APlayerId === me.id
  );
  const otherTasks = Object.values(room.activeTasks || {}).filter(
    (task) => task.board2APlayerId !== me.id
  );

  if (!myTask) {
    return (
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-slate-300">
        {b.noTask}
      </div>
    );
  }

  const activeWorkers = Object.values(room.players || {}).filter(
    (p) => p.role !== 'BOARD_2A' && !p.isExcluded
  );
  const myTeam = activeWorkers.filter((p) => p.assignedTaskId === myTask.taskId);
  const otherWorkers = activeWorkers.filter((p) => p.assignedTaskId !== myTask.taskId);
  const unassignedCount = activeWorkers.filter((p) => !p.assignedTaskId).length;

  const handleAssign = async (
    pid: string,
    target: string | 'CARPET' | null,
    badge: boolean = false
  ) => {
    try {
      onError('');
      await assignPlayerAndBadge(room.roomCode, pid, target, badge);
    } catch (e: any) {
      onError(translateError(e.message));
    }
  };

  const handleToggleConfirm = async () => {
    try {
      onError('');
      await toggleDispatchConfirm(room.roomCode, myTask.taskId, !myTask.dispatchConfirmed);
    } catch (e: any) {
      onError(translateError(e.message));
    }
  };

  const handleMorning = async (choice: 'FOCUS_QUADRA' | 'STEAL_FOR_MORNING') => {
    try {
      onError('');
      await submitMorningChoice(room.roomCode, myTask.taskId, choice);
    } catch (e: any) {
      onError(translateError(e.message));
    }
  };

  const handleStrike = async (targetId: string) => {
    try {
      onError('');
      await issueStrike(room.roomCode, myTask.taskId, targetId);
    } catch (e: any) {
      onError(translateError(e.message));
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="p-4 sm:p-5 bg-emerald-950/30 border border-emerald-700/80 rounded-2xl flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-900/90 text-emerald-200 text-[11px] font-bold">
            {b.roleBadge}
          </span>
          <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-white">
            {fmt(b.quotaBadge, { quota: myTask.cardDetails.workQuota })}
          </span>
        </div>
        <h2 className="text-lg sm:text-xl font-extrabold text-white mt-1">
          {myTask.cardDetails.title}
        </h2>
        <p className="text-xs sm:text-sm text-slate-300">{myTask.cardDetails.description}</p>
        <p className="text-[11px] text-emerald-300/90">
          {fmt(b.recommended, { count: myTask.cardDetails.recommendedPlayers })} •{' '}
          {room.phase === 1
            ? fmt(b.phase1Reward, { reward: myTask.cardDetails.successReward })
            : room.phase === 2
            ? fmt(b.phase2Penalty, { penalty: myTask.cardDetails.failurePenalty })
            : b.phase3Info}
        </p>
      </div>

      {room.step === '1_DISPATCH' && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">
                  {fmt(b.myTeamTitle, { count: myTeam.length })}
                </h3>
                <span className="text-[11px] text-amber-300">{b.maxBadgeHint}</span>
              </div>

              {myTeam.length === 0 ? (
                <p className="text-xs text-slate-500 bg-slate-950 p-3 rounded-xl">
                  {b.emptyTeam}
                </p>
              ) : (
                <div className="flex flex-col gap-2">
                  {myTeam.map((p) => (
                    <div
                      key={p.id}
                      className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2"
                    >
                      <span className="text-xs font-semibold text-white truncate">
                        {p.name} {p.hasTryhardBadge ? '⭐' : ''}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => handleAssign(p.id, myTask.taskId, !p.hasTryhardBadge)}
                          className={`px-2 py-1 rounded-lg text-[11px] font-bold transition ${
                            p.hasTryhardBadge
                              ? 'bg-amber-500 text-slate-950'
                              : 'bg-slate-800 hover:bg-slate-700 text-amber-300'
                          }`}
                        >
                          {p.hasTryhardBadge ? b.removeStar : b.giveStar}
                        </button>
                        <button
                          onClick={() => handleAssign(p.id, null, false)}
                          className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-red-900/70 text-[11px] text-slate-300"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col gap-3">
              <h3 className="text-sm font-bold text-white">{b.recruitTitle}</h3>

              <div className="flex flex-col gap-2 max-h-72 overflow-y-auto pr-1">
                {otherWorkers.map((p) => (
                  <div
                    key={p.id}
                    className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{p.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">
                        {getAssignmentLabel(p.assignedTaskId)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => handleAssign(p.id, myTask.taskId, false)}
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-[11px] font-bold text-white"
                      >
                        {b.addToTeam}
                      </button>
                      {room.phase === 1 && p.assignedTaskId !== 'CARPET' && (
                        <button
                          onClick={() => handleAssign(p.id, 'CARPET', false)}
                          className="px-2 py-1.5 rounded-lg bg-indigo-900 hover:bg-indigo-800 text-[11px] font-semibold text-indigo-100"
                        >
                          {b.sendCarpet}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-900 border border-indigo-800/70 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-slate-300">
              {unassignedCount > 0 ? (
                <p className="text-amber-300 font-semibold">
                  {fmt(b.unassignedWarning, { count: unassignedCount })}
                </p>
              ) : (
                <p className="text-emerald-300 font-semibold">{b.allAssignedReady}</p>
              )}
              {otherTasks.length > 0 && (
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {b.other2AsPrefix}{' '}
                  {otherTasks
                    .map(
                      (task) =>
                        `${room.players[task.board2APlayerId]?.name || '2A'} (${
                          task.dispatchConfirmed ? b.readyTag : b.inProgressTag
                        })`
                    )
                    .join(' • ')}
                </p>
              )}
            </div>

            <button
              onClick={handleToggleConfirm}
              className={`px-5 py-3 rounded-xl font-bold text-sm transition shrink-0 ${
                myTask.dispatchConfirmed
                  ? 'bg-emerald-700 hover:bg-emerald-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white'
              }`}
            >
              {myTask.dispatchConfirmed ? b.confirmedBtn : b.confirmBtn}
            </button>
          </div>
        </div>
      )}

      {room.step === '3_THE_GRIND' && (
        <div className="p-5 bg-slate-900 border border-amber-700/70 rounded-2xl flex flex-col gap-4">
          <div>
            <h3 className="text-base font-bold text-amber-200">{b.morningTitle}</h3>
            <p className="text-xs text-slate-300 mt-1">{b.morningSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => handleMorning('FOCUS_QUADRA')}
              className={`p-4 rounded-xl border-2 text-left transition flex flex-col gap-1 ${
                myTask.morningChoice === 'FOCUS_QUADRA'
                  ? 'bg-emerald-950/60 border-emerald-400'
                  : 'bg-slate-950 border-slate-800 hover:border-emerald-700'
              }`}
            >
              <span className="text-sm font-extrabold text-emerald-300">{b.focusTitle}</span>
              <span className="text-xs text-slate-300">{b.focusDesc}</span>
            </button>

            <button
              onClick={() => handleMorning('STEAL_FOR_MORNING')}
              className={`p-4 rounded-xl border-2 text-left transition flex flex-col gap-1 ${
                myTask.morningChoice === 'STEAL_FOR_MORNING'
                  ? 'bg-amber-950/60 border-amber-400'
                  : 'bg-slate-950 border-slate-800 hover:border-amber-700'
              }`}
            >
              <span className="text-sm font-extrabold text-amber-300">{b.stealTitle}</span>
              <span className="text-xs text-slate-300">{b.stealDesc}</span>
            </button>
          </div>

          {myTask.morningChoice && (
            <p className="text-xs text-emerald-400 font-semibold">
              {fmt(b.choiceSaved, {
                choice:
                  myTask.morningChoice === 'FOCUS_QUADRA'
                    ? b.choiceFocusLabel
                    : b.choiceStealLabel,
              })}
            </p>
          )}
        </div>
      )}

      {room.step === '6_TRIBUNAL' && myTask.auditedResult && (
        <div className="p-4 sm:p-5 bg-slate-900 border border-red-800/70 rounded-2xl flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-white">{b.tribunalTitle}</h3>
              <p className="text-xs text-slate-400">
                {fmt(b.tribunalDesc, { max: myTask.auditedResult.maxStrikesAllowed })}
              </p>
            </div>
            <span className="px-3 py-1 rounded-lg bg-red-950 border border-red-700 text-xs font-bold text-red-200">
              {fmt(b.strikesLeft, {
                count: Math.max(
                  0,
                  myTask.auditedResult.maxStrikesAllowed - myTask.auditedResult.strikesGivenThisTurn
                ),
              })}
            </span>
          </div>

          {myTeam.length === 0 ? (
            <p className="text-xs text-slate-500">{b.noTeamMembers}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {myTeam.map((p) => {
                const limitReached =
                  myTask.auditedResult!.strikesGivenThisTurn >=
                  myTask.auditedResult!.maxStrikesAllowed;

                return (
                  <div
                    key={p.id}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-xs font-bold text-white">
                        {p.name} {p.hasTryhardBadge ? '⭐' : ''}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {fmt(b.currentStrikes, { count: p.strikes })}{' '}
                        {p.isExcluded ? `(${t.common.excludedTag})` : ''}
                      </p>
                    </div>
                    <button
                      disabled={limitReached || p.isExcluded}
                      onClick={() => handleStrike(p.id)}
                      className="px-3 py-1.5 rounded-lg bg-red-700 hover:bg-red-600 disabled:opacity-30 text-xs font-bold text-white transition"
                    >
                      {b.strikeBtn}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
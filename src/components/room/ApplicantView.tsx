// src/components/room/ApplicantView.tsx
'use client';

import { useState } from 'react';
import { ActionCardType, Player, RoomState } from '../../types/game';
import { canPlaySelection, submitActionCards } from '../../lib/gameEngine';
import { useLanguage } from '../../context/LanguageContext';
import { fmt } from '../../data/uiText';

interface ApplicantViewProps {
  room: RoomState;
  me: Player;
  getAssignmentLabel: (taskId: string | 'CARPET' | null | undefined) => string;
  onError: (msg: string) => void;
}

const ROLE_BADGE_CLASS = {
  TRUE_APPLICANT: 'bg-sky-900/80 text-sky-200 border-sky-700',
  SLACKER: 'bg-amber-900/80 text-amber-200 border-amber-700',
  TELECOM_SPY: 'bg-red-900/80 text-red-200 border-red-700',
} as const;

const CARD_STYLES: Record<ActionCardType, { bg: string; label: string; score: string }> = {
  WORK: {
    bg: 'border-emerald-600 bg-emerald-950/50 text-emerald-200',
    label: 'WORK',
    score: '+1',
  },
  CHILL: {
    bg: 'border-amber-600 bg-amber-950/50 text-amber-200',
    label: 'CHILL',
    score: '0',
  },
  SABOTAGE: {
    bg: 'border-red-600 bg-red-950/50 text-red-200',
    label: 'SABOTAGE',
    score: '-1',
  },
};

export default function ApplicantView({
  room,
  me,
  getAssignmentLabel,
  onError,
}: ApplicantViewProps) {
  const { t, translateError } = useLanguage();
  const ap = t.applicant;

  const [hideRole, setHideRole] = useState(false);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const roleKey = me.role as Exclude<Player['role'], 'BOARD_2A'>;
  const meta = ap.roles[roleKey];
  const requiredCardsToPlay = me.hasTryhardBadge ? 2 : 1;
  const hand = me.hand || [];

  const toggleCardIndex = (idx: number) => {
    if (selectedIndices.includes(idx)) {
      setSelectedIndices(selectedIndices.filter((i) => i !== idx));
    } else if (selectedIndices.length < requiredCardsToPlay) {
      setSelectedIndices([...selectedIndices, idx]);
    } else if (requiredCardsToPlay === 1) {
      setSelectedIndices([idx]);
    }
  };

  const handleSubmit = async () => {
    if (selectedIndices.length !== requiredCardsToPlay) return;
    const played = selectedIndices.map((i) => hand[i]);
    const discardedIdx = hand.findIndex((_, i) => !selectedIndices.includes(i));
    const discarded = hand[discardedIdx >= 0 ? discardedIdx : 0];

    const validation = canPlaySelection(me.role, hand, played);
    if (!validation.valid) {
      onError(translateError(validation.reason || 'INVALID_SELECTION'));
      return;
    }

    setSubmitting(true);
    try {
      onError('');
      await submitActionCards(room.roomCode, me.id, played, discarded);
      setSelectedIndices([]);
    } catch (e: any) {
      onError(translateError(e.message));
    } finally {
      setSubmitting(false);
    }
  };

  const myTask =
    me.assignedTaskId && me.assignedTaskId !== 'CARPET'
      ? room.activeTasks?.[me.assignedTaskId]
      : null;

  return (
    <div className="flex flex-col gap-4">
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
            {ap.secretIdentity}
          </span>
          <button
            onClick={() => setHideRole(!hideRole)}
            className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
          >
            {hideRole ? ap.showRole : ap.hideRole}
          </button>
        </div>

        {hideRole ? (
          <p className="text-xs text-slate-500 italic py-2">{ap.roleHiddenHint}</p>
        ) : (
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-2.5 py-1 rounded-lg border text-xs font-extrabold ${ROLE_BADGE_CLASS[roleKey]}`}
              >
                {meta.label}
              </span>
              <span className="text-[11px] text-slate-400">{meta.deckInfo}</span>
            </div>
            <p className="text-xs text-slate-300">{meta.goal}</p>
          </div>
        )}
      </div>

      {me.isExcluded ? (
        <div className="p-5 bg-red-950/40 border border-red-700 rounded-2xl text-center">
          <p className="text-base font-extrabold text-red-200">{ap.excludedTitle}</p>
          <p className="text-xs text-red-200/80 mt-1">{ap.excludedDesc}</p>
        </div>
      ) : (
        <>
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-slate-400 font-semibold">{ap.assignmentTitle}</span>
              {me.hasTryhardBadge && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500 text-amber-300 text-xs font-bold">
                  {ap.tryhardBadge}
                </span>
              )}
            </div>

            {myTask ? (
              <div>
                <h3 className="text-base font-bold text-white">{myTask.cardDetails.title}</h3>
                <p className="text-xs text-slate-300 mt-0.5">{myTask.cardDetails.description}</p>
                <p className="text-[11px] text-indigo-300 mt-1">
                  {fmt(ap.leaderQuota, {
                    leader: room.players[myTask.board2APlayerId]?.name || '2A',
                    quota: myTask.cardDetails.workQuota,
                  })}
                </p>
              </div>
            ) : me.assignedTaskId === 'CARPET' ? (
              <div>
                <h3 className="text-base font-bold text-indigo-200">{t.common.carpetTitle}</h3>
                <p className="text-xs text-slate-300 mt-0.5">{ap.carpetDesc}</p>
              </div>
            ) : (
              <p className="text-xs text-amber-300">
                {fmt(ap.waitingAssignment, { status: getAssignmentLabel(me.assignedTaskId) })}
              </p>
            )}
          </div>

          {room.step === '3_THE_GRIND' && (
            <div className="p-4 sm:p-5 bg-slate-900 border border-indigo-700/70 rounded-2xl flex flex-col gap-4">
              {me.hasSubmitted ? (
                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-700 text-center">
                  <p className="text-sm font-bold text-emerald-300">{ap.submittedTitle}</p>
                  <p className="text-xs text-slate-300 mt-1">{ap.submittedDesc}</p>
                </div>
              ) : (
                <>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {fmt(ap.chooseCardsTitle, { count: requiredCardsToPlay })}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {ap.discardHint}{' '}
                      {me.role === 'TRUE_APPLICANT' && (
                        <strong className="text-sky-300">{ap.workObligationHint}</strong>
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {hand.map((card, idx) => {
                      const style = CARD_STYLES[card];
                      const isSelected = selectedIndices.includes(idx);

                      return (
                        <button
                          key={idx}
                          onClick={() => toggleCardIndex(idx)}
                          className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition ${
                            style.bg
                          } ${
                            isSelected
                              ? 'ring-4 ring-white/80 scale-[1.02]'
                              : 'opacity-80 hover:opacity-100'
                          }`}
                        >
                          <span className="text-2xl font-black">{style.score}</span>
                          <span className="text-sm font-extrabold tracking-wide">{style.label}</span>
                          <span className="text-[10px] mt-1">
                            {isSelected ? ap.selectedTag : ap.clickToChoose}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    disabled={submitting || selectedIndices.length !== requiredCardsToPlay}
                    onClick={handleSubmit}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 rounded-xl font-bold text-sm transition"
                  >
                    {submitting
                      ? ap.sending
                      : fmt(ap.submitBtn, {
                          selected: selectedIndices.length,
                          required: requiredCardsToPlay,
                        })}
                  </button>
                </>
              )}
            </div>
          )}

          {room.step !== '6_TRIBUNAL' && (
            <div className="p-4 bg-slate-900/70 border border-slate-800 rounded-2xl flex flex-col gap-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {ap.openMissionsTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {Object.values(room.activeTasks || {}).map((task) => {
                  const teamText =
                    (task.assignedPlayerIds || []).length > 0
                      ? (task.assignedPlayerIds || [])
                          .map((id) => {
                            const p = room.players[id];
                            return p ? `${p.name}${p.hasTryhardBadge ? ' ⭐' : ''}` : id;
                          })
                          .join(', ')
                      : ap.forming;

                  return (
                    <div
                      key={task.taskId}
                      className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-white">{task.cardDetails.title}</span>
                        <span className="text-[10px] text-indigo-300 font-semibold">
                          {fmt(ap.quotaPrefix, { quota: task.cardDetails.workQuota })}
                        </span>
                      </div>
                      <p className="text-[11px] text-emerald-400 mt-0.5">
                        {fmt(ap.leaderPrefix, {
                          name: room.players[task.board2APlayerId]?.name || '2A',
                        })}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-1">
                        {fmt(ap.teamPrefix, { names: teamText })}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
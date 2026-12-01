// src/components/room/GameOverView.tsx
'use client';

import Link from 'next/link';
import { RoomState } from '../../types/game';
import { clearSession } from '../../lib/session';
import { useLanguage } from '../../context/LanguageContext';
import { fmt } from '../../data/uiText';
import TurnHistoryPanel from './TurnHistoryPanel';

interface GameOverViewProps {
  room: RoomState;
}

export default function GameOverView({ room }: GameOverViewProps) {
  const { t } = useLanguage();
  const g = t.gameOver;

  const allPlayers = Object.values(room.players || {});
  const activeWorkersCount = allPlayers.filter(
    (p) => p.role !== 'BOARD_2A' && !p.isExcluded
  ).length;

  const quadraFailed = room.gauges.quadraPoints < room.gauges.quadraTarget && room.turn <= 5;
  const nightCrashed = room.phase === 2 && room.gauges.quadraPoints <= 0;
  const cleanupFailed = room.turn >= 9 && room.gauges.cleanupScore < activeWorkersCount;

  const spiesWin = quadraFailed || nightCrashed || cleanupFailed;
  const slackersWin = !spiesWin && room.gauges.chillCounter >= room.gauges.chillTarget;
  const morningUnlocked = !spiesWin && room.gauges.morningStash >= room.gauges.morningTarget;

  let headline = '';
  let subtitle = '';
  let bannerClass = '';

  if (spiesWin) {
    headline = g.spiesWinHeadline;
    subtitle = quadraFailed
      ? g.quadraFailedSub
      : nightCrashed
      ? g.nightCrashedSub
      : g.cleanupFailedSub;
    bannerClass = 'border-red-600 bg-red-950/50 text-red-100';
  } else if (slackersWin) {
    headline = g.slackersWinHeadline;
    subtitle = fmt(g.slackersWinSub, {
      current: room.gauges.chillCounter,
      target: room.gauges.chillTarget,
    });
    bannerClass = 'border-amber-600 bg-amber-950/50 text-amber-100';
  } else {
    headline = morningUnlocked ? g.totalWinHeadline : g.applicantsOnlyHeadline;
    subtitle = fmt(morningUnlocked ? g.totalWinSub : g.applicantsOnlySub, {
      current: room.gauges.morningStash,
      target: room.gauges.morningTarget,
    });
    bannerClass = 'border-emerald-600 bg-emerald-950/50 text-emerald-100';
  }

  return (
    <div className="flex flex-col gap-5">
      <div className={`p-6 rounded-2xl border-2 text-center flex flex-col gap-2 ${bannerClass}`}>
        <span className="text-xs font-bold uppercase tracking-widest opacity-80">
          {g.verdictLabel}
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold">{headline}</h2>
        <p className="text-sm opacity-90 max-w-2xl mx-auto">{subtitle}</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <p className="text-xs text-slate-400">{g.gaugeQuadra}</p>
          <p className="text-xl font-extrabold text-emerald-400">
            {room.gauges.quadraPoints} / {room.gauges.quadraTarget}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <p className="text-xs text-slate-400">{g.gaugeCarpet}</p>
          <p className="text-xl font-extrabold text-indigo-300">
            {room.gauges.carpetProgress} / {room.gauges.carpetTarget}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <p className="text-xs text-slate-400">{g.gaugeChill}</p>
          <p className="text-xl font-extrabold text-amber-400">
            {room.gauges.chillCounter} / {room.gauges.chillTarget}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <p className="text-xs text-slate-400">{g.gaugeMorning}</p>
          <p className="text-xl font-extrabold text-pink-400">
            {room.gauges.morningStash} / {room.gauges.morningTarget}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col gap-3">
          <h3 className="text-sm font-bold text-white">{g.rolesRevealTitle}</h3>
          <div className="flex flex-col gap-2">
            {allPlayers.map((p) => (
              <div
                key={p.id}
                className="px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs"
              >
                <span
                  className={
                    p.isExcluded ? 'line-through text-slate-500' : 'font-semibold text-white'
                  }
                >
                  {p.name} {p.isExcluded ? `(${t.common.excludedTag})` : ''}
                </span>
                <span className="font-mono font-bold text-indigo-300">{g.roleNames[p.role]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <TurnHistoryPanel history={room.turnHistory || []} />
        </div>
      </div>

      <div className="flex justify-center">
        <Link
          href="/"
          onClick={() => clearSession()}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold text-sm transition"
        >
          {t.common.backHome}
        </Link>
      </div>
    </div>
  );
}
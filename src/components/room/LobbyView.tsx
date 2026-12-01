// src/components/room/LobbyView.tsx
'use client';

import { useState } from 'react';
import { Player, RoomState } from '../../types/game';
import { getRoleDistribution, joinRoom, startGame } from '../../lib/gameEngine';
import { GAME_CONFIG } from '../../config/gameConfig';
import { useLanguage } from '../../context/LanguageContext';
import { fmt } from '../../data/uiText';

interface LobbyViewProps {
  room: RoomState;
  me?: Player;
  onError: (msg: string) => void;
}

export default function LobbyView({ room, me, onError }: LobbyViewProps) {
  const { t, translateError } = useLanguage();
  const l = t.lobby;
  const [copied, setCopied] = useState(false);

  const allPlayers = Object.values(room.players || {});
  const isHost = me?.id === room.hostId;
  const canStart = allPlayers.length >= GAME_CONFIG.RULES.minPlayersToStart;

  const previewRoles = getRoleDistribution(Math.max(allPlayers.length, 4));
  const counts = {
    board2A: previewRoles.filter((r) => r === 'BOARD_2A').length,
    applicants: previewRoles.filter((r) => r === 'TRUE_APPLICANT').length,
    slackers: previewRoles.filter((r) => r === 'SLACKER').length,
    spies: previewRoles.filter((r) => r === 'TELECOM_SPY').length,
  };

  const handleAddBots = async () => {
    const currentCount = allPlayers.length;
    const targetCount = GAME_CONFIG.RULES.botFillCount;
    for (let i = currentCount + 1; i <= targetCount; i++) {
      await joinRoom(room.roomCode, `bot_${i}`, `Student ${i}`);
    }
  };

  const handleStart = async () => {
    try {
      onError('');
      await startGame(room.roomCode);
    } catch (e: any) {
      onError(translateError(e.message));
    }
  };

  const handleCopyInvite = () => {
    if (typeof window === 'undefined') return;
    navigator.clipboard.writeText(`${window.location.origin}/room/${room.roomCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-7 p-5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold">{fmt(l.title, { count: allPlayers.length })}</h2>
            <p className="text-xs text-slate-400 mt-0.5">{l.subtitle}</p>
          </div>
          <button
            onClick={handleCopyInvite}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-semibold"
          >
            {copied ? l.copied : fmt(l.copyLink, { code: room.roomCode })}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {allPlayers.map((p) => (
            <div
              key={p.id}
              className={`px-3 py-2 rounded-xl border text-xs font-medium flex items-center justify-between ${
                p.id === me?.id
                  ? 'bg-indigo-950/60 border-indigo-700 text-indigo-100'
                  : 'bg-slate-950 border-slate-800 text-slate-200'
              }`}
            >
              <span className="truncate">{p.name}</span>
              {p.id === room.hostId && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-900 text-indigo-200 ml-1">
                  {t.common.hostTag}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 p-5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
            {fmt(l.compositionTitle, { count: allPlayers.length })}
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-800/60">
              <p className="text-emerald-300 font-bold text-base">{counts.board2A}</p>
              <p className="text-slate-300">{l.roles.board2A}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-sky-950/40 border border-sky-800/60">
              <p className="text-sky-300 font-bold text-base">{counts.applicants}</p>
              <p className="text-slate-300">{l.roles.applicants}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-950/40 border border-amber-800/60">
              <p className="text-amber-300 font-bold text-base">{counts.slackers}</p>
              <p className="text-slate-300">{l.roles.slackers}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-800/60">
              <p className="text-red-300 font-bold text-base">{counts.spies}</p>
              <p className="text-slate-300">{l.roles.spies}</p>
            </div>
          </div>
          {allPlayers.length < 6 && (
            <p className="text-[11px] text-amber-300/90">{l.sixPlayersTip}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          {isHost ? (
            <>
              {GAME_CONFIG.SHOW_DEV_TOOLS && (
                <button
                  onClick={handleAddBots}
                  className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-semibold"
                >
                  {fmt(l.fillBotsBtn, { count: GAME_CONFIG.RULES.botFillCount })}
                </button>
              )}
              <button
                disabled={!canStart}
                onClick={handleStart}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 rounded-xl font-bold text-sm transition"
              >
                {canStart
                  ? l.startBtn
                  : fmt(l.waitingMorePlayers, {
                      missing: GAME_CONFIG.RULES.minPlayersToStart - allPlayers.length,
                    })}
              </button>
            </>
          ) : (
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center text-xs text-slate-400">
              {fmt(l.waitingForHost, { host: room.players[room.hostId]?.name || t.common.hostTag })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
// app/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ref, get } from 'firebase/database';
import { db } from '../src/lib/firebase';
import { createRoom, joinRoom } from '../src/lib/gameEngine';
import { clearSession, getSession, saveSession, SavedSession } from '../src/lib/session';
import { useLanguage } from '../src/context/LanguageContext';
import { fmt } from '../src/data/uiText';
import { RoomState } from '../src/types/game';

export default function HomePage() {
  const router = useRouter();
  const { t, translateError } = useLanguage();
  const h = t.home;

  const [name, setName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [activeSession, setActiveSession] = useState<{
    session: SavedSession;
    status: RoomState['status'];
    turn: number;
  } | null>(null);

  useEffect(() => {
    const saved = getSession();
    if (!saved) return;

    const checkActiveRoom = async () => {
      try {
        const snap = await get(ref(db, `rooms/${saved.roomCode}`));
        if (!snap.exists()) {
          clearSession();
          return;
        }
        const room = snap.val() as RoomState;
        const playerExists = Boolean(room.players?.[saved.playerId]);

        if (playerExists && (room.status === 'IN_PROGRESS' || room.status === 'LOBBY')) {
          setActiveSession({
            session: saved,
            status: room.status,
            turn: room.turn || 1,
          });
        } else {
          clearSession();
        }
      } catch {
        // Ignore coupure temporaire
      }
    };

    checkActiveRoom();
  }, []);

  const handleCreate = async () => {
    if (!name.trim()) return setError(h.errEnterName);
    setError('');
    setLoading(true);
    try {
      const hostId = 'user_' + Math.random().toString(36).substring(2, 8);
      const trimmedName = name.trim();
      const code = await createRoom(hostId, trimmedName);
      saveSession({ roomCode: code, playerId: hostId, playerName: trimmedName });
      router.push(`/room/${code}?pid=${hostId}`);
    } catch (e: any) {
      setError(translateError(e.message) || h.errCreateFailed);
      setLoading(false);
    }
  };

  const handleJoin = async () => {
    const code = roomCode.trim().toUpperCase();
    if (!code || code.length !== 4) {
      return setError(h.errEnterCode);
    }

    setError('');
    setLoading(true);
    try {
      const snap = await get(ref(db, `rooms/${code}`));
      if (!snap.exists()) {
        setError(fmt(h.errRoomNotFound, { code }));
        setLoading(false);
        return;
      }

      const room = snap.val() as RoomState;
      if (room.status === 'IN_PROGRESS' || room.status === 'FINISHED') {
        router.push(`/room/${code}`);
        return;
      }

      if (!name.trim()) {
        setError(h.errEnterNameLobby);
        setLoading(false);
        return;
      }

      const playerId = 'user_' + Math.random().toString(36).substring(2, 8);
      const trimmedName = name.trim();
      await joinRoom(code, playerId, trimmedName);
      saveSession({ roomCode: code, playerId, playerName: trimmedName });
      router.push(`/room/${code}?pid=${playerId}`);
    } catch (e: any) {
      setError(translateError(e.message) || h.errJoinFailed);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4 pb-20 sm:p-6">
      <div className="w-full max-w-md flex flex-col gap-4">
        {activeSession && (
          <div className="p-4 bg-emerald-950/70 border border-emerald-600/80 rounded-2xl flex flex-col gap-3 shadow-lg">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] uppercase tracking-wider font-bold text-emerald-300">
                  {activeSession.status === 'IN_PROGRESS'
                    ? fmt(h.activeInProgress, { turn: activeSession.turn })
                    : h.activeLobby}
                </p>
                <p className="text-sm font-bold text-white mt-0.5">
                  {fmt(h.resumeTitle, { code: activeSession.session.roomCode })}
                </p>
                <p className="text-xs text-emerald-200/80">
                  {h.connectedAs} <strong>{activeSession.session.playerName}</strong>
                </p>
              </div>
              <button
                onClick={() => {
                  clearSession();
                  setActiveSession(null);
                }}
                className="text-xs text-slate-400 hover:text-white px-2 py-1"
                title={h.forgetSession}
              >
                ✕
              </button>
            </div>
            <button
              onClick={() =>
                router.push(
                  `/room/${activeSession.session.roomCode}?pid=${activeSession.session.playerId}`
                )
              }
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 rounded-xl font-bold text-sm transition"
            >
              {h.resumeBtn}
            </button>
          </div>
        )}

        <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col gap-5 shadow-xl">
          <div className="text-center">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-950 border border-indigo-800 text-[11px] font-semibold text-indigo-300 mb-2">
              {h.badge}
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight">{h.title}</h1>
            <p className="text-slate-400 text-sm">{h.subtitle}</p>
          </div>

          {error && (
            <div className="p-3 bg-red-900/50 border border-red-800 text-red-200 text-xs rounded-xl">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-300">{h.nameLabel}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={h.namePlaceholder}
              className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            disabled={loading}
            onClick={handleCreate}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 rounded-xl font-bold text-sm transition"
          >
            {h.createBtn}
          </button>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-slate-800" />
            <span className="flex-shrink mx-3 text-[11px] uppercase tracking-wider text-slate-500">
              {h.orDivider}
            </span>
            <div className="flex-grow border-t border-slate-800" />
          </div>

          <div className="flex flex-col gap-3">
            <input
              type="text"
              maxLength={4}
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              placeholder={h.codePlaceholder}
              className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-center font-mono text-base tracking-[0.25em] uppercase focus:outline-none focus:border-emerald-500"
            />
            <button
              disabled={loading}
              onClick={handleJoin}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 rounded-xl font-bold text-sm transition"
            >
              {h.joinBtn}
            </button>
          </div>

          <Link
            href="/rules"
            className="w-full py-2.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 rounded-xl text-xs font-semibold text-indigo-300 text-center transition"
          >
            {h.rulesBtn}
          </Link>
        </div>
      </div>
    </div>
  );
}
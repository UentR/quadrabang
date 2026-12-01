// app/room/[code]/page.tsx
'use client';

import { Suspense, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { ref, onValue } from 'firebase/database';
import { db } from '../../../src/lib/firebase';
import { getSession, saveSession } from '../../../src/lib/session';
import { useLanguage } from '../../../src/context/LanguageContext';
import { fmt } from '../../../src/data/uiText';
import { RoomState } from '../../../src/types/game';
import RulesModal from '../../../src/components/RulesModal';
import RoomHeader from '../../../src/components/room/RoomHeader';
import LobbyView from '../../../src/components/room/LobbyView';
import Board2AView from '../../../src/components/room/Board2AView';
import ApplicantView from '../../../src/components/room/ApplicantView';
import GameOverView from '../../../src/components/room/GameOverView';
import AuditAnnouncementBanner from '../../../src/components/room/AuditAnnouncementBanner';
import TurnHistoryPanel from '../../../src/components/room/TurnHistoryPanel';
import GaugesAndRosterSidebar from '../../../src/components/room/GaugesAndRosterSidebar';

type MobileTab = 'GAME' | 'STATUS' | 'HISTORY';

function RoomContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  const roomCode = (params.code as string)?.toUpperCase();
  const urlPid = searchParams.get('pid') || '';

  const [room, setRoom] = useState<RoomState | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [activePid, setActivePid] = useState<string>(urlPid);
  const [showRecoveryModal, setShowRecoveryModal] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [isRulesOpen, setIsRulesOpen] = useState<boolean>(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>('GAME');

  useEffect(() => {
    if (!roomCode) return;
    const roomRef = ref(db, `rooms/${roomCode}`);
    return onValue(roomRef, (snap) => {
      if (snap.exists()) {
        setRoom(snap.val());
        setNotFound(false);
      } else {
        setNotFound(true);
      }
    });
  }, [roomCode]);

  useEffect(() => {
    if (!room) return;

    if (activePid && room.players?.[activePid]) {
      saveSession({
        roomCode: room.roomCode,
        playerId: activePid,
        playerName: room.players[activePid].name,
      });
      return;
    }

    const saved = getSession();
    if (saved && saved.roomCode === room.roomCode && room.players?.[saved.playerId]) {
      setActivePid(saved.playerId);
      router.replace(`/room/${room.roomCode}?pid=${saved.playerId}`);
    }
  }, [room, activePid, router]);

  if (notFound) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 gap-4">
        <p className="text-lg font-bold">{fmt(t.common.roomNotFound, { code: roomCode })}</p>
        <button
          onClick={() => router.push('/')}
          className="px-4 py-2 bg-indigo-600 rounded-xl text-sm font-semibold"
        >
          {t.common.backHome}
        </button>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="p-6 text-white bg-slate-950 min-h-screen flex items-center justify-center">
        {fmt(t.common.loadingRoom, { code: roomCode })}
      </div>
    );
  }

  const me = room.players?.[activePid];
  const allPlayers = Object.values(room.players || {});

  const handleClaimProfile = (playerId: string) => {
    const chosen = room.players?.[playerId];
    if (!chosen) return;
    setActivePid(playerId);
    setShowRecoveryModal(false);
    setError('');
    saveSession({
      roomCode: room.roomCode,
      playerId: chosen.id,
      playerName: chosen.name,
    });
    router.replace(`/room/${room.roomCode}?pid=${chosen.id}`);
  };

  if ((!me || showRecoveryModal) && room.status !== 'FINISHED') {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 pb-20">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-mono text-indigo-300">
                {fmt(t.recovery.roomBadge, { code: room.roomCode })}
              </p>
              <h2 className="text-xl font-extrabold">{t.recovery.title}</h2>
            </div>
            {me && (
              <button
                onClick={() => setShowRecoveryModal(false)}
                className="text-xs text-slate-400 hover:text-white"
              >
                {t.common.close}
              </button>
            )}
          </div>

          <p className="text-xs text-slate-400">{t.recovery.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-80 overflow-y-auto">
            {allPlayers.map((p) => (
              <button
                key={p.id}
                onClick={() => handleClaimProfile(p.id)}
                className={`p-3 rounded-xl border text-left transition ${
                  p.id === activePid
                    ? 'bg-indigo-950 border-indigo-500 text-white'
                    : 'bg-slate-950 border-slate-800 hover:border-indigo-600 text-slate-200'
                }`}
              >
                <p className="text-sm font-bold truncate">{p.name}</p>
                <p className="text-[11px] text-slate-400">
                  {p.isExcluded
                    ? t.common.excludedTag
                    : p.role === 'BOARD_2A' && room.status === 'IN_PROGRESS'
                    ? t.recovery.roleBoard2A
                    : t.recovery.rolePlayer}
                </p>
              </button>
            ))}
          </div>

          <button
            onClick={() => router.push('/')}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-semibold text-slate-300"
          >
            {t.common.backHome}
          </button>
        </div>
      </div>
    );
  }

  const getAssignmentLabel = (taskId: string | 'CARPET' | null | undefined) => {
    if (!taskId) return t.common.unassigned;
    if (taskId === 'CARPET') return t.common.carpetTitle;
    const task = room.activeTasks?.[taskId];
    if (!task) return t.common.unassigned;
    const ownerName = room.players[task.board2APlayerId]?.name || '2A';
    return `${task.cardDetails.title} (${ownerName})`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-3 sm:px-6 py-4 pb-24 max-w-7xl mx-auto flex flex-col gap-4">
      <RoomHeader
        room={room}
        activePid={activePid}
        onSelectPid={(pid) => {
          setActivePid(pid);
          setError('');
        }}
        onOpenRules={() => setIsRulesOpen(true)}
        onOpenRecovery={() => setShowRecoveryModal(true)}
      />

      {error && (
        <div className="p-3 bg-red-900/60 border border-red-700 rounded-xl text-xs text-red-100 font-medium">
          {error}
        </div>
      )}

      {room.status === 'LOBBY' && <LobbyView room={room} me={me} onError={setError} />}
      {room.status === 'FINISHED' && <GameOverView room={room} />}

      {room.status === 'IN_PROGRESS' && me && (
        <>
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xl lg:hidden">
            <button
              onClick={() => setMobileTab('GAME')}
              className={`py-2 rounded-lg text-xs font-bold transition ${
                mobileTab === 'GAME' ? 'bg-indigo-600 text-white' : 'text-slate-400'
              }`}
            >
              {t.mobileTabs.game}
            </button>
            <button
              onClick={() => setMobileTab('STATUS')}
              className={`py-2 rounded-lg text-xs font-bold transition ${
                mobileTab === 'STATUS' ? 'bg-indigo-600 text-white' : 'text-slate-400'
              }`}
            >
              {t.mobileTabs.gauges}
            </button>
            <button
              onClick={() => setMobileTab('HISTORY')}
              className={`py-2 rounded-lg text-xs font-bold transition ${
                mobileTab === 'HISTORY' ? 'bg-indigo-600 text-white' : 'text-slate-400'
              }`}
            >
              {fmt(t.mobileTabs.history, { count: (room.turnHistory || []).length })}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <main
              className={`lg:col-span-8 flex flex-col gap-4 ${
                mobileTab === 'GAME' ? 'flex' : 'hidden lg:flex'
              }`}
            >
              <AuditAnnouncementBanner room={room} me={me} />

              {me.role === 'BOARD_2A' ? (
                <Board2AView
                  room={room}
                  me={me}
                  getAssignmentLabel={getAssignmentLabel}
                  onError={setError}
                />
              ) : (
                <ApplicantView
                  room={room}
                  me={me}
                  getAssignmentLabel={getAssignmentLabel}
                  onError={setError}
                />
              )}
            </main>

            <aside className="lg:col-span-4 flex flex-col gap-4">
              <div className={mobileTab === 'STATUS' ? 'block' : 'hidden lg:block'}>
                <GaugesAndRosterSidebar
                  room={room}
                  me={me}
                  getAssignmentLabel={getAssignmentLabel}
                />
              </div>

              <div className={mobileTab === 'HISTORY' ? 'block' : 'hidden lg:block'}>
                <TurnHistoryPanel history={room.turnHistory || []} />
              </div>
            </aside>
          </div>
        </>
      )}

      <RulesModal isOpen={isRulesOpen} onClose={() => setIsRulesOpen(false)} />
    </div>
  );
}

export default function RoomPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-white bg-slate-950 min-h-screen flex items-center justify-center">
          Loading Quadrabang...
        </div>
      }
    >
      <RoomContent />
    </Suspense>
  );
}
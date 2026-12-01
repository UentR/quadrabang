// src/lib/session.ts

export interface SavedSession {
  roomCode: string;
  playerId: string;
  playerName: string;
  savedAt: number;
}

const STORAGE_KEY = 'quadrabang_active_session';

export function saveSession(session: Omit<SavedSession, 'savedAt'>) {
  if (typeof window === 'undefined') return;
  try {
    const payload: SavedSession = {
      ...session,
      roomCode: session.roomCode.toUpperCase(),
      savedAt: Date.now(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore les erreurs de stockage privé
  }
}

export function getSession(): SavedSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedSession;
    if (!parsed?.roomCode || !parsed?.playerId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearSession() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
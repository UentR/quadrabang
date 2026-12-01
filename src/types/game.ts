// src/types/game.ts

export type Role = 'BOARD_2A' | 'TRUE_APPLICANT' | 'SLACKER' | 'TELECOM_SPY';
export type ActionCardType = 'WORK' | 'CHILL' | 'SABOTAGE';
export type MorningChoice = 'FOCUS_QUADRA' | 'STEAL_FOR_MORNING';

export type GamePhase = 1 | 2 | 3; // 1: Build-Up (5 tours), 2: Night (3 tours), 3: Cleanup (1 tour)
export type TurnStep =
  | '1_DISPATCH'      // Les 2A composent leurs équipes, donnent le badge ⭐ et valident
  | '3_THE_GRIND'     // Les joueurs jouent leurs cartes + les 2A font leur Morning Cut
  | '6_TRIBUNAL'      // Annonce auto de Soubeyran + débat + Strikes + passage au tour suivant
  | 'GAME_OVER';

export interface EventCard {
  id: string;
  phase: GamePhase;
  title: string;
  description: string;
  recommendedPlayers: number;
  workQuota: number;
  successReward: number;
  failurePenalty: number;
}

export interface Player {
  id: string;
  name: string;
  role: Role;
  isExcluded: boolean;
  strikes: number;
  assignedTaskId: string | 'CARPET' | null;
  hasTryhardBadge: boolean;
  hand: ActionCardType[];
  playedCards: ActionCardType[];
  hasSubmitted: boolean;
}

export interface AuditedTaskResult {
  announcedWork: number;
  announcedChill: number;
  announcedSabotage: number;
  netScore: number;
  quotaMet: boolean;
  morningStolen: boolean; // Secret (jamais affiché publiquement)
  maxStrikesAllowed: number;
  strikesGivenThisTurn: number;
}

export interface ActiveTaskPile {
  taskId: string;
  board2APlayerId: string;
  cardDetails: EventCard;
  assignedPlayerIds: string[];
  dispatchConfirmed?: boolean; // Le 2A a validé son équipe et son badge ⭐
  rawSubmittedCards: ActionCardType[];
  morningChoice: MorningChoice | null;
  auditedResult?: AuditedTaskResult;
}

export interface DeckState {
  drawPile: ActionCardType[];
  discardPile: ActionCardType[];
}

export interface TaskLogEntry {
  taskId: string;
  title: string;
  board2APlayerId: string;
  board2AName: string;
  assignedPlayers: {
    id: string;
    name: string;
    hasTryhardBadge: boolean;
  }[];
  workQuota: number;
  announcedWork: number;
  announcedChill: number;
  announcedSabotage: number;
  netScore: number;
  quotaMet: boolean;
}

export interface CarpetLogEntry {
  assignedPlayers: { id: string; name: string }[];
  announcedWork: number;
  announcedChill: number;
  announcedSabotage: number;
  netProgress: number;
  carpetTotalAfter: number;
}

export interface StrikeLogEntry {
  targetPlayerId: string;
  targetPlayerName: string;
  issuedBy2AName: string;
  taskTitle: string;
  resultedInExclusion: boolean;
  revealedInnocent: boolean;
}

export interface TurnLogEntry {
  turn: number;
  phase: GamePhase;
  tasks: TaskLogEntry[];
  carpet?: CarpetLogEntry | null;
  strikesIssued: StrikeLogEntry[];
  quadraPointsAfter: number;
}

export interface RoomState {
  roomCode: string;
  createdAt: number; // Timestamp en millisecondes
  hostId: string;
  status: 'LOBBY' | 'IN_PROGRESS' | 'FINISHED';
  phase: GamePhase;
  turn: number;
  step: TurnStep;

  gauges: {
    quadraPoints: number;
    quadraTarget: number;
    chillCounter: number;
    chillTarget: number;
    morningStash: number;
    morningTarget: number;
    carpetProgress: number;
    carpetTarget: number;
    cleanupScore: number;
  };

  decks: {
    applicant: DeckState;
    infiltrator: DeckState;
  };

  players: Record<string, Player>;
  activeTasks: Record<string, ActiveTaskPile>;
  carpetPlayedCards: ActionCardType[];
  carpetAuditedResult?: {
    announcedWork: number;
    announcedChill: number;
    announcedSabotage: number;
    netProgress: number;
  } | null;
  turnHistory: TurnLogEntry[];
}
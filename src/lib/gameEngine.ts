// src/lib/gameEngine.ts
import { db } from './firebase';
import { ref, set, get, runTransaction } from 'firebase/database';
import {
  ActionCardType,
  ActiveTaskPile,
  CarpetLogEntry,
  DeckState,
  EventCard,
  GamePhase,
  MorningChoice,
  Player,
  Role,
  RoomState,
  TaskLogEntry,
  TurnLogEntry,
} from '../types/game';
import { PHASE_1_TASKS, PHASE_2_CRISES, PHASE_3_CLEANUP } from '../data/cards';
import { GAME_CONFIG } from '../config/gameConfig';

function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildDeck(work: number, chill: number, sabotage: number): DeckState {
  const drawPile: ActionCardType[] = shuffle([
    ...Array(work).fill('WORK'),
    ...Array(chill).fill('CHILL'),
    ...Array(sabotage).fill('SABOTAGE'),
  ]);
  return { drawPile, discardPile: [] };
}

export function createDualDecks(): { applicant: DeckState; infiltrator: DeckState } {
  const app = GAME_CONFIG.DECKS.applicant;
  const inf = GAME_CONFIG.DECKS.infiltrator;
  return {
    applicant: buildDeck(app.workCards, app.chillCards, app.sabotageCards),
    infiltrator: buildDeck(inf.workCards, inf.chillCards, inf.sabotageCards),
  };
}

// Répartition des rôles (2 joueurs 2A dès 6 joueurs, 3 à partir de 12 joueurs)
export function getRoleDistribution(playerCount: number): Role[] {
  let board2A = 2;
  let slackers = 1;
  let spies = 1;

  if (GAME_CONFIG.FORCE_CUSTOM_ROLES.enabled) {
    board2A = GAME_CONFIG.FORCE_CUSTOM_ROLES.board2A;
    slackers = GAME_CONFIG.FORCE_CUSTOM_ROLES.slackers;
    spies = GAME_CONFIG.FORCE_CUSTOM_ROLES.spies;
  } else if (playerCount <= 5) {
    // Mode test rapide (4-5 joueurs)
    board2A = 1;
    slackers = 1;
    spies = 1;
  } else if (playerCount <= 7) {
    board2A = 2;
    slackers = 1;
    spies = 1;
  } else if (playerCount <= 9) {
    board2A = 2;
    slackers = 2;
    spies = 1;
  } else if (playerCount <= 11) {
    board2A = 2;
    slackers = 2;
    spies = 2;
  } else if (playerCount <= 14) {
    board2A = 3;
    slackers = 3;
    spies = 2;
  } else if (playerCount <= 17) {
    board2A = 3;
    slackers = 3;
    spies = 3;
  } else {
    board2A = 4;
    slackers = 4;
    spies = 3;
  }

  const trueApplicants = Math.max(1, playerCount - (board2A + slackers + spies));

  const roles: Role[] = [
    ...Array(board2A).fill('BOARD_2A'),
    ...Array(trueApplicants).fill('TRUE_APPLICANT'),
    ...Array(slackers).fill('SLACKER'),
    ...Array(spies).fill('TELECOM_SPY'),
  ];

  return shuffle(roles);
}

export function calculateInitialGauges(playerCount: number, slackerCount: number) {
  const g = GAME_CONFIG.GAUGES;
  return {
    quadraPoints: g.fixedQuadraStart ?? Math.ceil(g.quadraStartPerPlayer * playerCount),
    quadraTarget: g.fixedQuadraTarget ?? Math.ceil(g.quadraTargetPerPlayer * playerCount),
    chillCounter: 0,
    chillTarget: g.fixedChillTarget ?? Math.round(g.chillTargetPerSlacker * slackerCount),
    morningStash: 0,
    morningTarget: g.fixedMorningTarget ?? Math.ceil(playerCount / g.morningPlayersPerCardRequired),
    carpetProgress: 0,
    carpetTarget: g.fixedCarpetTarget ?? Math.ceil(playerCount / g.carpetPlayersPerWorkRequired),
    cleanupScore: 0,
  };
}

export function canPlaySelection(
  role: Role,
  hand: ActionCardType[],
  selectedCards: ActionCardType[]
): { valid: boolean; reason?: string } {
  if (role === 'TRUE_APPLICANT') {
    const workInHand = hand.filter((c) => c === 'WORK').length;
    const workSelected = selectedCards.filter((c) => c === 'WORK').length;
    if (workInHand > 0 && workSelected === 0) {
      return { valid: false, reason: 'WORK_REQUIRED' };
    }
  }
  return { valid: true };
}

function drawFromDeck(deck: DeckState, count: number, fallbackBuilder: () => DeckState): ActionCardType[] {
  let drawPile = [...(deck.drawPile || [])];
  let discardPile = [...(deck.discardPile || [])];

  if (drawPile.length < count) {
    if (discardPile.length > 0) {
      drawPile = [...drawPile, ...shuffle(discardPile)];
      discardPile = [];
    } else {
      drawPile = [...drawPile, ...fallbackBuilder().drawPile];
    }
  }

  const drawn = drawPile.splice(0, count);
  deck.drawPile = drawPile;
  deck.discardPile = discardPile;
  return drawn;
}

function drawTurnTasks(phase: GamePhase, board2APlayers: Player[]): Record<string, ActiveTaskPile> {
  const pool: EventCard[] =
    phase === 1 ? PHASE_1_TASKS : phase === 2 ? PHASE_2_CRISES : PHASE_3_CLEANUP;
  const shuffledPool = shuffle(pool);
  const activeTasks: Record<string, ActiveTaskPile> = {};

  board2APlayers.forEach((p2A, index) => {
    const card = shuffledPool[index % shuffledPool.length];
    const taskId = `task_${p2A.id}`;
    activeTasks[taskId] = {
      taskId,
      board2APlayerId: p2A.id,
      cardDetails: card,
      assignedPlayerIds: [],
      dispatchConfirmed: false,
      rawSubmittedCards: [],
      morningChoice: null,
    };
  });

  return activeTasks;
}

// Helper interne : distribue les cartes aux joueurs depuis leur paquet de faction
function applyDealCardsToRoom(room: RoomState) {
  if (!room.decks) room.decks = createDualDecks();
  if (!room.decks.applicant) {
    const app = GAME_CONFIG.DECKS.applicant;
    room.decks.applicant = buildDeck(app.workCards, app.chillCards, app.sabotageCards);
  }
  if (!room.decks.infiltrator) {
    const inf = GAME_CONFIG.DECKS.infiltrator;
    room.decks.infiltrator = buildDeck(inf.workCards, inf.chillCards, inf.sabotageCards);
  }

  Object.values(room.players || {}).forEach((player) => {
    if (player.role !== 'BOARD_2A' && !player.isExcluded) {
      const cardsNeeded = player.hasTryhardBadge
        ? GAME_CONFIG.RULES.tryhardHandDraw
        : GAME_CONFIG.RULES.normalHandDraw;

      const isApplicant = player.role === 'TRUE_APPLICANT';
      const targetDeck = isApplicant ? room.decks.applicant : room.decks.infiltrator;
      const fallback = () => {
        const cfg = isApplicant ? GAME_CONFIG.DECKS.applicant : GAME_CONFIG.DECKS.infiltrator;
        return buildDeck(cfg.workCards, cfg.chillCards, cfg.sabotageCards);
      };

      player.hand = drawFromDeck(targetDeck, cardsNeeded, fallback);
      player.playedCards = [];
      player.hasSubmitted = false;
      room.players[player.id] = player;
    }
  });

  room.step = '3_THE_GRIND';
}

// Helper interne : exécute l'Audit de Soubeyran + alimente turnHistory
function applyAuditToRoom(room: RoomState) {
  if (room.step !== '3_THE_GRIND') return;

  // 1. Résolution du chantier Moquette (Phase 1)
  const carpetCards = room.carpetPlayedCards || [];
  const carpetWork = carpetCards.filter((c) => c === 'WORK').length;
  const carpetChill = carpetCards.filter((c) => c === 'CHILL').length;
  const carpetSabotage = carpetCards.filter((c) => c === 'SABOTAGE').length;
  const carpetNetProgress = Math.max(0, carpetWork - carpetSabotage);

  if (room.phase === 1) {
    room.gauges.carpetProgress += carpetNetProgress;
    room.gauges.chillCounter += carpetChill;
    room.carpetAuditedResult = {
      announcedWork: carpetWork,
      announcedChill: carpetChill,
      announcedSabotage: carpetSabotage,
      netProgress: carpetNetProgress,
    };
  } else {
    room.carpetAuditedResult = null;
  }

  // 2. Résolution de chaque tâche de 2A
  const taskLogs: TaskLogEntry[] = [];

  Object.values(room.activeTasks || {}).forEach((task) => {
    const raw = task.rawSubmittedCards || [];
    let workCount = raw.filter((c) => c === 'WORK').length;
    let chillCount = raw.filter((c) => c === 'CHILL').length;
    const sabotageCount = raw.filter((c) => c === 'SABOTAGE').length;
    let morningStolen = false;

    if (task.morningChoice === 'STEAL_FOR_MORNING' && workCount > 0) {
      workCount -= 1;
      chillCount += 1;
      room.gauges.morningStash += 1;
      morningStolen = true;
    }

    room.gauges.chillCounter += chillCount;

    const netScore = workCount - sabotageCount;
    const quotaMet = netScore >= task.cardDetails.workQuota;

    if (room.phase === 1) {
      if (quotaMet) {
        const bonus = netScore - task.cardDetails.workQuota;
        room.gauges.quadraPoints += task.cardDetails.successReward + bonus;
      }
    } else if (room.phase === 2) {
      if (!quotaMet) {
        room.gauges.quadraPoints = Math.max(
          0,
          room.gauges.quadraPoints - task.cardDetails.failurePenalty
        );
      }
    } else if (room.phase === 3) {
      room.gauges.cleanupScore += Math.max(0, netScore);
    }

    task.auditedResult = {
      announcedWork: workCount,
      announcedChill: chillCount,
      announcedSabotage: sabotageCount,
      netScore,
      quotaMet,
      morningStolen,
      maxStrikesAllowed: chillCount + sabotageCount,
      strikesGivenThisTurn: 0,
    };

    room.activeTasks[task.taskId] = task;

    const board2APlayer = room.players[task.board2APlayerId];
    const assignedIds = task.assignedPlayerIds || [];

    taskLogs.push({
      taskId: task.taskId,
      title: task.cardDetails.title,
      board2APlayerId: task.board2APlayerId,
      board2AName: board2APlayer?.name || '2A',
      assignedPlayers: assignedIds.map((pid) => ({
        id: pid,
        name: room.players[pid]?.name || pid,
        hasTryhardBadge: Boolean(room.players[pid]?.hasTryhardBadge),
      })),
      workQuota: task.cardDetails.workQuota,
      announcedWork: workCount,
      announcedChill: chillCount,
      announcedSabotage: sabotageCount,
      netScore,
      quotaMet,
    });
  });

  // 3. Construction de l'entrée d'historique du tour
  let carpetLog: CarpetLogEntry | null = null;
  if (room.phase === 1) {
    const carpetPlayers = Object.values(room.players || {})
      .filter((p) => p.assignedTaskId === 'CARPET' && !p.isExcluded)
      .map((p) => ({ id: p.id, name: p.name }));

    carpetLog = {
      assignedPlayers: carpetPlayers,
      announcedWork: carpetWork,
      announcedChill: carpetChill,
      announcedSabotage: carpetSabotage,
      netProgress: carpetNetProgress,
      carpetTotalAfter: room.gauges.carpetProgress,
    };
  }

  const historyEntry: TurnLogEntry = {
    turn: room.turn,
    phase: room.phase,
    tasks: taskLogs,
    carpet: carpetLog,
    strikesIssued: [],
    quadraPointsAfter: room.gauges.quadraPoints,
  };

  const existingHistory = (room.turnHistory || []).filter((h) => h.turn !== room.turn);
  room.turnHistory = [...existingHistory, historyEntry];

  room.step = '6_TRIBUNAL';
}

// Vérifie si tous les joueurs et tous les 2A ont validé à l'étape 3 -> Audit auto
function maybeTriggerAutoAudit(room: RoomState) {
  if (room.step !== '3_THE_GRIND') return;

  const activeWorkers = Object.values(room.players || {}).filter(
    (p) => p.role !== 'BOARD_2A' && !p.isExcluded
  );
  const allWorkersSubmitted = activeWorkers.every((p) => p.hasSubmitted);

  const tasks = Object.values(room.activeTasks || {});
  const all2AChoseMorning = tasks.every(
    (t) => t.morningChoice === 'FOCUS_QUADRA' || t.morningChoice === 'STEAL_FOR_MORNING'
  );

  if (allWorkersSubmitted && all2AChoseMorning) {
    applyAuditToRoom(room);
  }
}

// 1. Créer un salon (le créateur joue comme un joueur normal)
export async function createRoom(hostId: string, hostName: string): Promise<string> {
  const roomCode = Math.random().toString(36).substring(2, 6).toUpperCase();
  const initialRoom: RoomState = {
    roomCode,
    createdAt: Date.now(),
    hostId,
    status: 'LOBBY',
    phase: 1,
    turn: 1,
    step: '1_DISPATCH',
    gauges: calculateInitialGauges(7, 1),
    decks: createDualDecks(),
    players: {
      [hostId]: {
        id: hostId,
        name: hostName,
        role: 'TRUE_APPLICANT',
        isExcluded: false,
        strikes: 0,
        assignedTaskId: null,
        hasTryhardBadge: false,
        hand: [],
        playedCards: [],
        hasSubmitted: false,
      },
    },
    activeTasks: {},
    carpetPlayedCards: [],
    carpetAuditedResult: null,
    turnHistory: [],
  };

  await set(ref(db, `rooms/${roomCode}`), initialRoom);
  return roomCode;
}

// 2. Rejoindre un salon (uniquement en LOBBY ; en cours de partie on renvoie le statut pour reconnexion)
export async function joinRoom(
  roomCode: string,
  playerId: string,
  playerName: string
): Promise<{ joined: boolean; roomStatus: RoomState['status'] }> {
  const code = roomCode.trim().toUpperCase();
  const roomRef = ref(db, `rooms/${code}`);
  const snap = await get(roomRef);

  if (!snap.exists()) throw new Error('ROOM_NOT_FOUND');

  const room: RoomState = snap.val();

  if (room.status !== 'LOBBY') {
    return { joined: false, roomStatus: room.status };
  }

  const playerRef = ref(db, `rooms/${code}/players/${playerId}`);
  const newPlayer: Player = {
    id: playerId,
    name: playerName,
    role: 'TRUE_APPLICANT',
    isExcluded: false,
    strikes: 0,
    assignedTaskId: null,
    hasTryhardBadge: false,
    hand: [],
    playedCards: [],
    hasSubmitted: false,
  };
  await set(playerRef, newPlayer);
  return { joined: true, roomStatus: 'LOBBY' };
}

// 3. Lancer la partie (TOUS les joueurs du salon reçoivent un rôle jouable)
export async function startGame(roomCode: string) {
  const roomRef = ref(db, `rooms/${roomCode}`);
  const snap = await get(roomRef);
  if (!snap.exists()) throw new Error('ROOM_NOT_FOUND');
  const room: RoomState = snap.val();

  const allPlayers = Object.values(room.players || {});
  if (allPlayers.length < GAME_CONFIG.RULES.minPlayersToStart) {
    throw new Error('MIN_PLAYERS');
  }

  const roles = getRoleDistribution(allPlayers.length);

  let slackerCount = 0;
  const board2APlayers: Player[] = [];

  allPlayers.forEach((player, idx) => {
    player.role = roles[idx];
    player.strikes = 0;
    player.isExcluded = false;
    player.assignedTaskId = null;
    player.hasTryhardBadge = false;
    player.hand = [];
    player.playedCards = [];
    player.hasSubmitted = false;
    if (player.role === 'SLACKER') slackerCount++;
    if (player.role === 'BOARD_2A') board2APlayers.push(player);
    room.players[player.id] = player;
  });

  room.gauges = calculateInitialGauges(allPlayers.length, slackerCount);
  room.status = 'IN_PROGRESS';
  room.phase = 1;
  room.turn = 1;
  room.step = '1_DISPATCH';
  room.decks = createDualDecks();
  room.activeTasks = drawTurnTasks(1, board2APlayers);
  room.carpetPlayedCards = [];
  room.carpetAuditedResult = null;
  room.turnHistory = [];

  await set(roomRef, room);
}

// 4. Étape 1 : Affecter un joueur à une tâche (ou Moquette) et gérer l'unique badge ⭐ par 2A
export async function assignPlayerAndBadge(
  roomCode: string,
  playerId: string,
  targetTaskId: string | 'CARPET' | null,
  giveTryhardBadge: boolean = false
) {
  const roomRef = ref(db, `rooms/${roomCode}`);

  await runTransaction(roomRef, (room: RoomState | null) => {
    if (!room || room.step !== '1_DISPATCH' || !room.players?.[playerId]) return room;

    // Retirer le joueur de son ancienne tâche et réinitialiser les validations modifiées
    Object.values(room.activeTasks || {}).forEach((t) => {
      const wasInTask = (t.assignedPlayerIds || []).includes(playerId);
      if (wasInTask) {
        t.assignedPlayerIds = (t.assignedPlayerIds || []).filter((id) => id !== playerId);
        t.dispatchConfirmed = false;
      }
      if (t.taskId === targetTaskId) {
        t.dispatchConfirmed = false;
      }
      room.activeTasks[t.taskId] = t;
    });

    // 1 seul badge ⭐ par tâche
    if (
      giveTryhardBadge &&
      targetTaskId &&
      targetTaskId !== 'CARPET' &&
      room.activeTasks?.[targetTaskId]
    ) {
      const teamIds = room.activeTasks[targetTaskId].assignedPlayerIds || [];
      teamIds.forEach((id) => {
        if (room.players[id]) room.players[id].hasTryhardBadge = false;
      });
    }

    room.players[playerId].assignedTaskId = targetTaskId;
    room.players[playerId].hasTryhardBadge =
      targetTaskId && targetTaskId !== 'CARPET' ? giveTryhardBadge : false;

    if (targetTaskId && targetTaskId !== 'CARPET' && room.activeTasks?.[targetTaskId]) {
      const currentList = room.activeTasks[targetTaskId].assignedPlayerIds || [];
      if (!currentList.includes(playerId)) {
        currentList.push(playerId);
      }
      room.activeTasks[targetTaskId].assignedPlayerIds = currentList;
    }

    return room;
  });
}

// 5. Validation de son équipe par un 2A -> Passage auto à 3_THE_GRIND dès que tout est prêt
export async function toggleDispatchConfirm(roomCode: string, taskId: string, confirmed: boolean) {
  const roomRef = ref(db, `rooms/${roomCode}`);

  await runTransaction(roomRef, (room: RoomState | null) => {
    if (!room || room.step !== '1_DISPATCH' || !room.activeTasks?.[taskId]) return room;

    room.activeTasks[taskId].dispatchConfirmed = confirmed;

    // Vérifier si tous les joueurs actifs sont assignés ET tous les 2A ont validé
    const activeWorkers = Object.values(room.players || {}).filter(
      (p) => p.role !== 'BOARD_2A' && !p.isExcluded
    );
    const allWorkersAssigned = activeWorkers.every((p) => Boolean(p.assignedTaskId));
    const allTasksConfirmed = Object.values(room.activeTasks || {}).every(
      (t) => t.dispatchConfirmed === true
    );

    if (allWorkersAssigned && allTasksConfirmed) {
      applyDealCardsToRoom(room);
    }

    return room;
  });
}

// Fallback manuel si besoin (dev / déblocage)
export async function dealCardsForGrind(roomCode: string) {
  const roomRef = ref(db, `rooms/${roomCode}`);
  await runTransaction(roomRef, (room: RoomState | null) => {
    if (!room || room.step !== '1_DISPATCH') return room;
    applyDealCardsToRoom(room);
    return room;
  });
}

// 6. Soumettre ses cartes Action (Joueurs) -> Audit auto si dernier à jouer
export async function submitActionCards(
  roomCode: string,
  playerId: string,
  playedCards: ActionCardType[],
  discardedCard: ActionCardType
) {
  const roomRef = ref(db, `rooms/${roomCode}`);
  const preSnap = await get(roomRef);
  if (!preSnap.exists()) throw new Error('Room not found');
  const preRoom: RoomState = preSnap.val();
  const prePlayer = preRoom.players?.[playerId];

  if (!prePlayer) throw new Error('Player not found');
  if (prePlayer.hasSubmitted) return;

  const check = canPlaySelection(prePlayer.role, prePlayer.hand || [], playedCards);
  if (!check.valid) throw new Error(check.reason);

  await runTransaction(roomRef, (room: RoomState | null) => {
    if (!room || room.step !== '3_THE_GRIND') return room;
    const player = room.players?.[playerId];
    if (!player || player.hasSubmitted) return room;

    player.playedCards = playedCards;
    player.hand = [];
    player.hasSubmitted = true;
    room.players[playerId] = player;

    // Remise des cartes (jouées + défaussée) dans la défausse propre à sa faction
    if (!room.decks) room.decks = createDualDecks();
    const targetDeck =
      player.role === 'TRUE_APPLICANT' ? room.decks.applicant : room.decks.infiltrator;
    const discardPile = targetDeck.discardPile || [];
    targetDeck.discardPile = [...discardPile, discardedCard, ...playedCards];

    // Ajout au tas de la tâche ou de la moquette
    if (player.assignedTaskId === 'CARPET') {
      const carpetCards = room.carpetPlayedCards || [];
      room.carpetPlayedCards = [...carpetCards, ...playedCards];
    } else if (player.assignedTaskId && room.activeTasks?.[player.assignedTaskId]) {
      const raw = room.activeTasks[player.assignedTaskId].rawSubmittedCards || [];
      room.activeTasks[player.assignedTaskId].rawSubmittedCards = [...raw, ...playedCards];
    }

    maybeTriggerAutoAudit(room);
    return room;
  });
}

// 7. Choix secret Morning Cut par un 2A -> Audit auto si tout le monde est prêt
export async function submitMorningChoice(
  roomCode: string,
  taskId: string,
  choice: MorningChoice
) {
  const roomRef = ref(db, `rooms/${roomCode}`);

  await runTransaction(roomRef, (room: RoomState | null) => {
    if (!room || room.step !== '3_THE_GRIND' || !room.activeTasks?.[taskId]) return room;

    room.activeTasks[taskId].morningChoice = choice;
    maybeTriggerAutoAudit(room);
    return room;
  });
}

// 8. Fallback d'Audit manuel (ex: mode dev)
export async function executeSoubeyranAudit(roomCode: string) {
  const roomRef = ref(db, `rooms/${roomCode}`);
  await runTransaction(roomRef, (room: RoomState | null) => {
    if (!room || room.step !== '3_THE_GRIND') return room;
    applyAuditToRoom(room);
    return room;
  });
}

// 9. Étape 6 (The Tribunal) : Donner un Strike + enregistrer dans turnHistory
export async function issueStrike(roomCode: string, taskId: string, targetPlayerId: string) {
  const roomRef = ref(db, `rooms/${roomCode}`);
  let validationError: string | null = null;

  await runTransaction(roomRef, (room: RoomState | null) => {
    if (!room || room.step !== '6_TRIBUNAL') return room;

    const task = room.activeTasks?.[taskId];
    const target = room.players?.[targetPlayerId];

    if (!task || !task.auditedResult || !target) {
      validationError = 'INVALID_TASK_OR_PLAYER';
      return;
    }
    if (!(task.assignedPlayerIds || []).includes(targetPlayerId)) {
      validationError = 'PLAYER_NOT_IN_TEAM';
      return;
    }
    if (target.isExcluded) {
      validationError = 'PLAYER_ALREADY_EXCLUDED';
      return;
    }
    if (task.auditedResult.strikesGivenThisTurn >= task.auditedResult.maxStrikesAllowed) {
      validationError = 'MAX_STRIKES_REACHED';
      return;
    }

    target.strikes += 1;
    task.auditedResult.strikesGivenThisTurn += 1;

    let resultedInExclusion = false;
    let revealedInnocent = false;

    if (target.strikes >= GAME_CONFIG.RULES.strikesForExclusion && !target.isExcluded) {
      target.isExcluded = true;
      resultedInExclusion = true;
      if (target.role === 'TRUE_APPLICANT') {
        revealedInnocent = true;
        room.gauges.quadraPoints = Math.max(
          0,
          room.gauges.quadraPoints - GAME_CONFIG.RULES.innocentExclusionPenalty
        );
      }
    }

    room.players[targetPlayerId] = target;
    room.activeTasks[taskId] = task;

    // Mise à jour de l'entrée du tour courant dans turnHistory
    const history = room.turnHistory || [];
    const currentEntryIndex = history.findIndex((h) => h.turn === room.turn);
    if (currentEntryIndex !== -1) {
      const entry = history[currentEntryIndex];
      const existingStrikes = entry.strikesIssued || [];
      entry.strikesIssued = [
        ...existingStrikes,
        {
          targetPlayerId: target.id,
          targetPlayerName: target.name,
          issuedBy2AName: room.players[task.board2APlayerId]?.name || '2A',
          taskTitle: task.cardDetails.title,
          resultedInExclusion,
          revealedInnocent,
        },
      ];
      entry.quadraPointsAfter = room.gauges.quadraPoints;
      history[currentEntryIndex] = entry;
      room.turnHistory = history;
    }

    return room;
  });

  if (validationError) {
    throw new Error(validationError);
  }
}

// 10. Passer au tour suivant une fois le Tribunal terminé
export async function nextTurn(roomCode: string) {
  const roomRef = ref(db, `rooms/${roomCode}`);

  await runTransaction(roomRef, (room: RoomState | null) => {
    if (!room || room.step !== '6_TRIBUNAL') return room;

    const { phase1EndTurn, phase2EndTurn, totalTurns } = GAME_CONFIG.TURNS;

    if (room.turn === phase1EndTurn) {
      if (room.gauges.carpetProgress < room.gauges.carpetTarget) {
        room.gauges.quadraPoints = Math.max(
          0,
          room.gauges.quadraPoints - GAME_CONFIG.RULES.carpetFailurePenalty
        );
      }
      if (room.gauges.quadraPoints < room.gauges.quadraTarget) {
        room.status = 'FINISHED';
        room.step = 'GAME_OVER';
        return room;
      }
    }

    if (room.phase === 2 && room.gauges.quadraPoints <= 0) {
      room.status = 'FINISHED';
      room.step = 'GAME_OVER';
      return room;
    }

    if (room.turn >= totalTurns) {
      room.status = 'FINISHED';
      room.step = 'GAME_OVER';
      return room;
    }

    room.turn += 1;
    room.phase = room.turn <= phase1EndTurn ? 1 : room.turn <= phase2EndTurn ? 2 : 3;
    room.step = '1_DISPATCH';
    room.carpetPlayedCards = [];
    room.carpetAuditedResult = null;

    const board2APlayers: Player[] = [];
    Object.values(room.players || {}).forEach((p) => {
      p.assignedTaskId = null;
      p.hasTryhardBadge = false;
      p.hand = [];
      p.playedCards = [];
      p.hasSubmitted = false;
      if (p.role === 'BOARD_2A' && !p.isExcluded) {
        board2APlayers.push(p);
      }
      room.players[p.id] = p;
    });

    room.activeTasks = drawTurnTasks(room.phase, board2APlayers);
    return room;
  });
}
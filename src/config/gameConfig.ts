// src/config/gameConfig.ts

export const GAME_CONFIG = {
  // Actif automatiquement avec "npm run dev", désactivé en production
  SHOW_DEV_TOOLS: process.env.NODE_ENV === 'development',

  // 1. MODE TEST : Passez "enabled" à true pour forcer le nombre exact de rôles
  FORCE_CUSTOM_ROLES: {
    enabled: false,
    board2A: 2,
    slackers: 1,
    spies: 1,
  },

  // 2. DEUX PIOCHES SÉPARÉES (Asymétrie des mains)
  DECKS: {
    // Paquet Prétendants : 75% WORK, 25% CHILL, 0% SABOTAGE (40 cartes)
    applicant: {
      workCards: 30,
      chillCards: 10,
      sabotageCards: 0,
    },
    // Paquet Infiltrés (Slackers & Espions) : 20% WORK, 40% CHILL, 40% SABOTAGE (40 cartes)
    infiltrator: {
      workCards: 8,
      chillCards: 16,
      sabotageCards: 16,
    },
  },

  // 3. QUOTAS ET MULTIPLICATEURS DES 4 JAUGES
  GAUGES: {
    quadraStartPerPlayer: 0.5,
    quadraTargetPerPlayer: 2.0,
    fixedQuadraStart: null as number | null,
    fixedQuadraTarget: null as number | null,

    chillTargetPerSlacker: 2.75,
    fixedChillTarget: null as number | null,

    morningPlayersPerCardRequired: 4,
    fixedMorningTarget: null as number | null,

    carpetPlayersPerWorkRequired: 2,
    fixedCarpetTarget: null as number | null,
  },

  // 4. RÈGLES MÉCANIQUES ET PÉNALITÉS
  RULES: {
    normalHandDraw: 2,
    tryhardHandDraw: 3,
    strikesForExclusion: 2,
    innocentExclusionPenalty: 3,
    carpetFailurePenalty: 5,
    minPlayersToStart: 6,
    botFillCount: 7,
  },

  // 5. DURÉE DES PHASES (9 tours au total)
  TURNS: {
    phase1EndTurn: 5,
    phase2EndTurn: 8,
    totalTurns: 9,
  },
};
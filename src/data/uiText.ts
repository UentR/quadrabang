// src/data/uiText.ts
import { Lang } from './rulesContent';
import { GamePhase, Role, TurnStep } from '../types/game';

/** Remplace les placeholders {clé} dans un texte */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return Object.entries(vars).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, String(value)),
    template
  );
}

export interface UITranslation {
  common: {
    unassigned: string;
    carpetTitle: string;
    loadingApp: string;
    loadingRoom: string;
    roomNotFound: string;
    backHome: string;
    close: string;
    hostTag: string;
    excludedTag: string;
    nobody: string;
  };
  errors: Record<string, string>;
  home: {
    activeInProgress: string;
    activeLobby: string;
    resumeTitle: string;
    connectedAs: string;
    forgetSession: string;
    resumeBtn: string;
    badge: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    createBtn: string;
    orDivider: string;
    codePlaceholder: string;
    joinBtn: string;
    rulesBtn: string;
    errEnterName: string;
    errEnterNameLobby: string;
    errEnterCode: string;
    errRoomNotFound: string;
    errCreateFailed: string;
    errJoinFailed: string;
  };
  recovery: {
    roomBadge: string;
    title: string;
    description: string;
    roleBoard2A: string;
    rolePlayer: string;
  };
  mobileTabs: {
    game: string;
    gauges: string;
    history: string;
  };
  header: {
    turnLabel: string;
    phases: Record<GamePhase, string>;
    steps: Record<TurnStep, string>;
    recoveryTitle: string;
    rulesBtn: string;
    assignmentsLabel: string;
    playersUnit: string;
    teamsConfirmedLabel: string;
    cardsReceivedLabel: string;
    morningCutLabel: string;
    devViewAs: string;
  };
  lobby: {
    title: string;
    subtitle: string;
    copyLink: string;
    copied: string;
    compositionTitle: string;
    roles: {
      board2A: string;
      applicants: string;
      slackers: string;
      spies: string;
    };
    sixPlayersTip: string;
    fillBotsBtn: string;
    startBtn: string;
    waitingMorePlayers: string;
    waitingForHost: string;
  };
  auditBanner: {
    badge: string;
    title: string;
    loading: string;
    finishBtn: string;
    nextTurnBtn: string;
    hrErrorTitle: string;
    hrErrorBody: string;
    leaderPrefix: string;
    validBadge: string;
    failBadge: string;
    teamPrefix: string;
    netLabel: string;
    carpetTotal: string;
    tribunalOpen: string;
    strikesRemaining: string;
    noStrikesRemaining: string;
  };
  history: {
    title: string;
    publicAudit: string;
    empty: string;
    turnPhase: string;
    quadraLabel: string;
    netLabel: string;
    leaderPrefix: string;
    carpetProgress: string;
    strikesTitle: string;
    sanctionedBy: string;
    excludedInnocent: string;
    excludedOnly: string;
  };
  sidebar: {
    gaugesTitle: string;
    quadraLabel: string;
    carpetLabel: string;
    cleanupLabel: string;
    morningSecretLabel: string;
    playersTitle: string;
    tooltipMorningDone: string;
    tooltipMorningWait: string;
    tooltipCardsDone: string;
    tooltipCardsWait: string;
  };
  board2A: {
    noTask: string;
    roleBadge: string;
    quotaBadge: string;
    recommended: string;
    phase1Reward: string;
    phase2Penalty: string;
    phase3Info: string;
    myTeamTitle: string;
    maxBadgeHint: string;
    emptyTeam: string;
    removeStar: string;
    giveStar: string;
    recruitTitle: string;
    addToTeam: string;
    sendCarpet: string;
    unassignedWarning: string;
    allAssignedReady: string;
    other2AsPrefix: string;
    readyTag: string;
    inProgressTag: string;
    confirmedBtn: string;
    confirmBtn: string;
    morningTitle: string;
    morningSubtitle: string;
    focusTitle: string;
    focusDesc: string;
    stealTitle: string;
    stealDesc: string;
    choiceSaved: string;
    choiceFocusLabel: string;
    choiceStealLabel: string;
    tribunalTitle: string;
    tribunalDesc: string;
    strikesLeft: string;
    noTeamMembers: string;
    currentStrikes: string;
    strikeBtn: string;
  };
  applicant: {
    secretIdentity: string;
    showRole: string;
    hideRole: string;
    roleHiddenHint: string;
    roles: Record<
      Exclude<Role, 'BOARD_2A'>,
      { label: string; deckInfo: string; goal: string }
    >;
    excludedTitle: string;
    excludedDesc: string;
    assignmentTitle: string;
    tryhardBadge: string;
    leaderQuota: string;
    carpetDesc: string;
    waitingAssignment: string;
    submittedTitle: string;
    submittedDesc: string;
    chooseCardsTitle: string;
    discardHint: string;
    workObligationHint: string;
    selectedTag: string;
    clickToChoose: string;
    sending: string;
    submitBtn: string;
    openMissionsTitle: string;
    quotaPrefix: string;
    leaderPrefix: string;
    teamPrefix: string;
    forming: string;
  };
  gameOver: {
    verdictLabel: string;
    spiesWinHeadline: string;
    quadraFailedSub: string;
    nightCrashedSub: string;
    cleanupFailedSub: string;
    slackersWinHeadline: string;
    slackersWinSub: string;
    totalWinHeadline: string;
    applicantsOnlyHeadline: string;
    totalWinSub: string;
    applicantsOnlySub: string;
    gaugeQuadra: string;
    gaugeCarpet: string;
    gaugeChill: string;
    gaugeMorning: string;
    rolesRevealTitle: string;
    roleNames: Record<Role, string>;
  };
}

export const UI_TEXT: Record<Lang, UITranslation> = {
  fr: {
    common: {
      unassigned: 'Non assigné',
      carpetTitle: '🧹 Moquette Eiffel & Bouygues',
      loadingApp: 'Chargement de Quadrabang...',
      loadingRoom: 'Chargement du salon {code}...',
      roomNotFound: 'Salon {code} introuvable.',
      backHome: '← Retour à l’accueil',
      close: 'Fermer ✕',
      hostTag: 'Host',
      excludedTag: 'Exclu',
      nobody: 'Personne',
    },
    errors: {
      ROOM_NOT_FOUND: 'Ce salon est introuvable.',
      MIN_PLAYERS: 'Il faut au moins {min} joueurs pour lancer la partie.',
      WORK_REQUIRED: 'En tant que Vrai Prétendant, vous DEVEZ jouer une carte WORK si vous en avez une !',
      INVALID_TASK_OR_PLAYER: 'Tâche ou joueur invalide.',
      PLAYER_NOT_IN_TEAM: 'Ce joueur ne fait pas partie de votre équipe !',
      PLAYER_ALREADY_EXCLUDED: 'Ce joueur est déjà exclu.',
      MAX_STRIKES_REACHED: 'Règle Anti-Spam : nombre maximum de Strikes atteint pour cette mission !',
      INVALID_SELECTION: 'Sélection de cartes invalide.',
    },
    home: {
      activeInProgress: 'Partie en cours • Tour {turn}',
      activeLobby: 'Salon en attente (Lobby)',
      resumeTitle: 'Reprendre la partie en cours (Salon {code})',
      connectedAs: 'Connecté en tant que',
      forgetSession: 'Oublier cette session',
      resumeBtn: 'Reprendre ma partie →',
      badge: 'Auto-Modéré • 6–20 Joueurs',
      title: 'QUADRABANG',
      subtitle: 'Behind the Scenes',
      nameLabel: 'Votre Prénom / Pseudo',
      namePlaceholder: 'Ex: Thomas',
      createBtn: 'Créer un salon (Je joue aussi)',
      orDivider: 'ou rejoindre / reconnecter',
      codePlaceholder: 'CODE SALON (4 LETTRES)',
      joinBtn: 'Rejoindre le salon / Récupérer mon profil',
      rulesBtn: '📖 Guide complet des règles (FR / EN)',
      errEnterName: 'Veuillez entrer votre prénom ou pseudo.',
      errEnterNameLobby: 'Veuillez entrer votre prénom ou pseudo pour rejoindre le Lobby.',
      errEnterCode: 'Veuillez entrer un code de salon à 4 lettres.',
      errRoomNotFound: 'Salon "{code}" introuvable.',
      errCreateFailed: 'Impossible de créer le salon.',
      errJoinFailed: 'Impossible de rejoindre le salon.',
    },
    recovery: {
      roomBadge: 'SALON {code}',
      title: 'Récupérer mon profil joueur',
      description:
        'Vous avez fermé ou rafraîchi votre onglet ? Sélectionnez votre prénom ci-dessous pour reprendre votre place dans la partie.',
      roleBoard2A: 'Bureau 2A',
      rolePlayer: 'Joueur',
    },
    mobileTabs: {
      game: '🎮 Jeu',
      gauges: '📊 Jauges',
      history: '📜 Historique ({count})',
    },
    header: {
      turnLabel: 'Tour {turn}/{total}',
      phases: {
        1: 'Phase 1 — Le Montage (Lun–Ven)',
        2: 'Phase 2 — La Nuit du Quadra (Ven 23h–Sam 5h)',
        3: 'Phase 3 — Le Démontage (Sam 5h–13h)',
      },
      steps: {
        '1_DISPATCH': 'Étape 1 : Équipes & ⭐ Badge',
        '3_THE_GRIND': 'Étape 2 : Cartes & Morning Cut',
        '6_TRIBUNAL': 'Étape 3 : Audit de Soubeyran & Tribunal',
        GAME_OVER: 'Verdict Final (Samedi 14h)',
      },
      recoveryTitle: 'Changer de profil / reconnexion',
      rulesBtn: '📖 Règles',
      assignmentsLabel: 'Assignations :',
      playersUnit: 'joueurs',
      teamsConfirmedLabel: 'Équipes validées par les 2A :',
      cardsReceivedLabel: 'Cartes reçues :',
      morningCutLabel: 'Morning Cut des 2A :',
      devViewAs: 'DEV • Voir comme :',
    },
    lobby: {
      title: 'Lobby — Joueurs ({count}/20)',
      subtitle: 'Tout le monde joue : Soubeyran est géré automatiquement par l’application.',
      copyLink: '📋 Copier le lien ({code})',
      copied: '✅ Lien copié !',
      compositionTitle: 'Composition pour {count} joueur(s)',
      roles: {
        board2A: 'Bureau 2A',
        applicants: 'Vrais Prétendants',
        slackers: 'Slackers',
        spies: 'Espions Télécom',
      },
      sixPlayersTip: 'Conseil : dès 6 joueurs, la partie passe à 2 équipes 2A simultanées.',
      fillBotsBtn: '+ Remplir jusqu’à {count} joueurs (Dev)',
      startBtn: '🚀 Lancer la partie',
      waitingMorePlayers: 'En attente de {missing} joueur(s)...',
      waitingForHost: 'En attente que {host} lance la partie...',
    },
    auditBanner: {
      badge: '📢 Audit Officiel de Soubeyran — Tour {turn}',
      title: 'Résultats officiels de l’Administration',
      loading: 'Chargement...',
      finishBtn: '🏁 Terminer & Voir le Verdict →',
      nextTurnBtn: '⏭️ Fin du Tribunal → Tour suivant',
      hrErrorTitle: '⚠️ ERREUR RH :',
      hrErrorBody: '{names} était un Vrai Prétendant ! Malus immédiat de -3 pts sur la Jauge Quadra.',
      leaderPrefix: '2A : {name}',
      validBadge: '✅ VALIDÉE',
      failBadge: '❌ ÉCHEC',
      teamPrefix: 'Équipe : {names}',
      netLabel: 'Net : {score} / {quota}',
      carpetTotal: '+{progress} pts (Total : {current}/{target})',
      tribunalOpen: '💬 Tribunal ouvert : débattez maintenant !',
      strikesRemaining:
        'Les 2A peuvent encore distribuer jusqu’à {count} Strike(s) avant de passer au tour suivant.',
      noStrikesRemaining: 'Aucun Strike disponible ou tous les Strikes ont été distribués.',
    },
    history: {
      title: '📜 Historique des tours ({count})',
      publicAudit: 'Audit public',
      empty:
        'Aucun tour audité pour l’instant. Les équipes, badges ⭐, résultats et Strikes apparaîtront ici dès le Tour 1.',
      turnPhase: 'Tour {turn} • Phase {phase}',
      quadraLabel: 'Quadra : {pts} pts',
      netLabel: 'Net {score}/{quota}',
      leaderPrefix: '2A : {name}',
      carpetProgress: '+{progress} (Total {total})',
      strikesTitle: '⚖️ Strikes au Tribunal',
      sanctionedBy: '{target} sanctionné par {by}',
      excludedInnocent: '[EXCLU — VRAI PRÉTENDANT -3 PTS]',
      excludedOnly: '[EXCLU]',
    },
    sidebar: {
      gaugesTitle: '📊 Jauges de l’Administration',
      quadraLabel: 'Jauge Quadra (Ven. 23h)',
      carpetLabel: '🧹 Moquette Eiffel & Bouygues',
      cleanupLabel: '🧼 Démontage (Sam. 13h)',
      morningSecretLabel: '🤫 Réserve Morning (2A)',
      playersTitle: '👥 Joueurs ({count})',
      tooltipMorningDone: 'Morning Cut validé',
      tooltipMorningWait: 'En attente du Morning Cut',
      tooltipCardsDone: 'Cartes envoyées',
      tooltipCardsWait: 'En attente des cartes',
    },
    board2A: {
      noTask: 'Aucune mission active assignée ce tour-ci.',
      roleBadge: '👔 BUREAU 2A — MA MISSION',
      quotaBadge: 'Quota : {quota} WORK net',
      recommended: 'Équipe conseillée : {count} joueur(s)',
      phase1Reward: 'Récompense : +{reward} pts (+1/WORK bonus)',
      phase2Penalty: 'Malus en cas d’échec : -{penalty} pts',
      phase3Info: 'Chaque WORK net compte pour le Démontage !',
      myTeamTitle: '1. Mon équipe ({count})',
      maxBadgeHint: '1 badge ⭐ max',
      emptyTeam: 'Recrutez des étudiants depuis la liste de droite.',
      removeStar: '⭐ Retirer',
      giveStar: '☆ Donner ⭐',
      recruitTitle: '2. Recruter ou envoyer à la Moquette',
      addToTeam: '+ Mon équipe',
      sendCarpet: '🧹 Moquette',
      unassignedWarning: '⚠️ Il reste {count} joueur(s) sans affectation.',
      allAssignedReady:
        '✅ Tous les joueurs sont assignés ! Validez votre équipe pour distribuer les cartes.',
      other2AsPrefix: 'Autres 2A :',
      readyTag: '✅ Prêt',
      inProgressTag: '⏳ En cours',
      confirmedBtn: '✅ Équipe validée (Cliquer pour modifier)',
      confirmBtn: '🔒 Valider mon équipe & badge ⭐',
      morningTitle: '🤫 The Morning Cut — Choix secret du 2A',
      morningSubtitle:
        'Dès que tous les joueurs auront soumis leurs cartes ET tous les 2A leur choix Morning, Soubeyran lancera automatiquement l’Audit.',
      focusTitle: '🛡️ Focus Quadra',
      focusDesc: 'Ne vole rien. Le tas de votre équipe est audité tel quel.',
      stealTitle: '🍾 Steal for Morning',
      stealDesc:
        'Transforme 1 WORK de votre équipe en +1 Morning et fait annoncer +1 CHILL (monte aussi les Slackers).',
      choiceSaved: '✅ Choix enregistré ({choice}). En attente des autres joueurs...',
      choiceFocusLabel: 'Focus Quadra',
      choiceStealLabel: 'Steal for Morning',
      tribunalTitle: '⚖️ Tribunal — Sanctionner mon équipe',
      tribunalDesc:
        'Règle Anti-Spam : vous pouvez donner au maximum {max} Strike(s) ce tour-ci (CHILL + SABOTAGE annoncés).',
      strikesLeft: 'Strikes restants : {count}',
      noTeamMembers: 'Aucun joueur dans votre équipe ce tour.',
      currentStrikes: 'Strikes actuels : {count}/2',
      strikeBtn: '⚠️ +1 Strike',
    },
    applicant: {
      secretIdentity: 'Identité Secrète',
      showRole: '👁️ Afficher mon rôle',
      hideRole: '🙈 Masquer',
      roleHiddenHint: 'Rôle masqué (cliquez sur « Afficher » pour vérifier).',
      roles: {
        TRUE_APPLICANT: {
          label: 'VRAI PRÉTENDANT',
          deckInfo: 'Paquet Prétendants (75% WORK / 25% CHILL)',
          goal: 'Faites réussir le Quadra et le Rangement. OBLIGATION de jouer WORK si vous en avez en main.',
        },
        SLACKER: {
          label: 'SLACKER (PLANQUÉ)',
          deckInfo: 'Paquet Infiltrés (20% WORK / 40% CHILL / 40% SABOTAGE)',
          goal: 'Faites réussir le Quadra tout en posant un maximum de CHILL sans vous faire exclure (2 Strikes).',
        },
        TELECOM_SPY: {
          label: 'ESPION DE TÉLÉCOM',
          deckInfo: 'Paquet Infiltrés (20% WORK / 40% CHILL / 40% SABOTAGE)',
          goal: 'Sabotez la soirée : annulation vendredi 23h, jauge à 0 la nuit, ou échec du Rangement.',
        },
      },
      excludedTitle: '🚫 Vous avez été exclu (2 Strikes)',
      excludedDesc:
        'Vous ne participez plus aux tâches, mais vous pouvez continuer à suivre les débats et consulter l’historique.',
      assignmentTitle: 'Votre affectation ce tour',
      tryhardBadge: '⭐ Teacher’s Pet (Pioche 3, joue 2)',
      leaderQuota: 'Chef 2A : {leader} • Quota : {quota} WORK net',
      carpetDesc:
        'Quête annexe de Phase 1 : faites avancer le moquetage avant la fin du Tour 5 (-5 pts sinon).',
      waitingAssignment:
        '⏳ En attente que le Bureau 2A vous affecte à une équipe ({status}).',
      submittedTitle: '✅ Carte(s) envoyée(s) à Soubeyran !',
      submittedDesc:
        'En attente des autres joueurs et du Morning Cut des 2A... L’Audit s’affichera automatiquement.',
      chooseCardsTitle: '🃏 Choisissez {count} carte(s) à jouer',
      discardHint: 'La carte non sélectionnée sera défaussée secrètement.',
      workObligationHint: '(Rappel : vous devez jouer WORK si vous en avez.)',
      selectedTag: '✓ Sélectionnée',
      clickToChoose: 'Cliquer pour choisir',
      sending: 'Envoi...',
      submitBtn: 'Valider et envoyer ({selected}/{required})',
      openMissionsTitle: 'Missions ouvertes ce tour',
      quotaPrefix: 'Quota {quota}',
      leaderPrefix: '2A : {name}',
      teamPrefix: 'Équipe : {names}',
      forming: 'En formation...',
    },
    gameOver: {
      verdictLabel: 'Samedi 14h — Verdict de Soubeyran',
      spiesWinHeadline: '🕵️ VICTOIRE DES ESPIONS DE TÉLÉCOM !',
      quadraFailedSub:
        'La Jauge Quadra n’a pas atteint l’objectif vendredi à 23h. La soirée est annulée !',
      nightCrashedSub:
        'La Jauge Quadra est tombée à 0 pendant la nuit. Fermeture administrative immédiate !',
      cleanupFailedSub:
        'Le démontage de samedi matin a échoué. L’Administration invalide l’événement !',
      slackersWinHeadline: '🛋️ VICTOIRE DES SLACKERS NON EXCLUS !',
      slackersWinSub:
        'Le Quadrabang a réussi, mais le compteur secret CHILL ({current}/{target}) a été atteint !',
      totalWinHeadline: '🎉 VICTOIRE TOTALE : PRÉTENDANTS + BUREAU 2A !',
      applicantsOnlyHeadline:
        '🎉 VICTOIRE DES VRAIS PRÉTENDANTS (Mais pas de Morning pour les 2A !)',
      totalWinSub:
        'Le Quadrabang, le Rangement ET le Morning ({current}/{target}) sont validés !',
      applicantsOnlySub:
        'Le Quadrabang est un succès, mais le Bureau 2A n’a réuni que {current}/{target} pour le Morning.',
      gaugeQuadra: 'Jauge Quadra',
      gaugeCarpet: 'Moquette',
      gaugeChill: 'Compteur Chill (Secret)',
      gaugeMorning: 'Réserve Morning (Secret)',
      rolesRevealTitle: '🎭 Révélation des rôles',
      roleNames: {
        BOARD_2A: 'Bureau 2A',
        TRUE_APPLICANT: 'Vrai Prétendant',
        SLACKER: 'Slacker',
        TELECOM_SPY: 'Espion de Télécom',
      },
    },
  },

  en: {
    common: {
      unassigned: 'Unassigned',
      carpetTitle: '🧹 Eiffel & Bouygues Carpet',
      loadingApp: 'Loading Quadrabang...',
      loadingRoom: 'Loading room {code}...',
      roomNotFound: 'Room {code} not found.',
      backHome: '← Back to Home',
      close: 'Close ✕',
      hostTag: 'Host',
      excludedTag: 'Excluded',
      nobody: 'Nobody',
    },
    errors: {
      ROOM_NOT_FOUND: 'This room does not exist.',
      MIN_PLAYERS: 'You need at least {min} players to start the game.',
      WORK_REQUIRED: 'As a True Applicant, you MUST play a WORK card if you hold one!',
      INVALID_TASK_OR_PLAYER: 'Invalid task or player.',
      PLAYER_NOT_IN_TEAM: 'This player is not in your team!',
      PLAYER_ALREADY_EXCLUDED: 'This player is already excluded.',
      MAX_STRIKES_REACHED: 'Anti-Spam Rule: Maximum Strikes reached for this task pile!',
      INVALID_SELECTION: 'Invalid card selection.',
    },
    home: {
      activeInProgress: 'Game in progress • Turn {turn}',
      activeLobby: 'Room waiting (Lobby)',
      resumeTitle: 'Resume ongoing game (Room {code})',
      connectedAs: 'Signed in as',
      forgetSession: 'Forget this session',
      resumeBtn: 'Resume my game →',
      badge: 'Auto-Moderated • 6–20 Players',
      title: 'QUADRABANG',
      subtitle: 'Behind the Scenes',
      nameLabel: 'Your Name / Nickname',
      namePlaceholder: 'Ex: Thomas',
      createBtn: 'Create Room (I play too)',
      orDivider: 'or join / reconnect',
      codePlaceholder: '4-LETTER ROOM CODE',
      joinBtn: 'Join Room / Recover My Profile',
      rulesBtn: '📖 Full Illustrated Rules (FR / EN)',
      errEnterName: 'Please enter your name or nickname.',
      errEnterNameLobby: 'Please enter your name to join the Lobby.',
      errEnterCode: 'Please enter a 4-letter room code.',
      errRoomNotFound: 'Room "{code}" not found.',
      errCreateFailed: 'Unable to create room.',
      errJoinFailed: 'Unable to join room.',
    },
    recovery: {
      roomBadge: 'ROOM {code}',
      title: 'Recover My Player Profile',
      description:
        'Closed or refreshed your tab by mistake? Select your name below to jump right back into the game.',
      roleBoard2A: '2A Board',
      rolePlayer: 'Player',
    },
    mobileTabs: {
      game: '🎮 Game',
      gauges: '📊 Gauges',
      history: '📜 History ({count})',
    },
    header: {
      turnLabel: 'Turn {turn}/{total}',
      phases: {
        1: 'Phase 1 — The Build-Up (Mon–Fri)',
        2: 'Phase 2 — The Quadra Night (Fri 23h–Sat 5h)',
        3: 'Phase 3 — Hangover Cleanup (Sat 5h–13h)',
      },
      steps: {
        '1_DISPATCH': 'Step 1: Teams & ⭐ Badge',
        '3_THE_GRIND': 'Step 2: Cards & Morning Cut',
        '6_TRIBUNAL': 'Step 3: Soubeyran’s Audit & Tribunal',
        GAME_OVER: 'Final Verdict (Saturday 14h)',
      },
      recoveryTitle: 'Switch profile / reconnect',
      rulesBtn: '📖 Rules',
      assignmentsLabel: 'Assignments:',
      playersUnit: 'players',
      teamsConfirmedLabel: '2A Teams confirmed:',
      cardsReceivedLabel: 'Cards submitted:',
      morningCutLabel: '2A Morning Cut:',
      devViewAs: 'DEV • View as:',
    },
    lobby: {
      title: 'Lobby — Players ({count}/20)',
      subtitle: 'Everyone plays: Soubeyran is automatically moderated by the app.',
      copyLink: '📋 Copy Invite Link ({code})',
      copied: '✅ Link copied!',
      compositionTitle: 'Role split for {count} player(s)',
      roles: {
        board2A: '2A Board',
        applicants: 'True Applicants',
        slackers: 'Slackers',
        spies: 'Telecom Spies',
      },
      sixPlayersTip: 'Tip: Starting at 6 players, the game runs 2 parallel 2A teams.',
      fillBotsBtn: '+ Fill up to {count} players (Dev)',
      startBtn: '🚀 Start Game',
      waitingMorePlayers: 'Waiting for {missing} more player(s)...',
      waitingForHost: 'Waiting for {host} to start the game...',
    },
    auditBanner: {
      badge: '📢 Soubeyran’s Official Audit — Turn {turn}',
      title: 'Official Administration Results',
      loading: 'Loading...',
      finishBtn: '🏁 Finish & See Verdict →',
      nextTurnBtn: '⏭️ End Tribunal → Next Turn',
      hrErrorTitle: '⚠️ HR PENALTY:',
      hrErrorBody: '{names} was a True Applicant! Immediate -3 pts penalty on the Quadra Gauge.',
      leaderPrefix: '2A: {name}',
      validBadge: '✅ SUCCESS',
      failBadge: '❌ FAILED',
      teamPrefix: 'Team: {names}',
      netLabel: 'Net: {score} / {quota}',
      carpetTotal: '+{progress} pts (Total: {current}/{target})',
      tribunalOpen: '💬 Tribunal is open: debate in English!',
      strikesRemaining:
        '2As may still issue up to {count} Strike(s) before moving to the next turn.',
      noStrikesRemaining: 'No Strikes available or all Strikes have been issued.',
    },
    history: {
      title: '📜 Turn History ({count})',
      publicAudit: 'Public log',
      empty:
        'No audited turns yet. Teams, ⭐ badges, results, and Strikes will appear here starting Turn 1.',
      turnPhase: 'Turn {turn} • Phase {phase}',
      quadraLabel: 'Quadra: {pts} pts',
      netLabel: 'Net {score}/{quota}',
      leaderPrefix: '2A: {name}',
      carpetProgress: '+{progress} (Total {total})',
      strikesTitle: '⚖️ Tribunal Strikes',
      sanctionedBy: '{target} struck by {by}',
      excludedInnocent: '[EXCLUDED — TRUE APPLICANT -3 PTS]',
      excludedOnly: '[EXCLUDED]',
    },
    sidebar: {
      gaugesTitle: '📊 Administration Gauges',
      quadraLabel: 'Quadra Gauge (Fri 23h)',
      carpetLabel: '🧹 Eiffel & Bouygues Carpet',
      cleanupLabel: '🧼 Cleanup (Sat 13h)',
      morningSecretLabel: '🤫 Morning Stash (2A)',
      playersTitle: '👥 Players ({count})',
      tooltipMorningDone: 'Morning Cut locked',
      tooltipMorningWait: 'Waiting for Morning Cut',
      tooltipCardsDone: 'Cards submitted',
      tooltipCardsWait: 'Waiting for cards',
    },
    board2A: {
      noTask: 'No active mission assigned this turn.',
      roleBadge: '👔 2A BOARD — MY MISSION',
      quotaBadge: 'Quota: {quota} net WORK',
      recommended: 'Recommended team: {count} player(s)',
      phase1Reward: 'Reward: +{reward} pts (+1/extra WORK)',
      phase2Penalty: 'Failure penalty: -{penalty} pts',
      phase3Info: 'Every net WORK counts toward Cleanup!',
      myTeamTitle: '1. My Team ({count})',
      maxBadgeHint: 'Max 1 ⭐ badge',
      emptyTeam: 'Recruit students from the list on the right.',
      removeStar: '⭐ Remove',
      giveStar: '☆ Give ⭐',
      recruitTitle: '2. Recruit or Send to Carpet',
      addToTeam: '+ My Team',
      sendCarpet: '🧹 Carpet',
      unassignedWarning: '⚠️ {count} player(s) still unassigned.',
      allAssignedReady:
        '✅ All players are assigned! Confirm your team to deal the cards.',
      other2AsPrefix: 'Other 2As:',
      readyTag: '✅ Ready',
      inProgressTag: '⏳ Picking',
      confirmedBtn: '✅ Team Confirmed (Click to edit)',
      confirmBtn: '🔒 Confirm My Team & ⭐ Badge',
      morningTitle: '🤫 The Morning Cut — 2A Secret Choice',
      morningSubtitle:
        'Once all players submit their cards AND all 2As lock their Morning choice, Soubeyran automatically runs the Audit.',
      focusTitle: '🛡️ Focus Quadra',
      focusDesc: 'Steal nothing. Your team’s pile is audited untouched.',
      stealTitle: '🍾 Steal for Morning',
      stealDesc:
        'Converts 1 WORK from your pile into +1 Morning and announces +1 CHILL (also helps Slackers).',
      choiceSaved: '✅ Choice locked ({choice}). Waiting for other players...',
      choiceFocusLabel: 'Focus Quadra',
      choiceStealLabel: 'Steal for Morning',
      tribunalTitle: '⚖️ Tribunal — Sanction My Team',
      tribunalDesc:
        'Anti-Spam Rule: you may issue at most {max} Strike(s) this turn (announced CHILL + SABOTAGE).',
      strikesLeft: 'Strikes left: {count}',
      noTeamMembers: 'No players were on your team this turn.',
      currentStrikes: 'Current Strikes: {count}/2',
      strikeBtn: '⚠️ +1 Strike',
    },
    applicant: {
      secretIdentity: 'Secret Identity',
      showRole: '👁️ Reveal My Role',
      hideRole: '🙈 Hide',
      roleHiddenHint: 'Role hidden (click "Reveal" to check).',
      roles: {
        TRUE_APPLICANT: {
          label: 'TRUE APPLICANT',
          deckInfo: 'Applicant Deck (75% WORK / 25% CHILL)',
          goal: 'Make the Quadra and Cleanup succeed. You MUST play WORK if you hold one.',
        },
        SLACKER: {
          label: 'SLACKER',
          deckInfo: 'Infiltrator Deck (20% WORK / 40% CHILL / 40% SABOTAGE)',
          goal: 'Have the Quadra succeed while slipping in enough CHILL cards without getting excluded (2 Strikes).',
        },
        TELECOM_SPY: {
          label: 'TELECOM SPY',
          deckInfo: 'Infiltrator Deck (20% WORK / 40% CHILL / 40% SABOTAGE)',
          goal: 'Crash the event: Friday 23h cancelation, 0 pts during the night, or failing Saturday Cleanup.',
        },
      },
      excludedTitle: '🚫 You Have Been Excluded (2 Strikes)',
      excludedDesc:
        'You no longer play cards, but you can keep following the debate and checking the Turn History.',
      assignmentTitle: 'Your Assignment This Turn',
      tryhardBadge: '⭐ Teacher’s Pet (Draw 3, Play 2)',
      leaderQuota: '2A Leader: {leader} • Quota: {quota} net WORK',
      carpetDesc:
        'Phase 1 Side-Quest: finish the Carpet before the end of Turn 5 (-5 pts penalty otherwise).',
      waitingAssignment: '⏳ Waiting for the 2A Board to assign you ({status}).',
      submittedTitle: '✅ Card(s) Sent to Soubeyran!',
      submittedDesc:
        'Waiting for other players and the 2A Morning Cut... The Audit will appear automatically.',
      chooseCardsTitle: '🃏 Pick {count} card(s) to play',
      discardHint: 'The unselected card will be secretly discarded.',
      workObligationHint: '(Reminder: you MUST play WORK if you hold one.)',
      selectedTag: '✓ Selected',
      clickToChoose: 'Click to select',
      sending: 'Sending...',
      submitBtn: 'Lock In & Submit ({selected}/{required})',
      openMissionsTitle: 'Active Missions This Turn',
      quotaPrefix: 'Quota {quota}',
      leaderPrefix: '2A: {name}',
      teamPrefix: 'Team: {names}',
      forming: 'Forming...',
    },
    gameOver: {
      verdictLabel: 'Saturday 14h — Soubeyran’s Verdict',
      spiesWinHeadline: '🕵️ TELECOM SPIES VICTORY!',
      quadraFailedSub:
        'The Quadra Gauge missed its Friday 23h target. The party is canceled!',
      nightCrashedSub:
        'The Quadra Gauge dropped to 0 during the night. Instant administrative shutdown!',
      cleanupFailedSub:
        'Saturday morning Cleanup failed. Administration invalidates the event!',
      slackersWinHeadline: '🛋️ NON-EXCLUDED SLACKERS VICTORY!',
      slackersWinSub:
        'The Quadrabang succeeded, but the hidden CHILL counter ({current}/{target}) was reached!',
      totalWinHeadline: '🎉 TOTAL VICTORY: APPLICANTS + 2A BOARD!',
      applicantsOnlyHeadline:
        '🎉 TRUE APPLICANTS VICTORY (No Morning Party for 2As!)',
      totalWinSub:
        'The Quadrabang, Cleanup, AND the Morning Stash ({current}/{target}) all succeeded!',
      applicantsOnlySub:
        'The Quadrabang succeeded, but the 2A Board only stashed {current}/{target} for the Morning.',
      gaugeQuadra: 'Quadra Gauge',
      gaugeCarpet: 'Carpet Progress',
      gaugeChill: 'Chill Counter (Hidden)',
      gaugeMorning: 'Morning Stash (Hidden)',
      rolesRevealTitle: '🎭 Role Reveal',
      roleNames: {
        BOARD_2A: '2A Board',
        TRUE_APPLICANT: 'True Applicant',
        SLACKER: 'Slacker',
        TELECOM_SPY: 'Telecom Spy',
      },
    },
  },
};
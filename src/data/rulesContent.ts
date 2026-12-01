// src/data/rulesContent.ts

export type Lang = 'fr' | 'en';

// Ratios des 2 pioches (facile à ajuster si votre équilibrage évolue)
export const DECK_PREVIEW = {
  applicant: { work: 75, chill: 25, sabotage: 0 },
  infiltrator: { work: 20, chill: 40, sabotage: 40 },
};

// Répartition des rôles (2A dès 6-7 joueurs, alignée sur votre retour de playtest)
export function getPreviewRoleCounts(playerCount: number) {
  let board2A = 2;
  let slackers = 1;
  let spies = 1;

  if (playerCount <= 7) {
    board2A = 2; slackers = 1; spies = 1;
  } else if (playerCount <= 9) {
    board2A = 2; slackers = 2; spies = 1;
  } else if (playerCount <= 11) {
    board2A = 2; slackers = 2; spies = 2;
  } else if (playerCount <= 14) {
    board2A = 3; slackers = 3; spies = 2;
  } else if (playerCount <= 17) {
    board2A = 3; slackers = 3; spies = 3;
  } else {
    board2A = 4; slackers = 4; spies = 3;
  }

  const trueApplicants = Math.max(1, playerCount - (board2A + slackers + spies));
  return { board2A, trueApplicants, slackers, spies };
}

export interface RulesTranslation {
  nav: {
    backHome: string;
    anchors: { id: string; label: string }[];
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    pitch: string;
    highlights: { value: string; label: string }[];
  };
  factions: {
    title: string;
    subtitle: string;
    items: {
      id: 'board2A' | 'applicant' | 'slacker' | 'spy';
      name: string;
      visibility: string;
      colorClass: string;
      badgeClass: string;
      goal: string;
      mechanics: string[];
      alert?: string;
    }[];
  };
  cards: {
    title: string;
    subtitle: string;
    actionCards: {
      type: 'WORK' | 'CHILL' | 'SABOTAGE';
      score: string;
      desc: string;
    }[];
    decksTitle: string;
    applicantDeckTitle: string;
    applicantDeckDesc: string;
    infiltratorDeckTitle: string;
    infiltratorDeckDesc: string;
    badgeTitle: string;
    badgeNormal: string;
    badgeStar: string;
  };
  turn: {
    title: string;
    subtitle: string;
    steps: {
      number: string;
      title: string;
      summary: string;
      bullets: string[];
    }[];
    auditExampleTitle: string;
    auditExampleCaption: string;
  };
  phases: {
    title: string;
    subtitle: string;
    gaugesTitle: string;
    items: {
      phase: string;
      timing: string;
      title: string;
      accentClass: string;
      rules: string[];
    }[];
    verdictTitle: string;
    verdictText: string;
  };
  simulator: {
    title: string;
    subtitle: string;
    playersLabel: string;
    rolesTitle: string;
    gaugesTitle: string;
    roleLabels: {
      board2A: string;
      trueApplicants: string;
      slackers: string;
      spies: string;
    };
    gaugeLabels: {
      quadra: string;
      quadraSub: string;
      carpet: string;
      carpetSub: string;
      chill: string;
      chillSub: string;
      morning: string;
      morningSub: string;
    };
    pdfButton: string;
  };
  modal: {
    title: string;
    close: string;
    cardsTitle: string;
    obligation: string;
    strikesTitle: string;
    strikesText: string;
    morningTitle: string;
    morningText: string;
    phasesTitle: string;
    phasesItems: string[];
    fullGuideButton: string;
  };
}

export const RULES_CONTENT: Record<Lang, RulesTranslation> = {
  fr: {
    nav: {
      backHome: 'Accueil',
      anchors: [
        { id: 'concept', label: 'Concept' },
        { id: 'factions', label: 'Factions' },
        { id: 'cards', label: 'Cartes & Paquets' },
        { id: 'turn', label: 'Tour de jeu' },
        { id: 'phases', label: '3 Phases' },
        { id: 'simulator', label: 'Seuils (6–20j)' },
      ],
    },
    hero: {
      badge: 'CentraleSupélec • Déduction Sociale & Bluff',
      title: 'QUADRABANG',
      subtitle: 'Behind the Scenes — Guide Officiel',
      pitch:
        'Préparez la plus grande soirée du campus du lundi matin jusqu’au Morning du samedi 14h. Tout le monde joue : l’application joue le rôle de Soubeyran (l’Administration) pour arbitrer, mélanger et auditer chaque tour.',
      highlights: [
        { value: '6 – 20 Joueurs', label: '4 factions asymétriques' },
        { value: '9 Tours • 3 Phases', label: 'Montage, Nuit, Démontage' },
        { value: '100 % Automatisé', label: 'Soubeyran est géré par l’app' },
      ],
    },
    factions: {
      title: '1. Les 4 Factions & Conditions de Victoire',
      subtitle:
        'Seul le Bureau 2A est connu de tous dès le début. Tous les autres rôles restent secrets jusqu’au verdict final.',
      items: [
        {
          id: 'board2A',
          name: 'Bureau 2A (Organisateurs)',
          visibility: 'RÔLE PUBLIC',
          colorClass: 'border-emerald-700/80 bg-emerald-950/20',
          badgeClass: 'bg-emerald-900/80 text-emerald-200',
          goal: 'Faire réussir le Quadrabang ET détourner assez de travail en secret pour débloquer le Morning de samedi 14h.',
          mechanics: [
            'Chaque 2A dirige 1 mission par tour, compose son équipe et remet 1 badge ⭐ Teacher’s Pet.',
            'En secret, choisit à chaque tour de sécuriser le Quadra ou de voler 1 carte WORK pour la réserve Morning.',
            'Sanctionne les suspects de son équipe au Tribunal grâce aux Strikes.',
          ],
        },
        {
          id: 'applicant',
          name: 'Vrais Prétendants',
          visibility: 'RÔLE SECRET',
          colorClass: 'border-sky-700/80 bg-sky-950/20',
          badgeClass: 'bg-sky-900/80 text-sky-200',
          goal: 'Valider la soirée vendredi 23h, survivre à la nuit sans tomber à 0 pt et réussir le démontage samedi 13h.',
          mechanics: [
            'Piochent dans le paquet Prétendants (majorité de cartes WORK) pour faire avancer les missions et la Moquette.',
            'Doivent démasquer les Slackers et les Espions tout en gardant un œil sur les 2A trop gourmands.',
          ],
          alert: 'RÈGLE D’OBLIGATION : Si vous avez au moins une carte WORK en main, vous DEVEZ en jouer une.',
        },
        {
          id: 'slacker',
          name: 'Slackers (Planqués)',
          visibility: 'RÔLE SECRET',
          colorClass: 'border-amber-700/80 bg-amber-950/20',
          badgeClass: 'bg-amber-900/80 text-amber-200',
          goal: 'Que le Quadrabang ET le rangement réussissent, tout en atteignant le quota secret de cartes CHILL sans se faire exclure.',
          mechanics: [
            'Piochent dans le paquet Infiltrés pour accéder facilement aux cartes CHILL tout en pouvant poser WORK pour se couvrir.',
            'Profitent même des cartes CHILL générées par les vols Morning des 2A !',
            'Un Slacker exclu (2 Strikes) perd individuellement même si le quota Chill est atteint.',
          ],
        },
        {
          id: 'spy',
          name: 'Espions de Télécom',
          visibility: 'RÔLE SECRET',
          colorClass: 'border-red-700/80 bg-red-950/20',
          badgeClass: 'bg-red-900/80 text-red-200',
          goal: 'Faire capoter l’événement : annulation vendredi 23h, jauge Quadra à 0 pendant la nuit, ou échec du démontage samedi 13h.',
          mechanics: [
            'Piochent dans le paquet Infiltrés pour jouer des cartes SABOTAGE (-1) aux moments critiques.',
            'Chaque carte SABOTAGE annule une carte WORK dans le tas de la mission.',
          ],
        },
      ],
    },
    cards: {
      title: '2. Les Cartes Action & Les Deux Paquets',
      subtitle:
        'Les cartes sont jouées face cachée. Deux pioches séparées garantissent des mains adaptées à chaque camp tout en préservant l’alibi de la malchance.',
      actionCards: [
        { type: 'WORK', score: '+1', desc: 'Fait progresser la mission, la Moquette ou le Rangement.' },
        { type: 'CHILL', score: '0', desc: 'N’aide pas la mission, mais fait grimper le compteur secret des Slackers.' },
        { type: 'SABOTAGE', score: '-1', desc: 'Annule 1 carte WORK dans le tas de la mission.' },
      ],
      decksTitle: 'Répartition des 2 pioches séparées',
      applicantDeckTitle: 'Paquet Prétendants (Vrais Prétendants)',
      applicantDeckDesc: 'Quasi garanti d’avoir un WORK en main : l’alibi "je n’avais que du Chill" devient rare et suspect.',
      infiltratorDeckTitle: 'Paquet Infiltrés (Slackers & Espions)',
      infiltratorDeckDesc: 'Fournit de vraies munitions de Chill et Sabotage, avec 20 % de Work pour brouiller les pistes.',
      badgeTitle: 'Le Badge ⭐ Teacher’s Pet (1 par 2A et par tour)',
      badgeNormal: 'Joueur standard : pioche 2 cartes → joue 1 carte face cachée (défausse l’autre).',
      badgeStar: 'Porteur du badge ⭐ : pioche 3 cartes → joue 2 cartes face cachée (double son impact !).',
    },
    turn: {
      title: '3. Déroulement d’un Tour (5 Étapes)',
      subtitle: 'Chaque tour suit exactement la même boucle, rythmée automatiquement par l’application.',
      steps: [
        {
          number: '01',
          title: 'Dispatch & Badge ⭐ (Bureau 2A)',
          summary: 'L’app révèle 1 mission par 2A. Les 2A débattent à voix haute et composent leurs équipes.',
          bullets: [
            'Tous les joueurs actifs doivent être affectés soit à une mission, soit au chantier Moquette (Phase 1).',
            'Chaque 2A attribue son badge ⭐ Teacher’s Pet à un membre de confiance de son équipe.',
          ],
        },
        {
          number: '02',
          title: 'The Grind (Choix secret des cartes)',
          summary: 'Chaque joueur reçoit ses cartes sur son écran et soumet sa sélection face cachée.',
          bullets: [
            'Main normale : 1 carte jouée. Badge ⭐ : 2 cartes jouées.',
            'L’application vérifie automatiquement l’obligation de jouer WORK pour les Vrais Prétendants.',
          ],
        },
        {
          number: '03',
          title: 'The Morning Cut (Le dilemme secret des 2A)',
          summary: 'En parallèle, chaque 2A choisit secrètement son intention sur le tas de son équipe.',
          bullets: [
            'Focus Quadra : le tas de la mission est audité tel quel.',
            'Steal for Morning : si au moins 1 WORK est présent, il est détourné (+1 Réserve Morning) et remplacé par 1 CHILL annoncé (+1 Compteur Slackers !).',
          ],
        },
        {
          number: '04',
          title: 'L’Audit automatique de Soubeyran',
          summary: 'Dès que tout le monde a validé, l’app mélange chaque tas séparément et publie le résultat officiel.',
          bullets: [
            'Score net d’une mission = (WORK annoncés) − (SABOTAGE annoncés).',
            'Le vol Morning d’un 2A est totalement indétectable : les joueurs voient simplement apparaître un CHILL dans le tas !',
          ],
        },
        {
          number: '05',
          title: 'Le Tribunal, les Strikes & le Journal d’Audit',
          summary: 'Débattez, accusez, défendez-vous ! Les 2A peuvent sanctionner les suspects de leur propre équipe.',
          bullets: [
            'Règle Anti-Spam : un 2A peut distribuer au maximum autant de Strikes qu’il y a eu de CHILL + SABOTAGE annoncés dans son tas.',
            'Exclusion à 2 Strikes : le joueur est viré de la prépa. Attention : si c’était un Vrai Prétendant, la jauge Quadra subit un malus RH de -3 pts !',
            'Journal d’Audit : consultez l’historique de tous les tours passés pour croiser les équipes et repérer les récidivistes.',
          ],
        },
      ],
      auditExampleTitle: 'Exemple concret : comment un 2A sème la paranoïa',
      auditExampleCaption:
        'Résultat : la mission échoue et toute la table soupçonne qu’il y a à la fois un Slacker ET un Espion dans l’équipe, alors que c’est le 2A qui a détourné le Work pour le Morning !',
    },
    phases: {
      title: '4. Les 4 Jauges & Les 3 Phases (9 Tours)',
      subtitle: 'La partie retrace chronologiquement toute la semaine du Quadrabang.',
      gaugesTitle: 'Les 4 Jauges suivies par Soubeyran',
      items: [
        {
          phase: 'PHASE 1 • TOURS 1 À 5',
          timing: 'Lundi matin → Vendredi 23h',
          title: 'The Build-Up (Le Montage)',
          accentClass: 'border-indigo-700/80',
          rules: [
            'Mission réussie (Score net ≥ Quota) : +2 pts Quadra + 1 pt bonus par WORK net au-dessus du quota.',
            'Quête annexe Moquette (Eiffel & Bouygues) : doit être terminée avant la fin du Tour 5, sinon -5 pts sur la jauge Quadra vendredi à 23h.',
            'Check vendredi 23h : si la jauge Quadra n’atteint pas l’objectif, la soirée est annulée (Victoire Espions).',
          ],
        },
        {
          phase: 'PHASE 2 • TOURS 6 À 8',
          timing: 'Vendredi 23h → Samedi 5h',
          title: 'The Quadra Night (La Soirée)',
          accentClass: 'border-amber-700/80',
          rules: [
            'Les missions deviennent des Crises (faux tickets d’anciens ADR, rush Krookhs, panne son…).',
            'Crise gérée = 0 pt gagné (vous sauvez la soirée). Crise ratée = -2 à -5 pts sur la jauge Quadra.',
            'Si la jauge Quadra tombe à 0 pendant la nuit, fermeture administrative immédiate (Victoire Espions).',
          ],
        },
        {
          phase: 'PHASE 3 • TOUR 9',
          timing: 'Samedi 5h → Samedi 13h',
          title: 'The Hangover Cleanup (Le Démontage)',
          accentClass: 'border-emerald-700/80',
          rules: [
            'Dernier effort collectif pour rendre les bâtiments Eiffel et Bouygues impeccables avant 13h.',
            'Le score net total de ce tour doit être au moins égal au nombre de joueurs encore actifs.',
            'Si le rangement échoue, l’Administration invalide l’événement : les Espions volent la victoire.',
          ],
        },
      ],
      verdictTitle: 'Samedi 14h — Le Verdict du Morning',
      verdictText:
        'Si le Quadra et le Rangement ont réussi : si le compteur CHILL a atteint son seuil, les Slackers non exclus volent la victoire ! Sinon, les Vrais Prétendants gagnent — et le Bureau 2A partage la victoire uniquement si sa réserve secrète Morning a atteint son objectif.',
    },
    simulator: {
      title: '5. Simulateur de Seuils (6 à 20 Joueurs)',
      subtitle:
        'Sélectionnez le nombre de joueurs autour de la table pour voir immédiatement la répartition des rôles et les 4 objectifs calculés par le moteur du jeu.',
      playersLabel: 'Nombre de joueurs dans la partie :',
      rolesTitle: 'Répartition des rôles',
      gaugesTitle: 'Objectifs des 4 jauges',
      roleLabels: {
        board2A: 'Bureau 2A (Public)',
        trueApplicants: 'Vrais Prétendants',
        slackers: 'Slackers (Planqués)',
        spies: 'Espions Télécom',
      },
      gaugeLabels: {
        quadra: 'Jauge Quadra (Publique)',
        quadraSub: 'Départ → Objectif Ven. 23h',
        carpet: 'Moquette Eiffel & Bouygues (Publique)',
        carpetSub: 'WORK net requis avant Tour 5',
        chill: 'Compteur Chill (Secret Slackers)',
        chillSub: 'CHILL annoncés pour gagner',
        morning: 'Réserve Morning (Secret 2A)',
        morningSub: 'WORK détournés pour le Morning',
      },
      pdfButton: 'Télécharger le livret PDF complet (optionnel)',
    },
    modal: {
      title: 'Mémo Rapide — En Partie',
      close: 'Fermer',
      cardsTitle: 'Cartes & Obligation',
      obligation: 'Vrais Prétendants : OBLIGATION de jouer WORK si vous en avez en main.',
      strikesTitle: 'Tribunal & Strikes',
      strikesText: 'Max Strikes = Chill + Sabotage annoncés dans le tas. 2 Strikes = Exclusion (-3 pts si Vrai Prétendant).',
      morningTitle: 'Morning Cut (2A)',
      morningText: 'Steal for Morning convertit 1 WORK du tas en 1 CHILL annoncé (+1 Morning et +1 compteur Slackers).',
      phasesTitle: 'Rappel des 3 Phases',
      phasesItems: [
        'Tours 1–5 (Montage) : Quota atteint = +2 pts (+1/Work bonus). Finir la Moquette sinon -5 pts.',
        'Tours 6–8 (Nuit) : Crises = 0 pt si gérées, malus si ratées. Défaite à 0 pt.',
        'Tour 9 (Rangement) : Score net ≥ nombre de joueurs actifs avant 14h.',
      ],
      fullGuideButton: 'Ouvrir le guide complet illustré (EN/FR)',
    },
  },

  en: {
    nav: {
      backHome: 'Home',
      anchors: [
        { id: 'concept', label: 'Overview' },
        { id: 'factions', label: 'Factions' },
        { id: 'cards', label: 'Cards & Decks' },
        { id: 'turn', label: 'Turn Loop' },
        { id: 'phases', label: '3 Phases' },
        { id: 'simulator', label: 'Scaling (6–20p)' },
      ],
    },
    hero: {
      badge: 'CentraleSupélec • Social Deduction & Bluff',
      title: 'QUADRABANG',
      subtitle: 'Behind the Scenes — Official Rules',
      pitch:
        'Organize the biggest student party on campus from Monday morning setup to Saturday 14h Morning party. Everyone plays: the app acts as Soubeyran (Administration) to shuffle, audit, and announce every turn.',
      highlights: [
        { value: '6 – 20 Players', label: '4 asymmetric factions' },
        { value: '9 Turns • 3 Phases', label: 'Build-Up, Night, Cleanup' },
        { value: 'Auto-Moderated', label: 'Soubeyran is handled by the app' },
      ],
    },
    factions: {
      title: '1. The 4 Factions & Win Conditions',
      subtitle:
        'Only the 2A Board is public from the start. Every other role stays hidden until the Saturday 14h verdict.',
      items: [
        {
          id: 'board2A',
          name: '2A Board (Organizers)',
          visibility: 'PUBLIC ROLE',
          colorClass: 'border-emerald-700/80 bg-emerald-950/20',
          badgeClass: 'bg-emerald-900/80 text-emerald-200',
          goal: 'Make the Quadrabang succeed AND secretly siphon enough Work to unlock Saturday’s Morning party.',
          mechanics: [
            'Each 2A leads 1 mission per turn, builds their team, and awards 1 ⭐ Teacher’s Pet badge.',
            'Secretly chooses each turn to Focus Quadra or Steal 1 WORK card for the hidden Morning Stash.',
            'Issues Strikes to suspected saboteurs or slackers on their team during the Tribunal.',
          ],
        },
        {
          id: 'applicant',
          name: 'True Applicants',
          visibility: 'SECRET ROLE',
          colorClass: 'border-sky-700/80 bg-sky-950/20',
          badgeClass: 'bg-sky-900/80 text-sky-200',
          goal: 'Validate the party on Friday 23h, survive the night above 0 pts, and pass Saturday 13h Cleanup.',
          mechanics: [
            'Draw from the Applicant Deck (heavy on WORK cards) to clear tasks and finish the Carpet side-quest.',
            'Must expose Slackers and Spies while watching out for overly greedy 2A Board members.',
          ],
          alert: 'GOLDEN RULE: If you hold at least one WORK card in hand, you MUST play one.',
        },
        {
          id: 'slacker',
          name: 'Slackers',
          visibility: 'SECRET ROLE',
          colorClass: 'border-amber-700/80 bg-amber-950/20',
          badgeClass: 'bg-amber-900/80 text-amber-200',
          goal: 'Have the Quadrabang AND Cleanup succeed while reaching the hidden CHILL threshold without getting excluded.',
          mechanics: [
            'Draw from the Infiltrator Deck for reliable CHILL cards while still being able to play WORK as cover.',
            'Even benefit from CHILL cards created when a 2A steals for the Morning!',
            'An excluded Slacker (2 Strikes) loses individually even if the Chill threshold is met.',
          ],
        },
        {
          id: 'spy',
          name: 'Telecom Spies',
          visibility: 'SECRET ROLE',
          colorClass: 'border-red-700/80 bg-red-950/20',
          badgeClass: 'bg-red-900/80 text-red-200',
          goal: 'Crash the event: cancelation on Friday 23h, Quadra Gauge hitting 0 at night, or failing Saturday Cleanup.',
          mechanics: [
            'Draw from the Infiltrator Deck to drop SABOTAGE (-1) cards at pivotal moments.',
            'Each SABOTAGE cancels out 1 WORK card in the mission pile.',
          ],
        },
      ],
    },
    cards: {
      title: '2. Action Cards & The Two Decks',
      subtitle:
        'Cards are submitted face-down. Two separate decks keep hands balanced per faction while preserving the "bad draw" bluff.',
      actionCards: [
        { type: 'WORK', score: '+1', desc: 'Advances the mission quota, Carpet side-quest, or Cleanup.' },
        { type: 'CHILL', score: '0', desc: 'Contributes nothing to the task, but feeds the hidden Slacker counter.' },
        { type: 'SABOTAGE', score: '-1', desc: 'Cancels out 1 WORK card inside the mission pile.' },
      ],
      decksTitle: 'Breakdown of the 2 separate decks',
      applicantDeckTitle: 'Applicant Deck (True Applicants)',
      applicantDeckDesc: 'Almost guarantees a WORK card in hand — claiming "I only drew Chill" becomes rare and risky.',
      infiltratorDeckTitle: 'Infiltrator Deck (Slackers & Spies)',
      infiltratorDeckDesc: 'Provides steady Chill & Sabotage ammo, with 20% Work to build trust when needed.',
      badgeTitle: 'The ⭐ Teacher’s Pet Badge (1 per 2A each turn)',
      badgeNormal: 'Standard player: draw 2 cards → play 1 face-down (discard the other).',
      badgeStar: '⭐ Badge holder: draw 3 cards → play 2 face-down (doubles their impact!).',
    },
    turn: {
      title: '3. Turn Sequence (5 Steps)',
      subtitle: 'Every turn follows the exact same loop, automatically moderated by the app.',
      steps: [
        {
          number: '01',
          title: 'Dispatch & ⭐ Badge (2A Board)',
          summary: 'The app reveals 1 task per 2A. 2As debate aloud and assign students to teams.',
          bullets: [
            'Every active student must be assigned to either a 2A mission or the Carpet side-quest (Phase 1).',
            'Each 2A gives their ⭐ Teacher’s Pet badge to one trusted teammate.',
          ],
        },
        {
          number: '02',
          title: 'The Grind (Secret Card Submission)',
          summary: 'Players draw from their faction deck on their screen and submit cards face-down.',
          bullets: [
            'Standard hand: play 1 card. ⭐ Badge holder: play 2 cards.',
            'The app automatically enforces the True Applicant obligation to play WORK when holding one.',
          ],
        },
        {
          number: '03',
          title: 'The Morning Cut (2A Secret Dilemma)',
          summary: 'At the same time, each 2A secretly locks in their choice for their team’s pile.',
          bullets: [
            'Focus Quadra: the team’s pile is audited untouched.',
            'Steal for Morning: if at least 1 WORK is in the pile, 1 WORK is siphoned (+1 Morning Stash) and announced as 1 CHILL (+1 Slacker Counter!).',
          ],
        },
        {
          number: '04',
          title: 'Soubeyran’s Automated Audit',
          summary: 'Once everyone submits, the app shuffles each pile independently and announces the official totals.',
          bullets: [
            'Mission Net Score = (Announced WORK) − (Announced SABOTAGE).',
            'A 2A’s Morning theft is invisible: the class simply sees an extra CHILL card in the pile!',
          ],
        },
        {
          number: '05',
          title: 'The Tribunal, Strikes & Audit Log',
          summary: 'Debate in English, accuse suspects, defend yourself! 2As may issue Strikes to their own team.',
          bullets: [
            'Anti-Spam Rule: a 2A can issue at most as many Strikes as the number of announced CHILL + SABOTAGE cards in their pile.',
            '2 Strikes = Exclusion: the player is kicked out. Warning: excluding an innocent True Applicant triggers a -3 pts HR penalty on the Quadra Gauge!',
            'Audit Log: open the Turn History anytime to cross-check past teams and track suspicious patterns.',
          ],
        },
      ],
      auditExampleTitle: 'Concrete example: how a 2A fuels paranoia',
      auditExampleCaption:
        'Outcome: the task fails and the whole room thinks there is BOTH a Slacker AND a Spy on the team — when in reality the 2A stole a Work card for the Morning!',
    },
    phases: {
      title: '4. The 4 Gauges & 3 Phases (9 Turns)',
      subtitle: 'The game follows the real timeline of Quadrabang week from Monday to Saturday afternoon.',
      gaugesTitle: 'The 4 Gauges tracked by Soubeyran',
      items: [
        {
          phase: 'PHASE 1 • TURNS 1 TO 5',
          timing: 'Monday morning → Friday 23h',
          title: 'The Build-Up',
          accentClass: 'border-indigo-700/80',
          rules: [
            'Task succeeded (Net Score ≥ Quota): +2 Quadra pts + 1 bonus pt per extra net WORK above quota.',
            'Eiffel & Bouygues Carpet Side-Quest: must be completed by end of Turn 5, or suffer a -5 pts Quadra penalty on Friday 23h.',
            'Friday 23h Check: if Quadra Points are below the target, the party is canceled (Telecom Spies win).',
          ],
        },
        {
          phase: 'PHASE 2 • TURNS 6 TO 8',
          timing: 'Friday 23h → Saturday 5h',
          title: 'The Quadra Night',
          accentClass: 'border-amber-700/80',
          rules: [
            'Tasks turn into Crises (former ADR fake tickets, Krookh rush, sound outage…).',
            'Crisis cleared = 0 pts gained (you survive). Crisis failed = -2 to -5 pts on the Quadra Gauge.',
            'If Quadra Points hit 0 during the night, instant administrative shutdown (Telecom Spies win).',
          ],
        },
        {
          phase: 'PHASE 3 • TURN 9',
          timing: 'Saturday 5h → Saturday 13h',
          title: 'The Hangover Cleanup',
          accentClass: 'border-emerald-700/80',
          rules: [
            'Final push to restore Eiffel and Bouygues spotless before 13h.',
            'Total Net Score on Turn 9 must equal or exceed the number of active (non-excluded) players.',
            'If Cleanup fails, Administration shuts down validation: Telecom Spies steal the win.',
          ],
        },
      ],
      verdictTitle: 'Saturday 14h — The Morning Verdict',
      verdictText:
        'If both the Quadra and Cleanup succeed: if the hidden CHILL counter reached its target, non-excluded Slackers steal the victory! Otherwise, True Applicants win — and the 2A Board shares victory only if their hidden Morning Stash reached its target.',
    },
    simulator: {
      title: '5. Interactive Scaling Simulator (6–20 Players)',
      subtitle:
        'Pick your table size to preview the exact role split and all 4 gauge targets computed directly from your game configuration.',
      playersLabel: 'Number of players in the room:',
      rolesTitle: 'Role Distribution',
      gaugesTitle: '4 Gauge Targets',
      roleLabels: {
        board2A: '2A Board (Public)',
        trueApplicants: 'True Applicants',
        slackers: 'Slackers',
        spies: 'Telecom Spies',
      },
      gaugeLabels: {
        quadra: 'Quadra Gauge (Public)',
        quadraSub: 'Start → Friday 23h Target',
        carpet: 'Eiffel & Bouygues Carpet (Public)',
        carpetSub: 'Net WORK required by Turn 5',
        chill: 'Chill Counter (Hidden Slackers)',
        chillSub: 'Announced CHILL to win',
        morning: 'Morning Stash (Hidden 2A)',
        morningSub: 'Stolen WORK for Morning party',
      },
      pdfButton: 'Download full printable PDF (optional)',
    },
    modal: {
      title: 'Quick Cheat-Sheet — In Game',
      close: 'Close',
      cardsTitle: 'Cards & Golden Rule',
      obligation: 'True Applicants: You MUST play WORK if you hold one in hand.',
      strikesTitle: 'Tribunal & Strikes',
      strikesText: 'Max Strikes = announced Chill + Sabotage in pile. 2 Strikes = Exclusion (-3 pts if True Applicant).',
      morningTitle: 'Morning Cut (2A)',
      morningText: 'Steal for Morning turns 1 WORK in pile into 1 announced CHILL (+1 Morning & +1 Slacker counter).',
      phasesTitle: '3 Phases Summary',
      phasesItems: [
        'Turns 1–5 (Build-Up): Quota met = +2 pts (+1/extra Work). Finish Carpet or -5 pts.',
        'Turns 6–8 (Night): Crises = 0 pt if cleared, penalty if failed. Loss at 0 pt.',
        'Turn 9 (Cleanup): Net Score ≥ active players before 14h.',
      ],
      fullGuideButton: 'Open full visual guide (EN/FR)',
    },
  },
};
export interface RuleEntry {
  id: string
  title: string
  titleFr: string
  ref: string
  content: string
  contentFr: string
  section: string
  tags: string[]
  pageRef?: number
}

export interface Section {
  id: string
  number: string
  title: string
  titleFr: string
  category: string
  categoryFr: string
  icon: string
  color: string
  rules: RuleEntry[]
}

export const RULES_SECTIONS: Section[] = [
  // ─── BASIC RULES ────────────────────────────────────────────────────────────
  {
    id: "core-concepts",
    number: "01",
    title: "Core Concepts",
    titleFr: "Concepts Fondamentaux",
    category: "Basic Rules",
    categoryFr: "Règles de Base",
    icon: "⚙️",
    color: "blue",
    rules: [
      {
        id: "armies",
        title: "Armies",
        titleFr: "Armées",
        ref: "01.01",
        content: "Each player commands an army made up of units of models. You control all of the models in your army. If a rule refers to the 'controlling player', it refers to the player who controls the models affected by that rule.",
        contentFr: "Chaque joueur commande une armée composée d'unités de figurines. Vous contrôlez toutes les figurines de votre armée. Si une règle mentionne le 'joueur qui contrôle', elle désigne le joueur qui contrôle les figurines affectées.",
        section: "core-concepts",
        tags: ["army", "player", "control"],
        pageRef: 8
      },
      {
        id: "units-models",
        title: "Units and Models",
        titleFr: "Unités et Figurines",
        ref: "01.02",
        content: "A unit can contain one or more models. These models move and fight together as a single group. Friendly units are those in your army. Enemy units are those in your opponent's army. When an effect applies to a unit, it applies to every model in that unit.",
        contentFr: "Une unité peut contenir une ou plusieurs figurines. Ces figurines se déplacent et combattent ensemble comme un groupe. Les unités Amies sont celles de votre armée. Les unités Ennemies sont celles de votre adversaire. Quand un effet s'applique à une unité, il s'applique à chaque figurine de l'unité.",
        section: "core-concepts",
        tags: ["unit", "model", "friendly", "enemy"],
        pageRef: 8
      },
      {
        id: "measuring-distances",
        title: "Measuring Distances",
        titleFr: "Mesurer les Distances",
        ref: "01.04",
        content: "Distances are measured in inches (\"). You can measure distances whenever you want to. Measure to or from the closest part of that model's base.",
        contentFr: "Les distances sont mesurées en pouces (\"). Vous pouvez mesurer les distances quand vous le souhaitez. Mesurez depuis la partie la plus proche du socle de la figurine.",
        section: "core-concepts",
        tags: ["measure", "distance", "inches"],
        pageRef: 9
      },
      {
        id: "dice",
        title: "Dice",
        titleFr: "Dés",
        ref: "01.05",
        content: "You need six-sided dice (D6). 2+ means a result of 2 or more. 2D6 means roll two D6 and add them. D3: roll one D6 and halve the result (round up). Unmodified 1 always fails for hit/wound/save rolls. Unmodified 6 is always a critical hit/critical wound.",
        contentFr: "Vous avez besoin de dés à six faces (D6). 2+ signifie un résultat de 2 ou plus. 2D6 signifie lancer deux D6 et les additionner. D3 : lancez un D6 et divisez le résultat par 2 (arrondir à l'entier supérieur). Un 1 non modifié est toujours un échec. Un 6 non modifié est toujours un coup critique/blessure critique.",
        section: "core-concepts",
        tags: ["dice", "D6", "D3", "roll", "critical"],
        pageRef: 9
      },
      {
        id: "leadership-rolls",
        title: "Leadership Rolls",
        titleFr: "Jets de Commandement",
        ref: "01.06",
        content: "To make a leadership roll for a unit, its controlling player rolls 2D6: if the result equals or exceeds one or more Ld characteristics in that unit, that roll succeeds.",
        contentFr: "Pour effectuer un jet de Commandement pour une unité, son joueur lance 2D6 : si le résultat est égal ou supérieur à une ou plusieurs caractéristiques Cd de l'unité, le jet réussit.",
        section: "core-concepts",
        tags: ["leadership", "Ld", "2D6"],
        pageRef: 9
      },
      {
        id: "battle-shock",
        title: "Battle-shock Rolls",
        titleFr: "Jets de Choc de Bataille",
        ref: "01.07",
        content: "Make a leadership roll. If it succeeds: unit does not become battle-shocked. If it fails: the unit is battle-shocked. While battle-shocked: OC is modified to '-', controlling player cannot use stratagems on it, it cannot start or complete actions.",
        contentFr: "Effectuez un jet de Commandement. Réussi : l'unité n'est pas Choquée. Échoué : l'unité est Choquée. Tant qu'une unité est Choquée : sa CO passe à '-', son joueur ne peut pas la cibler avec des stratagèmes, elle ne peut pas commencer ou terminer d'actions.",
        section: "core-concepts",
        tags: ["battle-shock", "morale", "OC", "shocked"],
        pageRef: 9
      }
    ]
  },
  {
    id: "datasheets",
    number: "02",
    title: "Datasheets",
    titleFr: "Fiches de Profil",
    category: "Basic Rules",
    categoryFr: "Règles de Base",
    icon: "📋",
    color: "purple",
    rules: [
      {
        id: "profiles",
        title: "Profiles (M, T, Sv, W, Ld, OC)",
        titleFr: "Profils (M, R, Sv, B, Cd, CO)",
        ref: "02.02",
        content: "M (Move): Speed of the model. T (Toughness): Resilience against harm. Sv (Save): Armour protection as a dice result (e.g. 4+). InSv (Invulnerable Save): Protection from force fields etc. W (Wounds): How much damage it can sustain. Ld (Leadership): Courage/determination (e.g. 7+). OC (Objective Control): Effectiveness at controlling objectives.",
        contentFr: "M (Mouvement) : Vitesse de déplacement. R (Résistance) : Résilience aux dégâts. Sv (Sauvegarde) : Protection de l'armure sous forme de résultat de dé (ex : 4+). InSv (Sauvegarde Invulnérable) : Protection par champs de force etc. B (Blessures) : Capacité à absorber les dégâts. Cd (Commandement) : Courage/détermination (ex : 7+). CO (Contrôle d'Objectif) : Efficacité à contrôler les objectifs.",
        section: "datasheets",
        tags: ["move", "toughness", "save", "wounds", "leadership", "OC", "profile", "characteristics"],
        pageRef: 10
      },
      {
        id: "weapons",
        title: "Weapon Characteristics",
        titleFr: "Caractéristiques des Armes",
        ref: "02.04",
        content: "Range (R): How far ranged weapons shoot. 'Melee' = melee weapon. Attacks (A): Number of attack dice. BS (Ballistic Skill): Accuracy for ranged weapons (e.g. 4+). WS (Weapon Skill): Skill for melee weapons. S (Strength): Likelihood of wounding. AP (Armour Penetration): Modifier to save roll (e.g. -1 means -1 to the save). D (Damage): Amount of damage per successful wound.",
        contentFr: "Portée (P) : Distance de tir. 'Mêlée' = arme de mêlée. Attaques (A) : Nombre de dés d'attaque. CC (Compétence de Combat) : Précision des armes de mêlée. CT (Compétence de Tir) : Précision des armes à distance. F (Force) : Probabilité de blesser. PA (Pénétration d'Armure) : Modificateur au jet de sauvegarde (ex : -1 signifie -1 à la save). D (Dégâts) : Dégâts infligés par blessure réussie.",
        section: "datasheets",
        tags: ["weapon", "range", "attacks", "BS", "WS", "strength", "AP", "damage"],
        pageRef: 10
      },
      {
        id: "keywords",
        title: "Keywords",
        titleFr: "Mots-clés",
        ref: "02.05",
        content: "Datasheets have faction keywords and other keywords. Some rules are linked to keywords (e.g. a rule applying to INFANTRY units only applies to units with the INFANTRY keyword). Singular and plural instances of the same keyword function the same way.",
        contentFr: "Les fiches de profil ont des mots-clés de faction et d'autres mots-clés. Certaines règles sont liées à des mots-clés (ex : une règle s'appliquant aux unités INFANTERIE ne s'applique qu'aux unités ayant ce mot-clé). Singulier et pluriel d'un même mot-clé fonctionnent de la même façon.",
        section: "datasheets",
        tags: ["keywords", "faction", "infantry", "vehicle", "monster"],
        pageRef: 10
      }
    ]
  },
  {
    id: "moving",
    number: "03",
    title: "Moving",
    titleFr: "Mouvement",
    category: "Basic Rules",
    categoryFr: "Règles de Base",
    icon: "🏃",
    color: "green",
    rules: [
      {
        id: "moving-units",
        title: "Moving Units",
        titleFr: "Déplacer les Unités",
        ref: "03.01",
        content: "Each time you move a unit, you can move its models one at a time, moving in straight lines and/or rotating. A model can move through friendly models and spaces its base fits through. It cannot move through enemy models or cross the edge of the battlefield.",
        contentFr: "Lorsque vous déplacez une unité, déplacez ses figurines une à une, en ligne droite et/ou en pivotant. Une figurine peut traverser des figurines amies et des espaces où son socle peut passer. Elle ne peut pas traverser des figurines ennemies ni quitter les bords du champ de bataille.",
        section: "moving",
        tags: ["movement", "move", "straight line", "base"],
        pageRef: 12
      },
      {
        id: "coherency",
        title: "Coherency",
        titleFr: "Cohésion",
        ref: "03.03",
        content: "A unit with more than one model must be in coherency at all times. A unit is in coherency when every model is within 2\" horizontally and 5\" vertically of at least one other model, AND within 9\" horizontally and 5\" vertically of every other model.",
        contentFr: "Une unité avec plus d'une figurine doit toujours être en cohésion. Une unité est en cohésion quand chaque figurine est à 2\" horizontalement et 5\" verticalement d'au moins une autre figurine, ET à 9\" horizontalement et 5\" verticalement de toutes les autres figurines.",
        section: "moving",
        tags: ["coherency", "2 inches", "9 inches", "unit formation"],
        pageRef: 14
      },
      {
        id: "engagement",
        title: "Engagement",
        titleFr: "Engagement",
        ref: "03.04",
        content: "A model's engagement range is within 2\" horizontally and 5\" vertically. While a friendly model is within engagement range of one or more enemy models, those units are engaged with each other. While a unit contains no engaged models, it is unengaged.",
        contentFr: "La portée d'engagement d'une figurine est de 2\" horizontalement et 5\" verticalement. Quand une figurine amie est à portée d'engagement d'une ou plusieurs figurines ennemies, ces unités sont engagées. Quand une unité ne contient aucune figurine engagée, elle est libre (non-engagée).",
        section: "moving",
        tags: ["engagement", "engaged", "2 inches", "melee range"],
        pageRef: 14
      }
    ]
  },
  {
    id: "making-attacks",
    number: "04",
    title: "Making Attacks",
    titleFr: "Effectuer des Attaques",
    category: "Basic Rules",
    categoryFr: "Règles de Base",
    icon: "⚔️",
    color: "red",
    rules: [
      {
        id: "select-weapons",
        title: "1. Select Weapons",
        titleFr: "1. Sélectionner les Armes",
        ref: "04.01",
        content: "For each model, select which weapons it will attack with. While SHOOTING: select one or more ranged weapons. While FIGHTING: you must select one melee weapon. Models without ranged/melee weapons cannot make those attack types.",
        contentFr: "Pour chaque figurine, choisissez avec quelles armes elle va attaquer. En TIRS : sélectionnez une ou plusieurs armes à distance. En COMBAT : vous devez sélectionner une arme de mêlée. Les figurines sans armes à distance/mêlée ne peuvent pas effectuer ces types d'attaques.",
        section: "making-attacks",
        tags: ["weapon selection", "shooting", "fighting", "melee"],
        pageRef: 16
      },
      {
        id: "select-targets",
        title: "2. Select Targets",
        titleFr: "2. Sélectionner les Cibles",
        ref: "04.02",
        content: "While SHOOTING: Select one enemy unit per weapon. Each target must be visible to the attacking model, within range, and unengaged. While FIGHTING: Select one or more engaged enemy units. You cannot select more targets than the weapon's A characteristic.",
        contentFr: "En TIRS : Sélectionnez une unité ennemie par arme. Chaque cible doit être visible pour la figurine, à portée, et non-engagée. En COMBAT : Sélectionnez une ou plusieurs unités ennemies engagées. Vous ne pouvez pas sélectionner plus de cibles que la caractéristique A de l'arme.",
        section: "making-attacks",
        tags: ["target", "visible", "range", "engaged", "shooting", "fighting"],
        pageRef: 16
      },
      {
        id: "resolve-attacks",
        title: "3. Resolve Attacks",
        titleFr: "3. Résoudre les Attaques",
        ref: "04.03",
        content: "1. Select one targeted enemy unit. 2. Gather attack dice equal to the weapon's A characteristic. Weapons making identical attacks (same BS/WS, S, AP, D) can be grouped together. 3. Resolve the attack sequence (05) for all gathered attack dice. 4. Repeat for remaining weapons/targets.",
        contentFr: "1. Sélectionnez une unité ennemie ciblée. 2. Rassemblez des dés d'attaque égaux à la caractéristique A de l'arme. Les armes faisant des attaques identiques (même CT/CC, F, PA, D) peuvent être groupées. 3. Résolvez la séquence d'attaque (05) pour tous les dés rassemblés. 4. Répétez pour les armes/cibles restantes.",
        section: "making-attacks",
        tags: ["attack dice", "identical attacks", "resolve", "sequence"],
        pageRef: 17
      }
    ]
  },
  {
    id: "attack-sequence",
    number: "05",
    title: "Attack Sequence",
    titleFr: "Séquence d'Attaque",
    category: "Basic Rules",
    categoryFr: "Règles de Base",
    icon: "🎲",
    color: "orange",
    rules: [
      {
        id: "hit-rolls",
        title: "1. Hit Rolls",
        titleFr: "1. Jets pour Toucher",
        ref: "05.01",
        content: "Roll one D6 per attack dice. Unmodified 1 = FAILS. Unmodified 6 = CRITICAL HIT. Equal to or greater than BS/WS = HIT. Any other result = FAILS. Critical hits can trigger special abilities like [LETHAL HITS].",
        contentFr: "Lancez un D6 par dé d'attaque. 1 non modifié = ÉCHEC. 6 non modifié = COUP CRITIQUE. Égal ou supérieur à la CT/CC = TOUCHE. Tout autre résultat = ÉCHEC. Les coups critiques peuvent déclencher des capacités spéciales comme [COUPS LÉTAUX].",
        section: "attack-sequence",
        tags: ["hit roll", "BS", "WS", "critical hit", "D6"],
        pageRef: 18
      },
      {
        id: "wound-rolls",
        title: "2. Wound Rolls",
        titleFr: "2. Jets pour Blesser",
        ref: "05.02",
        content: "Roll one D6 per hit. Unmodified 1 = FAILS. Unmodified 6 = CRITICAL WOUND. Strength vs Toughness table: S is 2x+ T = 2+, S > T = 3+, S = T = 4+, S < T = 5+, S is ½ or less T = 6+.",
        contentFr: "Lancez un D6 par touche. 1 non modifié = ÉCHEC. 6 non modifié = BLESSURE CRITIQUE. Tableau Force vs Résistance : F est 2x+ R = 2+, F > R = 3+, F = R = 4+, F < R = 5+, F est ½ ou moins de R = 6+.",
        section: "attack-sequence",
        tags: ["wound roll", "strength", "toughness", "critical wound", "2+", "3+", "4+", "5+", "6+"],
        pageRef: 18
      },
      {
        id: "save-rolls",
        title: "3. Save Rolls",
        titleFr: "3. Jets de Sauvegarde",
        ref: "05.03",
        content: "The opposing player makes one save roll per wound. Divide models into groups (one per CHARACTER, one per group of same W/Sv/InSv). Allocate attacks to these groups (wounded models first, non-CHARACTER groups before CHARACTER groups). Unmodified 1 always fails.",
        contentFr: "Le joueur adverse effectue un jet de sauvegarde par blessure. Divisez les figurines en groupes (un par PERSONNAGE, un par groupe de même B/Sv/InSv). Allouez les attaques à ces groupes (figurines blessées en premier, groupes non-PERSONNAGE avant les PERSONNAGES). Un 1 non modifié est toujours un échec.",
        section: "attack-sequence",
        tags: ["save roll", "armour save", "invulnerable save", "allocation", "character"],
        pageRef: 19
      },
      {
        id: "inflict-damage",
        title: "4. Inflict Damage",
        titleFr: "4. Infliger des Dégâts",
        ref: "05.04",
        content: "Resolve from lowest save result to highest. For each save result: Unmodified 1 = INFLICTS DAMAGE. If InSv applies and result ≥ InSv = FAILS (saved). If result + AP ≥ Sv = FAILS (saved). Otherwise = INFLICTS DAMAGE. Model loses wounds equal to weapon's D characteristic. If wounds reach 0 = model is destroyed.",
        contentFr: "Résolvez du résultat de sauvegarde le plus bas au plus haut. Pour chaque résultat : 1 non modifié = DÉGÂTS. Si InSv s'applique et résultat ≥ InSv = ÉCHOUÉ (sauvé). Si résultat + PA ≥ Sv = ÉCHOUÉ (sauvé). Sinon = DÉGÂTS. La figurine perd des blessures égales à D de l'arme. Si blessures = 0 → figurine détruite.",
        section: "attack-sequence",
        tags: ["damage", "wounds lost", "destroyed", "AP modifier", "invulnerable"],
        pageRef: 19
      }
    ]
  },
  {
    id: "other-concepts",
    number: "06",
    title: "Other Concepts",
    titleFr: "Autres Concepts",
    category: "Basic Rules",
    categoryFr: "Règles de Base",
    icon: "📖",
    color: "yellow",
    rules: [
      {
        id: "visibility",
        title: "Visibility",
        titleFr: "Visibilité",
        ref: "06.01",
        content: "A model can see another model if you can draw a straight line from any part of the first model to any part of the second model, without that line passing through a piece of terrain that blocks visibility or any part of a model in an intervening unit.",
        contentFr: "Une figurine peut voir une autre figurine si vous pouvez tracer une ligne droite depuis n'importe quelle partie de la première jusqu'à n'importe quelle partie de la seconde, sans que cette ligne ne traverse un élément de terrain bloquant la visibilité ou une figurine d'une unité interposée.",
        section: "other-concepts",
        tags: ["visibility", "line of sight", "LOS", "terrain", "block"],
        pageRef: 24
      },
      {
        id: "mortal-wounds",
        title: "Mortal Wounds",
        titleFr: "Blessures Mortelles",
        ref: "06.02",
        content: "Mortal wounds bypass the normal attack sequence. Each mortal wound inflicted on a model causes it to lose 1 wound. No save rolls can be made against mortal wounds (unless a rule specifically says otherwise). Excess mortal wounds can be applied to other models in the unit.",
        contentFr: "Les blessures mortelles contournent la séquence d'attaque normale. Chaque blessure mortelle infligée à une figurine lui fait perdre 1 blessure. Aucun jet de sauvegarde ne peut être effectué contre les blessures mortelles (sauf règle spécifique). Les blessures mortelles en excès peuvent être appliquées aux autres figurines de l'unité.",
        section: "other-concepts",
        tags: ["mortal wounds", "no save", "direct damage"],
        pageRef: 24
      },
      {
        id: "hazard-rolls",
        title: "Hazard Rolls",
        titleFr: "Jets de Danger",
        ref: "06.03",
        content: "When a model must make a hazard roll, roll one D6. On a 1, that model suffers 1 mortal wound. Hazard rolls are required for Desperate Escape fall-back moves.",
        contentFr: "Quand une figurine doit effectuer un jet de danger, lancez un D6. Sur un résultat de 1, cette figurine subit 1 blessure mortelle. Les jets de danger sont requis lors des replis en Fuite Désespérée.",
        section: "other-concepts",
        tags: ["hazard roll", "D6", "fall-back", "desperate escape"],
        pageRef: 24
      },
      {
        id: "cover",
        title: "Benefit of Cover",
        titleFr: "Bénéfice du Couvert",
        ref: "06.04",
        content: "Some rules give units the Benefit of Cover against attacks. When a unit has the Benefit of Cover, add 1 to armour save rolls made for models in that unit against ranged attacks. This cannot improve a save better than 3+. Invulnerable saves are unaffected.",
        contentFr: "Certaines règles accordent aux unités le Bénéfice du Couvert contre les attaques. Quand une unité a le Bénéfice du Couvert, ajoutez 1 aux jets de sauvegarde d'armure contre les attaques à distance. Cela ne peut pas améliorer une sauvegarde au-delà de 3+. Les sauvegardes invulnérables ne sont pas affectées.",
        section: "other-concepts",
        tags: ["cover", "benefit of cover", "+1 save", "ranged attacks"],
        pageRef: 24
      }
    ]
  },

  // ─── BATTLE ROUND ────────────────────────────────────────────────────────────
  {
    id: "battle-round",
    number: "07",
    title: "The Battle Round",
    titleFr: "Le Tour de Bataille",
    category: "The Battle Round",
    categoryFr: "Le Tour de Bataille",
    icon: "🔄",
    color: "indigo",
    rules: [
      {
        id: "battle-round-structure",
        title: "Battle Round Structure",
        titleFr: "Structure du Tour de Bataille",
        ref: "07.00",
        content: "Each battle round: 1. START OF BATTLE ROUND — resolve triggered rules. 2. PLAYER TURNS — both players take one turn each (same player always goes first per round). Each turn has 5 phases: Command → Movement → Shooting → Charge → Fight. 3. END OF BATTLE ROUND. A battle lasts 5 battle rounds.",
        contentFr: "Chaque tour de bataille : 1. DÉBUT DU TOUR DE BATAILLE — résolvez les règles déclenchées. 2. TOURS DES JOUEURS — les deux joueurs font chacun leur tour (le même joueur commence toujours chaque tour). Chaque tour comporte 5 phases : Commandement → Mouvement → Tirs → Charge → Combat. 3. FIN DU TOUR DE BATAILLE. Une partie dure 5 tours de bataille.",
        section: "battle-round",
        tags: ["battle round", "turn structure", "5 phases", "5 rounds"],
        pageRef: 28
      }
    ]
  },
  {
    id: "command-phase",
    number: "08",
    title: "Command Phase",
    titleFr: "Phase de Commandement",
    category: "The Battle Round",
    categoryFr: "Le Tour de Bataille",
    icon: "🏳️",
    color: "amber",
    rules: [
      {
        id: "command-phase-steps",
        title: "Command Phase Steps",
        titleFr: "Étapes de la Phase de Commandement",
        ref: "08.00",
        content: "1. START OF COMMAND PHASE. 2. GAIN CORE CP — both players gain 1 Command Point. 3. BATTLE-SHOCK — active player makes a battle-shock roll for each unit that is currently battle-shocked OR is at/below half-strength. 4. COMMAND ABILITIES. 5. END OF COMMAND PHASE.",
        contentFr: "1. DÉBUT DE PHASE DE COMMANDEMENT. 2. GAGNER DES PC — les deux joueurs gagnent 1 Point de Commandement. 3. CHOC DE BATAILLE — le joueur actif effectue un jet de choc de bataille pour chaque unité actuellement Choquée OU à/sous la moitié de ses effectifs. 4. CAPACITÉS DE COMMANDEMENT. 5. FIN DE PHASE DE COMMANDEMENT.",
        section: "command-phase",
        tags: ["command phase", "CP", "command point", "battle-shock", "half-strength"],
        pageRef: 30
      },
      {
        id: "half-strength",
        title: "Half-strength",
        titleFr: "Effectif Réduit de Moitié",
        ref: "08.03",
        content: "A unit is at half-strength when the number of models remaining is half or less of its starting strength. A single-model unit is at half-strength when its wounds remaining are half or less of its starting wounds. Battle-shock rolls are required for units at or below half-strength.",
        contentFr: "Une unité est à la moitié de ses effectifs quand le nombre de figurines restantes est égal ou inférieur à la moitié de ses effectifs de départ. Une unité à figurine unique est à la moitié quand ses blessures restantes sont égales ou inférieures à la moitié de ses blessures de départ. Les jets de choc de bataille sont requis pour les unités à ou sous la moitié.",
        section: "command-phase",
        tags: ["half-strength", "starting strength", "battle-shock", "models remaining"],
        pageRef: 31
      }
    ]
  },
  {
    id: "movement-phase",
    number: "09",
    title: "Movement Phase",
    titleFr: "Phase de Mouvement",
    category: "The Battle Round",
    categoryFr: "Le Tour de Bataille",
    icon: "👣",
    color: "teal",
    rules: [
      {
        id: "move-units",
        title: "Move Units",
        titleFr: "Déplacer les Unités",
        ref: "09.02",
        content: "Active player moves units one at a time until all have been selected. Select one of: Remain Stationary, Normal Move, Advance Move, Fall-back Move, Disembark Move, or Ingress Move.",
        contentFr: "Le joueur actif déplace ses unités une par une jusqu'à ce que toutes aient été sélectionnées. Choisissez : Rester Immobile, Mouvement Normal, Mouvement d'Avance, Repli, Débarquement, ou Mouvement d'Entrée.",
        section: "movement-phase",
        tags: ["movement phase", "move units", "normal move", "advance"],
        pageRef: 32
      },
      {
        id: "remain-stationary",
        title: "Remain Stationary",
        titleFr: "Rester Immobile",
        ref: "09.04",
        content: "Maximum Distance: '–'. Eligible: Any unit. Effect: No models are moved. Units that remain stationary do not trigger rules for starting or ending a move.",
        contentFr: "Distance Maximale : '-'. Éligible : Toute unité. Effet : Aucune figurine n'est déplacée. Les unités qui restent immobiles ne déclenchent pas les règles liées au début ou à la fin d'un déplacement.",
        section: "movement-phase",
        tags: ["stationary", "no move", "remain"],
        pageRef: 33
      },
      {
        id: "normal-move",
        title: "Normal Move",
        titleFr: "Mouvement Normal",
        ref: "09.05",
        content: "Maximum Distance: Unit's M characteristic. Eligible: Unengaged unit on the battlefield. After Moving: Unit must be unengaged.",
        contentFr: "Distance Maximale : Caractéristique M de l'unité. Éligible : Unité non-engagée sur le champ de bataille. Après le Déplacement : L'unité doit être non-engagée.",
        section: "movement-phase",
        tags: ["normal move", "M characteristic", "unengaged"],
        pageRef: 33
      },
      {
        id: "advance-move",
        title: "Advance Move",
        titleFr: "Mouvement d'Avance",
        ref: "09.06",
        content: "Maximum Distance: Advance roll (D6) + M characteristic. Eligible: Unengaged unit. Before Moving: Roll D6 (advance roll). After Moving: Unit must be unengaged. Until end of turn: not eligible to declare a charge or start an action.",
        contentFr: "Distance Maximale : Jet d'Avance (D6) + caractéristique M. Éligible : Unité non-engagée. Avant le Déplacement : Lancez D6 (jet d'avance). Après le Déplacement : L'unité doit être non-engagée. Jusqu'à la fin du tour : ne peut pas déclarer une charge ni commencer une action.",
        section: "movement-phase",
        tags: ["advance", "D6", "advance roll", "no charge after advance"],
        pageRef: 33
      },
      {
        id: "fall-back",
        title: "Fall-back Move",
        titleFr: "Repli",
        ref: "09.07",
        content: "Maximum Distance: M characteristic. Eligible: Engaged unit. Before Moving: Select Ordered Retreat (if not battle-shocked) or Desperate Escape (battle-shocked: make hazard roll D6, 1=1 mortal wound per model moved). Desperate Escape: models can move through enemies. After: must be unengaged, cannot shoot or charge until end of turn.",
        contentFr: "Distance Maximale : Caractéristique M. Éligible : Unité engagée. Avant : Choisissez Retraite Ordonnée (si pas Choquée) ou Fuite Désespérée (Choquée : jet de danger D6, 1=1 blessure mortelle par figurine). Fuite Désespérée : les figurines peuvent traverser les ennemis. Après : doit être non-engagée, ne peut pas tirer ni charger jusqu'à la fin du tour.",
        section: "movement-phase",
        tags: ["fall-back", "retreat", "desperate escape", "battle-shocked", "hazard roll"],
        pageRef: 33
      }
    ]
  },
  {
    id: "shooting-phase",
    number: "10",
    title: "Shooting Phase",
    titleFr: "Phase de Tirs",
    category: "The Battle Round",
    categoryFr: "Le Tour de Bataille",
    icon: "🔫",
    color: "lime",
    rules: [
      {
        id: "shooting-phase-steps",
        title: "Shooting Phase Steps",
        titleFr: "Étapes de la Phase de Tirs",
        ref: "10.00",
        content: "1. START OF SHOOTING PHASE. 2. SHOOT — active player shoots with eligible units one at a time. A unit is eligible to shoot if it is on the battlefield and has not already shot this phase. 3. END OF SHOOTING PHASE.",
        contentFr: "1. DÉBUT DE PHASE DE TIRS. 2. TIRER — le joueur actif tire avec ses unités éligibles une par une. Une unité est éligible pour tirer si elle est sur le champ de bataille et n'a pas encore tiré cette phase. 3. FIN DE PHASE DE TIRS.",
        section: "shooting-phase",
        tags: ["shooting phase", "eligible to shoot"],
        pageRef: 34
      },
      {
        id: "normal-shooting",
        title: "Normal Shooting",
        titleFr: "Tir Normal",
        ref: "10.04",
        content: "Eligible: Unit is unengaged AND did not make an advance move this turn. Effect: Unit shoots (Making Attacks, section 04). After Shooting: Not eligible to start an action until end of phase.",
        contentFr: "Éligible : L'unité est non-engagée ET n'a pas effectué de mouvement d'avance ce tour. Effet : L'unité tire (Effectuer des Attaques, section 04). Après le Tir : Non éligible pour commencer une action jusqu'à la fin de la phase.",
        section: "shooting-phase",
        tags: ["normal shooting", "unengaged", "no advance"],
        pageRef: 34
      },
      {
        id: "assault-shooting",
        title: "Assault Shooting",
        titleFr: "Tir d'Assaut",
        ref: "10.05",
        content: "Eligible: Unit is unengaged AND made an advance move AND has [ASSAULT] weapons. While Shooting: Can only select [ASSAULT] weapons.",
        contentFr: "Éligible : L'unité est non-engagée ET a effectué un mouvement d'avance ET possède des armes [ASSAUT]. Pendant le Tir : Peut uniquement sélectionner des armes [ASSAUT].",
        section: "shooting-phase",
        tags: ["assault", "ASSAULT weapon", "advance and shoot"],
        pageRef: 35
      },
      {
        id: "close-quarters-shooting",
        title: "Close-quarters Shooting",
        titleFr: "Tir à Courte Portée",
        ref: "10.06",
        content: "Eligible: Engaged unit (no advance this turn) with [CLOSE-QUARTERS] weapons OR MONSTER/VEHICLE. While Shooting: Models can target enemy units they are engaged with. MONSTER/VEHICLE with non-[CLOSE-QUARTERS] weapons suffer -1 to hit rolls. [BLAST] weapons cannot target engaged units.",
        contentFr: "Éligible : Unité engagée (sans avance ce tour) avec armes [COURTE PORTÉE] OU MONSTRE/VÉHICULE. Pendant le Tir : Les figurines peuvent cibler les unités ennemies avec lesquelles elles sont engagées. Les MONSTRES/VÉHICULES sans armes [COURTE PORTÉE] souffrent de -1 aux jets pour toucher. Les armes [EXPLOSION] ne peuvent pas cibler des unités engagées.",
        section: "shooting-phase",
        tags: ["close-quarters", "engaged shooting", "MONSTER", "VEHICLE", "-1 to hit", "BLAST"],
        pageRef: 35
      },
      {
        id: "indirect-shooting",
        title: "Indirect Shooting",
        titleFr: "Tir Indirect",
        ref: "10.07",
        content: "Eligible: Unengaged unit (no advance this turn) with [INDIRECT FIRE] weapons. While Shooting: Can only select [INDIRECT FIRE] weapons and can target units not visible if within range. -1 to hit rolls when targeting invisible units. Target benefits from cover.",
        contentFr: "Éligible : Unité non-engagée (sans avance ce tour) avec armes [TIR INDIRECT]. Pendant le Tir : Ne peut sélectionner que des armes [TIR INDIRECT] et peut cibler des unités non-visibles si à portée. -1 aux jets pour toucher contre les unités non-visibles. La cible bénéficie du couvert.",
        section: "shooting-phase",
        tags: ["indirect fire", "indirect shooting", "not visible", "-1 to hit", "cover"],
        pageRef: 35
      }
    ]
  },
  {
    id: "charge-phase",
    number: "11",
    title: "Charge Phase",
    titleFr: "Phase de Charge",
    category: "The Battle Round",
    categoryFr: "Le Tour de Bataille",
    icon: "⚡",
    color: "rose",
    rules: [
      {
        id: "declare-charge",
        title: "Declare Charge",
        titleFr: "Déclarer une Charge",
        ref: "11.02",
        content: "Select an eligible unit. A unit CANNOT declare a charge if: it is not within 12\" of any enemy units, it is engaged, or it made an advance or fall-back move this turn. Make a charge roll (2D6). If the result allows a charge move, attempt the charge.",
        contentFr: "Sélectionnez une unité éligible. Une unité NE PEUT PAS déclarer une charge si : elle n'est pas à 12\" d'une unité ennemie, elle est engagée, ou elle a effectué une avance ou un repli ce tour. Effectuez un jet de charge (2D6). Si le résultat permet un mouvement de charge, tentez la charge.",
        section: "charge-phase",
        tags: ["charge", "declare charge", "2D6", "12 inches", "no advance charge"],
        pageRef: 36
      },
      {
        id: "charge-move",
        title: "Charge Move",
        titleFr: "Mouvement de Charge",
        ref: "11.04",
        content: "Maximum Distance: Charge roll (2D6). Before: Select charge targets (enemy units within 12\" and within charge roll distance). While Moving: Each model must end closer to at least one charge target. Models that can reach a charge target must do so. After: Unit must be engaged with ALL charge targets. Until end of turn: each model has the Fights First ability.",
        contentFr: "Distance Maximale : Jet de Charge (2D6). Avant : Sélectionnez les cibles de charge (unités ennemies à 12\" et à portée du jet de charge). Pendant : Chaque figurine doit finir plus proche d'au moins une cible de charge. Après : L'unité doit être engagée avec TOUTES les cibles de charge. Jusqu'à la fin du tour : chaque figurine a la capacité Frappe en Premier.",
        section: "charge-phase",
        tags: ["charge move", "fights first", "engaged after charge", "charge targets"],
        pageRef: 37
      }
    ]
  },
  {
    id: "fight-phase",
    number: "12",
    title: "Fight Phase",
    titleFr: "Phase de Combat",
    category: "The Battle Round",
    categoryFr: "Le Tour de Bataille",
    icon: "🗡️",
    color: "red",
    rules: [
      {
        id: "fight-phase-steps",
        title: "Fight Phase Steps",
        titleFr: "Étapes de la Phase de Combat",
        ref: "12.00",
        content: "1. START OF FIGHT PHASE. 2. PILE IN — both players make pile-in moves (max 3\") with eligible units. Active player first. 3. FIGHT — alternate selecting units to fight, Fights First units must go first. 4. CONSOLIDATE — both players make consolidation moves (max 3\"). 5. END OF FIGHT PHASE.",
        contentFr: "1. DÉBUT DE PHASE DE COMBAT. 2. RESSERREMENT — les deux joueurs effectuent des mouvements de Resserrement (max 3\") avec les unités éligibles. Joueur actif en premier. 3. COMBAT — alternez en sélectionnant des unités pour combattre, les unités Frappe en Premier doivent aller en premier. 4. CONSOLIDATION — les deux joueurs effectuent des mouvements de Consolidation (max 3\"). 5. FIN DE PHASE DE COMBAT.",
        section: "fight-phase",
        tags: ["fight phase", "pile-in", "consolidate", "fights first", "3 inches"],
        pageRef: 38
      },
      {
        id: "pile-in",
        title: "Pile-in Move",
        titleFr: "Mouvement de Resserrement",
        ref: "12.03",
        content: "Maximum Distance: 3\". Eligible: Engaged unit, or unit that made a charge this turn. Before: Select pile-in targets (all engaged enemies, or within 5\" if not engaged). While Moving: Models in base-contact cannot move. Each moved model must end closer to closest target and engaged if possible. After: Unit must be engaged.",
        contentFr: "Distance Maximale : 3\". Éligible : Unité engagée, ou unité ayant chargé ce tour. Avant : Sélectionnez les cibles de resserrement (toutes les unités ennemies engagées, ou à 5\" si non-engagée). Pendant : Les figurines en contact de socle ne peuvent pas bouger. Chaque figurine déplacée doit finir plus proche de la cible et engagée si possible. Après : L'unité doit être engagée.",
        section: "fight-phase",
        tags: ["pile-in", "3 inches", "base contact", "engaged"],
        pageRef: 38
      },
      {
        id: "fights-first",
        title: "Fights First",
        titleFr: "Frappe en Premier",
        ref: "12.04",
        content: "Units with the Fights First ability (e.g. from charging) must be selected before other units in the Fight step. Players alternate selecting Fights First units. Only after all Fights First units have fought can Remaining units be selected.",
        contentFr: "Les unités avec la capacité Frappe en Premier (ex : après une charge) doivent être sélectionnées avant les autres unités lors de l'étape de Combat. Les joueurs alternent la sélection d'unités Frappe en Premier. C'est seulement après que toutes les unités Frappe en Premier ont combattu que les autres peuvent être sélectionnées.",
        section: "fight-phase",
        tags: ["fights first", "charge", "priority"],
        pageRef: 40
      },
      {
        id: "consolidation",
        title: "Consolidation Move",
        titleFr: "Mouvement de Consolidation",
        ref: "12.08",
        content: "Maximum Distance: 3\". Eligible: Units that were eligible to fight this phase. Modes: Ongoing Consolidation (engaged: move toward/engage enemies), Engaging Consolidation (within 3\" of enemy: move toward them), Objective Consolidation (within 3\" of objective: move toward it), or Free Consolidation (other cases).",
        contentFr: "Distance Maximale : 3\". Éligible : Unités qui étaient éligibles pour combattre cette phase. Modes : Consolidation Continue (engagée : bouger vers/engager des ennemis), Consolidation d'Engagement (à 3\" d'un ennemi : se diriger vers lui), Consolidation d'Objectif (à 3\" d'un objectif : se diriger vers lui), ou Consolidation Libre (autres cas).",
        section: "fight-phase",
        tags: ["consolidation", "3 inches", "objective", "engaged"],
        pageRef: 42
      }
    ]
  },

  // ─── BATTLEFIELDS & TACTICS ──────────────────────────────────────────────────
  {
    id: "terrain",
    number: "13",
    title: "Terrain",
    titleFr: "Terrain",
    category: "Battlefields & Tactics",
    categoryFr: "Champs de Bataille & Tactiques",
    icon: "🏚️",
    color: "stone",
    rules: [
      {
        id: "terrain-categories",
        title: "Terrain Categories",
        titleFr: "Catégories de Terrain",
        ref: "13.02",
        content: "EXPOSED: Scant protection, no movement hindrance (craters, razorwire). LIGHT: Provides cover, but doesn't slow advance (barricades, low walls). DENSE: Obstacle to all units, can shelter from sight (buildings, forests). DIFFICULT: Slows movement (rubble, rivers). IMPASSABLE: Cannot be moved through (cliff faces, lava).",
        contentFr: "EXPOSÉ : Protection minimale, pas d'entrave au mouvement (cratères, barbelés). LÉGER : Offre un couvert, mais ne ralentit pas l'avance (barricades, murs bas). DENSE : Obstacle pour toutes les unités, peut abriter de la vue (bâtiments, forêts). DIFFICILE : Ralentit les mouvements (décombres, rivières). INFRANCHISSABLE : Ne peut pas être traversé (falaises, lave).",
        section: "terrain",
        tags: ["terrain", "exposed", "light", "dense", "difficult", "impassable", "cover"],
        pageRef: 46
      },
      {
        id: "terrain-and-visibility",
        title: "Terrain and Visibility",
        titleFr: "Terrain et Visibilité",
        ref: "13.07",
        content: "Dense terrain blocks visibility when a line from the attacking to target model passes through any part of a dense terrain area. Models within dense terrain can see out, and can be seen from outside (if part of the model is visible). Light terrain does not block visibility.",
        contentFr: "Le terrain dense bloque la visibilité quand une ligne de la figurine attaquante à la figurine cible passe à travers une zone de terrain dense. Les figurines à l'intérieur du terrain dense peuvent voir vers l'extérieur, et peuvent être vues de l'extérieur (si une partie de la figurine est visible). Le terrain léger ne bloque pas la visibilité.",
        section: "terrain",
        tags: ["terrain visibility", "dense terrain", "block LOS", "cover"],
        pageRef: 50
      },
      {
        id: "benefit-of-cover-terrain",
        title: "Benefit of Cover from Terrain",
        titleFr: "Bénéfice du Couvert par le Terrain",
        ref: "13.08",
        content: "A unit gains the Benefit of Cover from terrain if: it is within a terrain area with the Cover trait, OR the attacking unit cannot draw a straight line from its model to the entire target model without crossing a terrain area with the Cover trait. Benefit of Cover: +1 to armour save rolls vs ranged attacks (max 3+).",
        contentFr: "Une unité gagne le Bénéfice du Couvert d'un terrain si : elle est dans une zone de terrain avec la caractéristique Couvert, OU l'unité attaquante ne peut pas tracer de ligne droite vers la figurine entière sans croiser une zone de terrain avec Couvert. Bénéfice du Couvert : +1 aux jets de sauvegarde d'armure contre les attaques à distance (max 3+).",
        section: "terrain",
        tags: ["benefit of cover", "terrain cover", "+1 save", "ranged"],
        pageRef: 51
      }
    ]
  },
  {
    id: "objectives",
    number: "14",
    title: "Objectives",
    titleFr: "Objectifs",
    category: "Battlefields & Tactics",
    categoryFr: "Champs de Bataille & Tactiques",
    icon: "🎯",
    color: "cyan",
    rules: [
      {
        id: "controlling-objectives",
        title: "Controlling Objectives",
        titleFr: "Contrôler les Objectifs",
        ref: "14.01",
        content: "An objective marker is controlled by the player whose army has the highest total OC (Objective Control) of units within range (3\" horizontally and 5\" vertically of the centre). A unit does not need to have moved to control objectives. Battle-shocked units have OC 0.",
        contentFr: "Un marqueur d'objectif est contrôlé par le joueur dont l'armée a le total de CO (Contrôle d'Objectif) le plus élevé pour les unités à portée (3\" horizontalement et 5\" verticalement du centre). Une unité n'a pas besoin d'avoir bougé pour contrôler un objectif. Les unités Choquées ont une CO de 0.",
        section: "objectives",
        tags: ["objective", "OC", "control", "3 inches", "battle-shocked"],
        pageRef: 52
      }
    ]
  },
  {
    id: "stratagems",
    number: "15",
    title: "Stratagems",
    titleFr: "Stratagèmes",
    category: "Battlefields & Tactics",
    categoryFr: "Champs de Bataille & Tactiques",
    icon: "📜",
    color: "violet",
    rules: [
      {
        id: "using-stratagems",
        title: "Using Stratagems",
        titleFr: "Utiliser les Stratagèmes",
        ref: "15.01",
        content: "Each stratagem states its CP cost, WHEN it can be used, TARGET, EFFECT, and RESTRICTIONS. Restrictions: same stratagem max once per phase per player; cannot target same unit with more than one stratagem per phase. Cannot use stratagems targeting battle-shocked units.",
        contentFr: "Chaque stratagème indique son coût en PC, QUAND il peut être utilisé, CIBLE, EFFET, et RESTRICTIONS. Restrictions : même stratagème max une fois par phase par joueur ; ne peut pas cibler la même unité avec plus d'un stratagème par phase. Impossible de cibler des unités Choquées avec des stratagèmes.",
        section: "stratagems",
        tags: ["stratagem", "CP", "command points", "once per phase"],
        pageRef: 54
      },
      {
        id: "command-reroll",
        title: "Command Re-roll (1CP)",
        titleFr: "Re-lancer de Commandement (1PC)",
        ref: "15.02",
        content: "WHEN: Any phase, just after making an advance roll, charge roll, damage roll, hazard roll, hit roll, save roll, or wound roll for a friendly unit. EFFECT: Re-roll that roll (for multiple dice, select one to re-roll; charge rolls must be re-rolled in full).",
        contentFr: "QUAND : N'importe quelle phase, juste après avoir effectué un jet d'avance, jet de charge, jet de dégâts, jet de danger, jet pour toucher, jet de sauvegarde, ou jet pour blesser pour une unité amie. EFFET : Relancez ce jet (pour plusieurs dés, sélectionnez-en un à relancer ; les jets de charge doivent être relancés en entier).",
        section: "stratagems",
        tags: ["command re-roll", "re-roll", "1CP", "any phase"],
        pageRef: 56
      },
      {
        id: "epic-challenge",
        title: "Epic Challenge (1CP)",
        titleFr: "Défi Épique (1PC)",
        ref: "15.03",
        content: "WHEN: Fight phase, just after a friendly CHARACTER unit is selected to fight. TARGET: That CHARACTER unit. EFFECT: One CHARACTER model's melee weapons gain [PRECISION] until end of phase.",
        contentFr: "QUAND : Phase de Combat, juste après qu'une unité PERSONNAGE amie est sélectionnée pour combattre. CIBLE : Cette unité PERSONNAGE. EFFET : Les armes de mêlée d'un modèle PERSONNAGE gagnent [PRÉCISION] jusqu'à la fin de la phase.",
        section: "stratagems",
        tags: ["epic challenge", "1CP", "character", "precision", "fight phase"],
        pageRef: 56
      },
      {
        id: "insane-bravery",
        title: "Insane Bravery (1CP)",
        titleFr: "Bravoure Insensée (1PC)",
        ref: "15.04",
        content: "WHEN: Battle-shock step of your Command phase, just before making a battle-shock roll for a friendly unit. EFFECT: That battle-shock roll is automatically successful. RESTRICTIONS: Cannot be used more than once per battle.",
        contentFr: "QUAND : Étape de Choc de Bataille de votre Phase de Commandement, juste avant d'effectuer un jet de choc de bataille pour une unité amie. EFFET : Ce jet de choc de bataille est automatiquement réussi. RESTRICTIONS : Ne peut pas être utilisé plus d'une fois par partie.",
        section: "stratagems",
        tags: ["insane bravery", "1CP", "battle-shock", "automatic success", "once per battle"],
        pageRef: 56
      },
      {
        id: "explosives",
        title: "Explosives (1CP)",
        titleFr: "Explosifs (1PC)",
        ref: "15.05",
        content: "WHEN: Your Shooting phase. TARGET: One friendly unengaged EXPLOSIVES/GRENADES unit that is eligible to shoot and did not advance. EFFECT: Select one model, then one unengaged enemy unit within 8\" and visible. Roll 6D6: for each 4+, that enemy unit suffers 1 mortal wound.",
        contentFr: "QUAND : Votre Phase de Tirs. CIBLE : Une unité amie non-engagée EXPLOSIFS/GRENADES éligible pour tirer et n'ayant pas avancé. EFFET : Sélectionnez une figurine, puis une unité ennemie non-engagée à 8\" et visible. Lancez 6D6 : pour chaque 4+, cette unité ennemie subit 1 blessure mortelle.",
        section: "stratagems",
        tags: ["explosives", "grenades", "1CP", "mortal wounds", "8 inches", "4+"],
        pageRef: 56
      },
      {
        id: "crushing-impact",
        title: "Crushing Impact (1CP)",
        titleFr: "Impact Écrasant (1PC)",
        ref: "15.06",
        content: "WHEN: Charge phase, just after a friendly MONSTER or VEHICLE unit ends a charge move. TARGET: That MONSTER or VEHICLE unit. EFFECT: Roll one D6 per enemy model within 1\" of that unit. For each 4+, that enemy model's unit suffers 1 mortal wound.",
        contentFr: "QUAND : Phase de Charge, juste après qu'une unité amie MONSTRE ou VÉHICULE termine un mouvement de charge. CIBLE : Cette unité MONSTRE ou VÉHICULE. EFFET : Lancez un D6 par figurine ennemie à 1\" de cette unité. Pour chaque 4+, l'unité de cette figurine ennemie subit 1 blessure mortelle.",
        section: "stratagems",
        tags: ["crushing impact", "1CP", "monster", "vehicle", "charge", "mortal wounds"],
        pageRef: 57
      },
      {
        id: "rapid-ingress",
        title: "Rapid Ingress (1CP)",
        titleFr: "Entrée Rapide (1PC)",
        ref: "15.07",
        content: "WHEN: End of your opponent's Movement phase. TARGET: One friendly unit in strategic reserves (excluding AIRCRAFT). EFFECT: Your unit makes an ingress move. RESTRICTIONS: Cannot be used during the first battle round.",
        contentFr: "QUAND : Fin de la Phase de Mouvement de votre adversaire. CIBLE : Une unité amie en réserves stratégiques (sauf AÉRONEF). EFFET : Votre unité effectue un mouvement d'entrée. RESTRICTIONS : Ne peut pas être utilisé pendant le premier tour de bataille.",
        section: "stratagems",
        tags: ["rapid ingress", "1CP", "strategic reserves", "opponent movement phase"],
        pageRef: 55
      },
      {
        id: "fire-overwatch",
        title: "Fire Overwatch (1CP)",
        titleFr: "Feu de Vigilance (1PC)",
        ref: "15.08",
        content: "WHEN: End of your opponent's Movement phase. TARGET: One friendly unengaged unit (excluding TITANIC). EFFECT: Your unit shoots using snap shooting — can only target one visible enemy within 24\", attacks only hit on unmodified 6, no re-rolls allowed.",
        contentFr: "QUAND : Fin de la Phase de Mouvement de votre adversaire. CIBLE : Une unité amie non-engagée (sauf TITANESQUE). EFFET : Votre unité tire en tir instantané — ne peut cibler qu'une unité ennemie visible à 24\", les attaques ne touchent que sur un 6 non modifié, aucun relancer autorisé.",
        section: "stratagems",
        tags: ["fire overwatch", "1CP", "snap shooting", "6 to hit", "opponent movement phase"],
        pageRef: 55
      },
      {
        id: "smokescreen",
        title: "Smokescreen (1CP)",
        titleFr: "Écran de Fumée (1PC)",
        ref: "15.10",
        content: "WHEN: Start of your opponent's Shooting phase. TARGET: One friendly SMOKE unit. EFFECT: Until end of phase, each time an attack targets your SMOKE unit or a unit not fully visible due to your SMOKE unit, that unit benefits from cover.",
        contentFr: "QUAND : Début de la Phase de Tirs de votre adversaire. CIBLE : Une unité amie FUMÉE. EFFET : Jusqu'à la fin de la phase, chaque fois qu'une attaque cible votre unité FUMÉE ou une unité non entièrement visible à cause de votre unité FUMÉE, cette unité bénéficie du couvert.",
        section: "stratagems",
        tags: ["smokescreen", "1CP", "smoke", "cover", "opponent shooting phase"],
        pageRef: 55
      },
      {
        id: "heroic-intervention",
        title: "Heroic Intervention (1CP)",
        titleFr: "Intervention Héroïque (1PC)",
        ref: "15.11",
        content: "WHEN: End of your opponent's Charge phase. TARGET: One friendly unengaged unit within 12\" of one or more enemy units. VEHICLE units only if they have the Heroic Intervention ability. EFFECT: Your unit makes a Heroic Intervention move (up to 3\", toward nearest enemy, ending engaged).",
        contentFr: "QUAND : Fin de la Phase de Charge de votre adversaire. CIBLE : Une unité amie non-engagée à 12\" d'une ou plusieurs unités ennemies. Les unités VÉHICULE uniquement si elles ont la capacité Intervention Héroïque. EFFET : Votre unité effectue un mouvement d'Intervention Héroïque (jusqu'à 3\", vers l'ennemi le plus proche, en terminant engagée).",
        section: "stratagems",
        tags: ["heroic intervention", "1CP", "opponent charge phase", "3 inches", "engaged"],
        pageRef: 55
      }
    ]
  },
  {
    id: "actions",
    number: "16",
    title: "Actions",
    titleFr: "Actions",
    category: "Battlefields & Tactics",
    categoryFr: "Champs de Bataille & Tactiques",
    icon: "🎭",
    color: "pink",
    rules: [
      {
        id: "performing-actions",
        title: "Performing Actions",
        titleFr: "Effectuer des Actions",
        ref: "16.01",
        content: "Actions are additional tasks units can perform. A unit starting an action cannot shoot or fight (except with [PISTOL] weapons) while performing it. Battle-shocked units cannot start or complete actions. An action is completed if the unit is still on the battlefield at the end of the specified phase/turn, has not been destroyed, and meets all conditions.",
        contentFr: "Les actions sont des tâches supplémentaires que les unités peuvent effectuer. Une unité commençant une action ne peut pas tirer ni combattre (sauf avec des armes [PISTOLET]) pendant qu'elle l'exécute. Les unités Choquées ne peuvent pas commencer ou terminer des actions. Une action est terminée si l'unité est toujours sur le champ de bataille à la fin de la phase/du tour spécifié, n'a pas été détruite, et remplit toutes les conditions.",
        section: "actions",
        tags: ["actions", "no shoot during action", "battle-shocked", "complete action"],
        pageRef: 58
      }
    ]
  },

  // ─── ADVANCED RULES ──────────────────────────────────────────────────────────
  {
    id: "monsters-vehicles",
    number: "17",
    title: "Monsters and Vehicles",
    titleFr: "Monstres et Véhicules",
    category: "Advanced Rules",
    categoryFr: "Règles Avancées",
    icon: "🦾",
    color: "slate",
    rules: [
      {
        id: "monsters-vehicles-rules",
        title: "Monsters and Vehicles Rules",
        titleFr: "Règles des Monstres et Véhicules",
        ref: "17.01",
        content: "MONSTERS and VEHICLES have special rules: they can make close-quarters shooting (10.06) even while engaged. Other friendly units can shoot at an engaged MONSTER/VEHICLE's enemies, but subtract 1 from hit rolls. They can charge after advance if they have the relevant ability.",
        contentFr: "Les MONSTRES et VÉHICULES ont des règles spéciales : ils peuvent faire du tir à courte portée (10.06) même quand ils sont engagés. Les autres unités amies peuvent tirer sur les ennemis d'un MONSTRE/VÉHICULE engagé, mais soustrayez 1 aux jets pour toucher. Ils peuvent charger après une avance s'ils ont la capacité pertinente.",
        section: "monsters-vehicles",
        tags: ["monster", "vehicle", "engaged shooting", "advance charge"],
        pageRef: 62
      },
      {
        id: "damaged-profiles",
        title: "Damaged Profiles",
        titleFr: "Profils Endommagés",
        ref: "17.01",
        content: "Some MONSTERS and VEHICLES have degrading profiles — their characteristics change as they lose wounds. Check the datasheet: when remaining wounds drop to certain thresholds, the model's stats (M, BS/WS, A) are reduced.",
        contentFr: "Certains MONSTRES et VÉHICULES ont des profils dégradants — leurs caractéristiques changent à mesure qu'ils perdent des blessures. Vérifiez la fiche de profil : quand les blessures restantes tombent à certains seuils, les stats de la figurine (M, CT/CC, A) sont réduites.",
        section: "monsters-vehicles",
        tags: ["damaged profile", "degrading", "wounds threshold", "monster", "vehicle"],
        pageRef: 62
      }
    ]
  },
  {
    id: "transports",
    number: "18",
    title: "Transports",
    titleFr: "Transports",
    category: "Advanced Rules",
    categoryFr: "Règles Avancées",
    icon: "🚐",
    color: "gray",
    rules: [
      {
        id: "embarking",
        title: "Embarking",
        titleFr: "Embarquement",
        ref: "18.01",
        content: "Units can embark in a TRANSPORT when set up on the battlefield within 3\" of the transport. Embarked models count as being on the battlefield in terms of unit strength. Embarked units cannot do anything except disembark, and do not take part in the battle.",
        contentFr: "Les unités peuvent embarquer dans un TRANSPORT lorsqu'elles sont placées sur le champ de bataille à 3\" du transport. Les figurines embarquées comptent comme étant sur le champ de bataille pour les effectifs. Les unités embarquées ne peuvent rien faire sauf débarquer, et ne participent pas à la bataille.",
        section: "transports",
        tags: ["transport", "embark", "3 inches", "embarked"],
        pageRef: 64
      },
      {
        id: "disembarking",
        title: "Disembarking",
        titleFr: "Débarquement",
        ref: "18.04",
        content: "A unit can disembark in the Movement phase if the transport has not moved yet this phase. Set up models within 3\" of the transport and not within engagement range of enemies. After disembarking, the unit can act normally except it cannot make a Normal Move.",
        contentFr: "Une unité peut débarquer en Phase de Mouvement si le transport n'a pas encore bougé cette phase. Placez les figurines à 3\" du transport et pas à portée d'engagement des ennemis. Après le débarquement, l'unité peut agir normalement sauf qu'elle ne peut pas effectuer de Mouvement Normal.",
        section: "transports",
        tags: ["disembark", "3 inches", "movement phase", "no normal move after disembark"],
        pageRef: 64
      }
    ]
  },
  {
    id: "attached-units",
    number: "19",
    title: "Attached Units",
    titleFr: "Unités Attachées",
    category: "Advanced Rules",
    categoryFr: "Règles Avancées",
    icon: "👥",
    color: "indigo",
    rules: [
      {
        id: "leader-units",
        title: "Leader Units (Attachment)",
        titleFr: "Unités Chef (Attachement)",
        ref: "19.01",
        content: "LEADER units can be attached to bodyguard units as specified on their datasheet. The combined unit is an 'attached unit' and operates as one unit. The LEADER and bodyguard share the bodyguard's unit type keywords. Attacks must be allocated to bodyguard models before CHARACTER models (as per save rolls priority).",
        contentFr: "Les unités CHEF peuvent être attachées à des unités de gardes du corps comme spécifié sur leur fiche de profil. L'unité combinée est une 'unité attachée' et fonctionne comme une seule unité. Le CHEF et les gardes du corps partagent les mots-clés de type d'unité des gardes du corps. Les attaques doivent être allouées aux figurines gardes du corps avant les figurines PERSONNAGE (selon la priorité des jets de sauvegarde).",
        section: "attached-units",
        tags: ["leader", "attached unit", "character", "bodyguard", "allocation"],
        pageRef: 66
      }
    ]
  },
  {
    id: "strategic-reserves",
    number: "20",
    title: "Strategic Reserves",
    titleFr: "Réserves Stratégiques",
    category: "Advanced Rules",
    categoryFr: "Règles Avancées",
    icon: "🏕️",
    color: "emerald",
    rules: [
      {
        id: "strategic-reserves-rules",
        title: "Strategic Reserves",
        titleFr: "Réserves Stratégiques",
        ref: "20.01",
        content: "Units held in strategic reserves can arrive later. Unless rules say otherwise, units cannot arrive from strategic reserves in the first battle round. Units arrive via an ingress move (set up more than 9\" from all enemy models, within 6\" of any battlefield edge unless specified otherwise).",
        contentFr: "Les unités en réserves stratégiques peuvent arriver plus tard. Sauf règle contraire, les unités ne peuvent pas arriver des réserves stratégiques lors du premier tour de bataille. Les unités arrivent via un mouvement d'entrée (placées à plus de 9\" de toutes les figurines ennemies, à 6\" d'un bord du champ de bataille sauf indication contraire).",
        section: "strategic-reserves",
        tags: ["strategic reserves", "ingress", "9 inches", "battlefield edge", "not first round"],
        pageRef: 68
      }
    ]
  },

  // ─── REFERENCE ───────────────────────────────────────────────────────────────
  {
    id: "core-abilities",
    number: "24",
    title: "Core Abilities & Weapon Keywords",
    titleFr: "Capacités Fondamentales & Mots-clés d'Armes",
    category: "Reference",
    categoryFr: "Référence",
    icon: "📚",
    color: "amber",
    rules: [
      {
        id: "assault-keyword",
        title: "[ASSAULT]",
        titleFr: "[ASSAUT]",
        ref: "24.01",
        content: "A model can make attacks with this weapon even if its unit made an advance move this turn (assault shooting, 10.05).",
        contentFr: "Une figurine peut attaquer avec cette arme même si son unité a effectué un mouvement d'avance ce tour (tir d'assaut, 10.05).",
        section: "core-abilities",
        tags: ["ASSAULT", "advance and shoot", "weapon keyword"],
        pageRef: 78
      },
      {
        id: "blast-keyword",
        title: "[BLAST]",
        titleFr: "[EXPLOSION]",
        ref: "24.02",
        content: "Cannot target a unit within engagement range of any friendly units (cannot shoot into a melee). The number of attacks is increased: if the target unit has 6-10 models, the weapon makes a minimum of 3 attacks; 11+ models = minimum 6 attacks.",
        contentFr: "Ne peut pas cibler une unité à portée d'engagement d'unités amies (ne peut pas tirer dans une mêlée). Le nombre d'attaques est augmenté : si l'unité cible a 6-10 figurines, l'arme effectue au minimum 3 attaques ; 11+ figurines = minimum 6 attaques.",
        section: "core-abilities",
        tags: ["BLAST", "no engaged targets", "minimum attacks", "weapon keyword"],
        pageRef: 78
      },
      {
        id: "close-quarters-keyword",
        title: "[CLOSE-QUARTERS]",
        titleFr: "[COURTE PORTÉE]",
        ref: "24.07",
        content: "A model can make attacks with this weapon while its unit is engaged (close-quarters shooting, 10.06).",
        contentFr: "Une figurine peut attaquer avec cette arme pendant que son unité est engagée (tir à courte portée, 10.06).",
        section: "core-abilities",
        tags: ["CLOSE-QUARTERS", "engaged shooting", "pistol", "weapon keyword"],
        pageRef: 78
      },
      {
        id: "devastating-wounds",
        title: "[DEVASTATING WOUNDS]",
        titleFr: "[BLESSURES DÉVASTATRICES]",
        ref: "24.08",
        content: "Each time an attack with this weapon scores a critical wound (unmodified 6 on wound roll), that attack inflicts mortal wounds equal to the weapon's D characteristic, instead of making a save roll. Any excess mortal wounds are lost.",
        contentFr: "Chaque fois qu'une attaque avec cette arme obtient une blessure critique (6 non modifié au jet pour blesser), cette attaque inflige des blessures mortelles égales à la caractéristique D de l'arme, au lieu d'effectuer un jet de sauvegarde. Les blessures mortelles en excès sont perdues.",
        section: "core-abilities",
        tags: ["devastating wounds", "critical wound", "mortal wounds", "weapon keyword"],
        pageRef: 78
      },
      {
        id: "heavy-keyword",
        title: "[HEAVY]",
        titleFr: "[LOURD]",
        ref: "24.12",
        content: "+1 to hit rolls when the bearer's unit remained stationary this turn.",
        contentFr: "+1 aux jets pour toucher quand l'unité du porteur est restée immobile ce tour.",
        section: "core-abilities",
        tags: ["HEAVY", "stationary", "+1 to hit", "weapon keyword"],
        pageRef: 79
      },
      {
        id: "lethal-hits",
        title: "[LETHAL HITS]",
        titleFr: "[COUPS LÉTAUX]",
        ref: "24.14",
        content: "Each time an attack with this weapon scores a critical hit (unmodified 6), that attack automatically wounds the target — skip the wound roll.",
        contentFr: "Chaque fois qu'une attaque avec cette arme obtient un coup critique (6 non modifié), cette attaque blesse automatiquement la cible — ignorez le jet pour blesser.",
        section: "core-abilities",
        tags: ["lethal hits", "critical hit", "auto wound", "weapon keyword"],
        pageRef: 79
      },
      {
        id: "melta-keyword",
        title: "[MELTA X]",
        titleFr: "[MELTA X]",
        ref: "24.15",
        content: "If the target is within half-range of this weapon, add X to this weapon's Damage characteristic.",
        contentFr: "Si la cible est à moins de la moitié de la portée de cette arme, ajoutez X à la caractéristique Dégâts de cette arme.",
        section: "core-abilities",
        tags: ["melta", "half range", "+damage", "weapon keyword"],
        pageRef: 79
      },
      {
        id: "pistol-keyword",
        title: "[PISTOL]",
        titleFr: "[PISTOLET]",
        ref: "24.18",
        content: "A model can make attacks with this weapon even if its unit is engaged. It cannot target enemy units that are not engaged with its unit.",
        contentFr: "Une figurine peut effectuer des attaques avec cette arme même si son unité est engagée. Elle ne peut pas cibler des unités ennemies qui ne sont pas engagées avec son unité.",
        section: "core-abilities",
        tags: ["PISTOL", "engaged shooting", "weapon keyword"],
        pageRef: 79
      },
      {
        id: "precision-keyword",
        title: "[PRECISION]",
        titleFr: "[PRÉCISION]",
        ref: "24.19",
        content: "If an attack with this weapon scores a critical hit, the controlling player can allocate that attack to any model in the target unit, including CHARACTER models.",
        contentFr: "Si une attaque avec cette arme obtient un coup critique, le joueur qui contrôle peut allouer cette attaque à n'importe quelle figurine de l'unité cible, y compris les figurines PERSONNAGE.",
        section: "core-abilities",
        tags: ["PRECISION", "critical hit", "character targeting", "weapon keyword"],
        pageRef: 79
      },
      {
        id: "rapid-fire-keyword",
        title: "[RAPID FIRE X]",
        titleFr: "[TIR RAPIDE X]",
        ref: "24.21",
        content: "If the target is within half-range of this weapon, increase the Attacks characteristic of this weapon by X.",
        contentFr: "Si la cible est à moins de la moitié de la portée de cette arme, augmentez la caractéristique Attaques de cette arme de X.",
        section: "core-abilities",
        tags: ["rapid fire", "half range", "+attacks", "weapon keyword"],
        pageRef: 79
      },
      {
        id: "scouts-ability",
        title: "SCOUTS X",
        titleFr: "ÉCLAIREURS X",
        ref: "24.32",
        content: "Before the first battle round, this unit can make a Scout move of up to X inches. It must end the move more than 9\" from enemy deployment zones and more than 9\" from all enemy models.",
        contentFr: "Avant le premier tour de bataille, cette unité peut effectuer un mouvement d'Éclaireur de X pouces maximum. Elle doit terminer le mouvement à plus de 9\" des zones de déploiement ennemies et à plus de 9\" de toutes les figurines ennemies.",
        section: "core-abilities",
        tags: ["scouts", "scout move", "before game", "deployment"],
        pageRef: 82
      },
      {
        id: "deep-strike",
        title: "DEEP STRIKE",
        titleFr: "FRAPPE EN PROFONDEUR",
        ref: "24.09",
        content: "During deployment, this unit can be set up in strategic reserves instead of being deployed on the battlefield.",
        contentFr: "Lors du déploiement, cette unité peut être placée en réserves stratégiques au lieu d'être déployée sur le champ de bataille.",
        section: "core-abilities",
        tags: ["deep strike", "strategic reserves", "deployment"],
        pageRef: 78
      },
      {
        id: "fights-first-ability",
        title: "FIGHTS FIRST",
        titleFr: "FRAPPE EN PREMIER",
        ref: "24.13",
        content: "Units with this ability fight before other units in the Fight step. This ability is gained by units that charged this turn (for that turn only). Some units have it permanently. Fights First units always fight before non-Fights First units.",
        contentFr: "Les unités avec cette capacité combattent avant les autres unités lors de l'étape de Combat. Cette capacité est accordée aux unités qui ont chargé ce tour (pour ce tour uniquement). Certaines unités l'ont en permanence. Les unités Frappe en Premier combattent toujours avant les unités sans Frappe en Premier.",
        section: "core-abilities",
        tags: ["fights first", "charge", "fight priority"],
        pageRef: 79
      },
      {
        id: "lone-operative",
        title: "LONE OPERATIVE",
        titleFr: "OPÉRATEUR SOLITAIRE",
        ref: "24.15b",
        content: "While this model is not attached to a unit, it cannot be targeted by ranged attacks unless it is the closest eligible target to the shooting model.",
        contentFr: "Tant que cette figurine n'est pas attachée à une unité, elle ne peut pas être ciblée par des attaques à distance sauf si elle est la cible éligible la plus proche de la figurine qui tire.",
        section: "core-abilities",
        tags: ["lone operative", "cannot be targeted", "character", "ranged attacks"],
        pageRef: 80
      }
    ]
  }
]

export const WOUND_TABLE = [
  { condition: "Strength is TWICE (or more than twice) Toughness", result: "2+" },
  { condition: "Strength is GREATER than Toughness", result: "3+" },
  { condition: "Strength is EQUAL to Toughness", result: "4+" },
  { condition: "Strength is LESS than Toughness", result: "5+" },
  { condition: "Strength is HALF (or less than half) Toughness", result: "6+" },
]

export const GAME_PHASES = [
  {
    id: "command",
    number: 1,
    title: "Command Phase",
    titleFr: "Phase de Commandement",
    icon: "🏳️",
    color: "amber",
    steps: [
      { title: "Start of Command Phase", titleFr: "Début de phase", description: "Resolve any rules triggered at the start of this phase.", descriptionFr: "Résolvez toutes les règles déclenchées au début de cette phase." },
      { title: "Gain Core CP", titleFr: "Gagner des PC", description: "Both players gain 1 Command Point.", descriptionFr: "Les deux joueurs gagnent 1 Point de Commandement." },
      { title: "Battle-shock", titleFr: "Choc de Bataille", description: "Make a battle-shock roll (2D6 vs Ld) for each friendly unit that is: (a) currently battle-shocked, OR (b) at/below half-strength. On success: not battle-shocked. On fail: unit becomes battle-shocked (OC becomes '-', cannot use stratagems or actions).", descriptionFr: "Effectuez un jet de choc de bataille (2D6 vs Cd) pour chaque unité amie qui est : (a) actuellement Choquée, OU (b) à/sous la moitié de ses effectifs. Succès : pas Choquée. Échec : unité devient Choquée (CO passe à '-', ne peut pas utiliser des stratagèmes ou actions)." },
      { title: "Command Abilities", titleFr: "Capacités de Commandement", description: "Resolve any rules triggered in the Command phase.", descriptionFr: "Résolvez toutes les règles déclenchées en Phase de Commandement." },
      { title: "End of Command Phase", titleFr: "Fin de phase", description: "Resolve end-of-phase rules, then mission rules.", descriptionFr: "Résolvez les règles de fin de phase, puis les règles de mission." },
    ]
  },
  {
    id: "movement",
    number: 2,
    title: "Movement Phase",
    titleFr: "Phase de Mouvement",
    icon: "👣",
    color: "teal",
    steps: [
      { title: "Start of Movement Phase", titleFr: "Début de phase", description: "Resolve any rules triggered at the start of this phase.", descriptionFr: "Résolvez toutes les règles déclenchées au début de cette phase." },
      { title: "Move Units", titleFr: "Déplacer les Unités", description: "Move ALL friendly units one at a time. For each: choose Remain Stationary / Normal Move (up to M\") / Advance (D6+M\", no charge/action after) / Fall-back (M\", must be engaged) / Disembark / Ingress.", descriptionFr: "Déplacez TOUTES les unités amies une par une. Pour chacune : choisissez Rester Immobile / Mouvement Normal (jusqu'à M\") / Avance (D6+M\", pas de charge/action après) / Repli (M\", doit être engagée) / Débarquement / Entrée." },
      { title: "End of Movement Phase", titleFr: "Fin de phase", description: "Resolve end-of-phase rules.", descriptionFr: "Résolvez les règles de fin de phase." },
    ]
  },
  {
    id: "shooting",
    number: 3,
    title: "Shooting Phase",
    titleFr: "Phase de Tirs",
    icon: "🔫",
    color: "lime",
    steps: [
      { title: "Start of Shooting Phase", titleFr: "Début de phase", description: "Resolve any rules triggered at the start of this phase.", descriptionFr: "Résolvez toutes les règles déclenchées au début de cette phase." },
      { title: "Shoot with Units", titleFr: "Tirer avec les Unités", description: "Select eligible units to shoot. Normal shooting: unit must be unengaged and not advanced. Follow attack sequence: 1) Select weapons, 2) Select targets (visible, in range, unengaged), 3) Hit rolls (vs BS), 4) Wound rolls (vs Toughness table), 5) Save rolls (vs Sv±AP), 6) Inflict damage (model loses W equal to D).", descriptionFr: "Sélectionnez les unités éligibles pour tirer. Tir normal : l'unité doit être non-engagée et ne pas avoir avancé. Suivez la séquence d'attaque : 1) Sélectionner les armes, 2) Sélectionner les cibles (visibles, à portée, non-engagées), 3) Jets pour toucher (vs CT), 4) Jets pour blesser (vs tableau de Résistance), 5) Jets de sauvegarde (vs Sv±PA), 6) Infliger les dégâts (la figurine perd B égaux à D)." },
      { title: "End of Shooting Phase", titleFr: "Fin de phase", description: "Resolve end-of-phase rules.", descriptionFr: "Résolvez les règles de fin de phase." },
    ]
  },
  {
    id: "charge",
    number: 4,
    title: "Charge Phase",
    titleFr: "Phase de Charge",
    icon: "⚡",
    color: "rose",
    steps: [
      { title: "Start of Charge Phase", titleFr: "Début de phase", description: "Resolve any rules triggered at the start of this phase.", descriptionFr: "Résolvez toutes les règles déclenchées au début de cette phase." },
      { title: "Declare and Resolve Charges", titleFr: "Déclarer et Résoudre les Charges", description: "Select eligible units (on battlefield, not engaged, within 12\" of enemy, did not advance/fall-back). Roll 2D6 = max charge distance. Select charge targets (within 12\" and within roll distance). Move models: each must end closer to a target, models that can reach must engage.", descriptionFr: "Sélectionnez les unités éligibles (sur le champ de bataille, non-engagées, à 12\" d'un ennemi, pas d'avance/repli). Lancez 2D6 = distance de charge maximale. Sélectionnez les cibles de charge (à 12\" et à portée du jet). Déplacez les figurines : chacune doit finir plus proche d'une cible, les figurines qui peuvent atteindre doivent s'engager." },
      { title: "End of Charge Phase", titleFr: "Fin de phase", description: "Resolve end-of-phase rules.", descriptionFr: "Résolvez les règles de fin de phase." },
    ]
  },
  {
    id: "fight",
    number: 5,
    title: "Fight Phase",
    titleFr: "Phase de Combat",
    icon: "🗡️",
    color: "red",
    steps: [
      { title: "Start of Fight Phase", titleFr: "Début de phase", description: "Resolve any rules triggered at the start of this phase.", descriptionFr: "Résolvez toutes les règles déclenchées au début de cette phase." },
      { title: "Pile In", titleFr: "Resserrement", description: "Both players make pile-in moves (max 3\") with eligible units. Active player first. Eligible: engaged units or units that charged. Move toward closest enemy, ending engaged if possible.", descriptionFr: "Les deux joueurs effectuent des mouvements de Resserrement (max 3\") avec les unités éligibles. Joueur actif en premier. Éligible : unités engagées ou ayant chargé. Bougez vers l'ennemi le plus proche, en terminant engagés si possible." },
      { title: "Fight (Fights First first!)", titleFr: "Combattre (Frappe en Premier d'abord !)", description: "Players alternate selecting units to fight. IMPORTANT: All Fights First units (charged this turn) must fight before any other units. For each unit selected: 1) Select melee weapon, 2) Select engaged targets, 3) Hit rolls (vs WS), 4) Wound rolls (Strength vs Toughness), 5) Save rolls, 6) Inflict damage.", descriptionFr: "Les joueurs alternent la sélection d'unités pour combattre. IMPORTANT : Toutes les unités Frappe en Premier (ayant chargé ce tour) doivent combattre avant toute autre unité. Pour chaque unité sélectionnée : 1) Sélectionner l'arme de mêlée, 2) Sélectionner les cibles engagées, 3) Jets pour toucher (vs CC), 4) Jets pour blesser (Force vs Résistance), 5) Jets de sauvegarde, 6) Infliger les dégâts." },
      { title: "Consolidate", titleFr: "Consolidation", description: "Both players make consolidation moves (max 3\") with eligible units. Active player first. Move toward engaged enemies, nearby enemies, or nearby objectives (in that priority order).", descriptionFr: "Les deux joueurs effectuent des mouvements de Consolidation (max 3\") avec les unités éligibles. Joueur actif en premier. Bougez vers les ennemis engagés, les ennemis proches, ou les objectifs proches (dans cet ordre de priorité)." },
      { title: "End of Fight Phase", titleFr: "Fin de phase", description: "Resolve end-of-phase rules, then mission rules.", descriptionFr: "Résolvez les règles de fin de phase, puis les règles de mission." },
    ]
  }
]

export function searchRules(query: string): RuleEntry[] {
  if (!query.trim()) return []
  const q = query.toLowerCase()
  const results: RuleEntry[] = []

  for (const section of RULES_SECTIONS) {
    for (const rule of section.rules) {
      const score =
        (rule.title.toLowerCase().includes(q) ? 3 : 0) +
        (rule.titleFr.toLowerCase().includes(q) ? 3 : 0) +
        (rule.ref.toLowerCase().includes(q) ? 2 : 0) +
        (rule.content.toLowerCase().includes(q) ? 1 : 0) +
        (rule.contentFr.toLowerCase().includes(q) ? 1 : 0) +
        (rule.tags.some(t => t.toLowerCase().includes(q)) ? 2 : 0)

      if (score > 0) results.push({ ...rule, section: section.id })
    }
  }

  return results.sort((a, b) => {
    const aScore =
      (a.title.toLowerCase().includes(q) ? 3 : 0) +
      (a.titleFr.toLowerCase().includes(q) ? 3 : 0) +
      (a.tags.some(t => t.toLowerCase().includes(q)) ? 2 : 0)
    const bScore =
      (b.title.toLowerCase().includes(q) ? 3 : 0) +
      (b.titleFr.toLowerCase().includes(q) ? 3 : 0) +
      (b.tags.some(t => t.toLowerCase().includes(q)) ? 2 : 0)
    return bScore - aScore
  })
}

export function getSectionById(id: string): Section | undefined {
  return RULES_SECTIONS.find(s => s.id === id)
}

export function getRuleById(ruleId: string): { rule: RuleEntry; section: Section } | undefined {
  for (const section of RULES_SECTIONS) {
    const rule = section.rules.find(r => r.id === ruleId)
    if (rule) return { rule, section }
  }
  return undefined
}

# WarhFAQ — Warhammer 40,000 Rules Companion

Application web interactive de référence pour les règles de Warhammer 40,000 (10e édition). Conçue pour être utilisée pendant une partie sur téléphone ou sur internet.

## Fonctionnalités

### 🔍 Recherche
Recherche full-text dans toutes les règles, en français et en anglais. Résultats instantanés avec lien direct vers la section concernée.

### 🎮 Guide de Partie
Guide interactif étape par étape pour les 5 phases d'un tour de bataille :
- Phase de Commandement (gain CP, choc de bataille)
- Phase de Mouvement (types de déplacement)
- Phase de Tirs (tir normal, assaut, courte portée, indirect)
- Phase de Charge (jet de charge 2D6, règles de mouvement)
- Phase de Combat (Frappe en Premier, resserrement, consolidation)

Compteur de tours (1–5), progression visuelle, bascule FR/EN.

### 📖 Toutes les Règles
Navigation par section dans les Core Rules (sections 01–24). Filtre par catégorie :
- **Règles de Base** — Concepts, Fiches de profil, Mouvement, Attaques, Séquence d'attaque
- **Tour de Bataille** — Les 5 phases en détail
- **Terrain & Tactiques** — Terrain, Objectifs, Stratagèmes, Actions
- **Règles Avancées** — Monstres/Véhicules, Transports, Unités attachées, Réserves stratégiques
- **Référence** — Capacités fondamentales, mots-clés d'armes

Chaque règle est expandable avec le texte complet en FR et EN, la référence de section et le numéro de page du PDF source.

### 📋 Référence Rapide
Tableaux condensés consultables par onglet :
- Tableau des blessures (Force vs Résistance) + séquence d'attaque complète avec tous les mots-clés d'armes
- Types de déplacement, cohésion, engagement
- Types de tirs (normal, assaut, courte portée, indirect, tir instantané)
- Catégories de terrain, couvert, objectifs
- Timing de tous les stratagèmes fondamentaux

### 📜 Stratagèmes
Liste des 9 stratagèmes fondamentaux disponibles pour tous les joueurs, avec filtre par phase de déclenchement. Rappel des règles d'utilisation (1 fois par phase, 1 unité par phase, pas sur les unités Choquées).

## Stack technique

- **Next.js 16** (App Router) — TypeScript
- **Tailwind CSS 4** — thème dark grimdark
- **PWA-ready** — `manifest.json` inclus, affichage standalone sur mobile
- Aucune dépendance backend, aucune base de données — tout statique côté client

## Installation et démarrage

```bash
npm install
npm run dev
```

L'app démarre sur `http://localhost:3000` (ou le prochain port libre).

Sur le même réseau Wi-Fi, accessible depuis un téléphone via l'IP locale affichée au démarrage (`http://192.168.x.x:3000`).

## Déploiement

L'app est exportée en statique (`output: 'export'`) — 29 pages HTML pré-générées, servies par nginx. Aucun runtime Node.js nécessaire en production.

### VPS avec Docker + Traefik

Le `docker-compose.yml` inclus suppose un réseau Docker externe `traefik-net` avec Traefik en frontal (entrypoint `websecure`, certresolver `myresolver`).

**Première mise en production :**

```bash
# 1. Créer le dossier sur le serveur
ssh user@votre-serveur "mkdir -p /srv/warhfaq"

# 2. Uploader le compose
scp docker-compose.yml user@votre-serveur:/srv/warhfaq/

# 3. Adapter le domaine dans docker-compose.yml
#    Remplacer warhfaq.davidmottet.com par votre domaine

# 4. Créer l'archive source et l'envoyer
tar --exclude='.git' --exclude='node_modules' --exclude='.next' \
    --exclude='out' --exclude='*.pdf' --exclude='rules_raw.json' \
    -czf /tmp/warhfaq-src.tar.gz .
scp /tmp/warhfaq-src.tar.gz user@votre-serveur:/srv/warhfaq/

# 5. Builder l'image et démarrer sur le serveur
ssh user@votre-serveur "
  mkdir -p /srv/warhfaq/src
  tar -xzf /srv/warhfaq/warhfaq-src.tar.gz -C /srv/warhfaq/src/
  docker build -t warhfaq:latest /srv/warhfaq/src/
  docker compose -f /srv/warhfaq/docker-compose.yml up -d
  rm /srv/warhfaq/warhfaq-src.tar.gz
"
```

**Mise à jour après modification du code :**

```bash
tar --exclude='.git' --exclude='node_modules' --exclude='.next' \
    --exclude='out' --exclude='*.pdf' --exclude='rules_raw.json' \
    -czf /tmp/warhfaq-src.tar.gz .
scp /tmp/warhfaq-src.tar.gz user@votre-serveur:/srv/warhfaq/

ssh user@votre-serveur "
  tar -xzf /srv/warhfaq/warhfaq-src.tar.gz -C /srv/warhfaq/src/
  docker build -t warhfaq:latest /srv/warhfaq/src/
  docker compose -f /srv/warhfaq/docker-compose.yml up -d --force-recreate
  rm /srv/warhfaq/warhfaq-src.tar.gz
"
```

### Vercel (alternative gratuite)

```bash
npm i -g vercel
vercel
```

## Ajouter des règles / documents

Toutes les règles sont définies dans `lib/rules-data.ts` sous forme de TypeScript structuré. Pour ajouter des règles d'un Codex :

1. Ajouter une nouvelle entrée dans le tableau `RULES_SECTIONS` de `lib/rules-data.ts`
2. Renseigner `id`, `number`, `title`, `titleFr`, `category`, `color`, `icon`, `rules[]`
3. Chaque règle a `ref`, `content` (EN), `contentFr` (FR), `tags` (pour la recherche), `pageRef` (optionnel)

## Structure du projet

```
warhfaq/
├── app/
│   ├── layout.tsx              # Layout global, NavBar, metadata
│   ├── page.tsx                # Accueil + recherche full-text
│   ├── game/page.tsx           # Guide de partie interactif (5 phases)
│   ├── rules/
│   │   ├── page.tsx            # Liste de toutes les sections
│   │   └── [sectionId]/
│   │       └── page.tsx        # Section de règles détaillée
│   ├── reference/page.tsx      # Tableaux de référence rapide
│   └── stratagems/page.tsx     # Stratagèmes fondamentaux
├── components/
│   └── NavBar.tsx              # Navigation desktop (top) + mobile (bottom)
├── lib/
│   └── rules-data.ts           # Toutes les règles structurées + moteur de recherche
└── public/
    └── manifest.json           # PWA manifest (installable sur téléphone)
```

## Source

Règles extraites des **Warhammer 40,000 Core Rules** (10e édition, 88 pages). Warhammer 40,000 est une marque déposée de Games Workshop Ltd. Ce projet est non-officiel et non-affilié à Games Workshop.

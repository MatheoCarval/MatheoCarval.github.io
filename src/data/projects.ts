import type { T } from './i18n';

export type Project = {
  slug: string;
  name: T;
  tagline: T;
  period?: T;
  context: T;
  team: T;
  role: T;
  stack: string[]; // ids from stack.ts
  highlights: T[];
  did: T[];
  links: { label: T; href: string }[];
  /** Smaller projects get a short entry with no detail list. */
  small?: boolean;
  /** URL that can be loaded in an iframe so visitors can try the project in the page. */
  playable?: { url: string; poster: string; notice: T };
};

const CESI = (module?: { en: string; fr: string }): T =>
  module
    ? { en: `School project at CESI, ${module.en}`, fr: `Projet d’école au CESI, ${module.fr}` }
    : { en: 'School project at CESI', fr: 'Projet d’école au CESI' };

export const projects: Project[] = [
  {
    slug: 'rift-rogue',
    name: 'Rift Rogue',
    tagline: {
      en: 'A League of Legends fan roguelite that runs in the browser',
      fr: 'Un roguelite fan de League of Legends qui tourne dans le navigateur',
    },
    period: '2026',
    context: { en: 'Personal project, non-commercial', fr: 'Projet personnel, non commercial' },
    team: { en: 'Solo', fr: 'Seul' },
    role: { en: 'Design, code, pixel art and deployment', fr: 'Conception, code, pixel art et déploiement' },
    stack: ['typescript', 'phaser', 'vite', 'nodejs'],
    highlights: [
      { en: 'Playable in the browser', fr: 'Jouable dans le navigateur' },
      { en: '6 characters, 4 regions', fr: '6 personnages, 4 régions' },
      { en: 'Pixel art drawn by me', fr: 'Pixel art dessiné par moi' },
    ],
    did: [
      {
        en: '6 playable characters, 4 regions, bosses with telegraphed attacks, items, runes and a shop. Every run can be replayed from its seed.',
        fr: '6 personnages jouables, 4 régions, des boss aux attaques annoncées, objets, runes et boutique. Chaque partie peut être rejouée à partir de sa graine.',
      },
      {
        en: 'Game rules kept apart from the rendering so they can be unit tested, and game content described in data files checked against schemas.',
        fr: 'Règles du jeu séparées du rendu pour pouvoir les tester, et contenu du jeu décrit dans des fichiers de données validés par des schémas.',
      },
      {
        en: 'Pixel art I draw myself, plus my own tools to go faster: sprite and sound generators, an image-to-pixel-art converter, and a bot that plays a full run to catch regressions.',
        fr: 'Pixel art que je dessine moi-même, plus mes propres outils pour aller plus vite : générateurs de sprites et de sons, convertisseur image vers pixel art, et un bot qui joue une partie complète pour détecter les régressions.',
      },
      {
        en: 'Type checks, lint and tests on every change, with automatic deployment to Cloudflare.',
        fr: 'Typage, lint et tests à chaque modification, avec déploiement automatique sur Cloudflare.',
      },
    ],
    links: [{ label: { en: 'Open the game', fr: 'Ouvrir le jeu' }, href: 'https://rift-rogue.feitan-zoldic.workers.dev/' }],
    playable: {
      url: 'https://rift-rogue.feitan-zoldic.workers.dev/',
      poster: '/img/rift-rogue.png',
      notice: {
        en: 'Rift Rogue was created under Riot Games’ “Legal Jibber Jabber” policy using assets owned by Riot Games. Riot Games does not endorse or sponsor this project.',
        fr: 'Rift Rogue a été créé dans le cadre de la politique « Legal Jibber Jabber » de Riot Games, avec des ressources appartenant à Riot Games. Riot Games ne cautionne ni ne parraine ce projet.',
      },
    },
  },
  {
    slug: 'chu-lakehouse',
    name: { en: 'Hospital Data Lakehouse', fr: 'Lakehouse de données hospitalières' },
    tagline: {
      en: 'A healthcare data warehouse and decision dashboard',
      fr: 'Un entrepôt de données de santé et un tableau de bord décisionnel',
    },
    period: { en: 'Oct – Nov 2026', fr: 'oct. – nov. 2026' },
    context: CESI({ en: 'Big Data', fr: 'Big Data' }),
    team: { en: 'Team of 4', fr: 'Équipe de 4' },
    role: { en: 'Project setup, API and dashboard', fr: 'Mise en place du projet, API et tableau de bord' },
    stack: ['python', 'spark', 'airflow', 'trino', 'fastapi', 'react', 'docker'],
    highlights: [
      { en: '25 million records', fr: '25 millions d’enregistrements' },
      { en: '8 health indicators', fr: '8 indicateurs de santé' },
      { en: '3 user roles', fr: '3 rôles utilisateurs' },
    ],
    did: [
      {
        en: 'Set up the repository and its conventions, and wrote the backlog the team worked from.',
        fr: 'Mise en place du dépôt et de ses conventions, et rédaction du backlog de l’équipe.',
      },
      {
        en: 'Authenticated REST API in FastAPI over Trino, with the endpoints behind the 8 indicators.',
        fr: 'API REST authentifiée en FastAPI au-dessus de Trino, avec les endpoints des 8 indicateurs.',
      },
      {
        en: 'React dashboard with a colour-blind-safe palette, sortable tables, quick search and keyboard access.',
        fr: 'Tableau de bord React avec palette adaptée aux daltoniens, tableaux triables, recherche rapide et navigation au clavier.',
      },
      {
        en: 'Production setup: roles for clinicians, management and engineers, and HTTPS.',
        fr: 'Mise en production : rôles pour les soignants, la direction et les ingénieurs, et HTTPS.',
      },
    ],
    links: [{ label: { en: 'Repository', fr: 'Dépôt' }, href: 'https://github.com/MatheoCarval/Big-Data' }],
  },
  {
    slug: 'breezy',
    name: 'Breezy',
    tagline: {
      en: 'A microblogging social network with a web app, a mobile app and a Go back end',
      fr: 'Un réseau social de microblogging avec app web, app mobile et back-end en Go',
    },
    period: { en: 'Jun 2026', fr: 'juin 2026' },
    context: CESI(),
    team: { en: 'Team of 4', fr: 'Équipe de 4' },
    role: { en: 'Full-stack developer', fr: 'Développeur full-stack' },
    stack: ['go', 'react', 'typescript', 'postgresql', 'capacitor', 'docker'],
    highlights: [
      { en: 'Go microservices', fr: 'Microservices Go' },
      { en: 'Web, Android and iOS', fr: 'Web, Android et iOS' },
      { en: 'Tests and CI/CD', fr: 'Tests et CI/CD' },
    ],
    did: [
      {
        en: 'Web app in React: settings pages, French and English translations, quotes and reposts.',
        fr: 'App web en React : pages de paramètres, traductions français et anglais, citations et repartages.',
      },
      {
        en: 'Go services for posts and users, including moderation sanctions with durations and notifications.',
        fr: 'Services Go des posts et des utilisateurs, avec sanctions de modération à durée et notifications.',
      },
      {
        en: 'Automated builds of the Android and iOS apps with Capacitor.',
        fr: 'Builds automatisés des apps Android et iOS avec Capacitor.',
      },
      {
        en: 'API tests and a CI/CD pipeline, plus fixes to the Docker and deployment setup.',
        fr: 'Tests de l’API et pipeline CI/CD, plus corrections de la configuration Docker et du déploiement.',
      },
    ],
    links: [],
  },
  {
    slug: 'easysave',
    name: 'EasySave',
    tagline: {
      en: 'Backup software, from a console app to an Avalonia desktop app',
      fr: 'Un logiciel de sauvegarde, de l’app console à l’app de bureau Avalonia',
    },
    period: { en: 'Jan – Mar 2026', fr: 'janv. – mars 2026' },
    context: CESI({ en: 'software engineering', fr: 'génie logiciel' }),
    team: { en: 'Team of 7', fr: 'Équipe de 7' },
    role: { en: 'Core developer', fr: 'Développeur principal' },
    stack: ['csharp', 'dotnet', 'avalonia'],
    highlights: [
      { en: 'Full and differential backups', fr: 'Sauvegardes complètes et différentielles' },
      { en: 'Parallel jobs', fr: 'Tâches en parallèle' },
      { en: '3 versions released', fr: '3 versions livrées' },
    ],
    did: [
      {
        en: 'Backup engine: saved jobs, several source folders, full and differential modes.',
        fr: 'Moteur de sauvegarde : tâches enregistrées, plusieurs dossiers sources, modes complet et différentiel.',
      },
      {
        en: 'Parallel jobs that can each be paused and resumed, with a transfer limit and priority file types.',
        fr: 'Tâches en parallèle, chacune avec pause et reprise, limite de transfert et types de fichiers prioritaires.',
      },
      {
        en: 'Move from a console interface to an Avalonia desktop app with live progress bars.',
        fr: 'Passage d’une interface console à une app de bureau Avalonia avec barres de progression en direct.',
      },
      {
        en: 'A reusable logging library: daily JSON and XML logs with rotation, and remote logging with a local fallback.',
        fr: 'Une bibliothèque de journalisation réutilisable : journaux quotidiens JSON et XML avec rotation, et journalisation distante avec repli local.',
      },
      {
        en: 'All of it covered by unit tests that run in CI.',
        fr: 'Le tout couvert par des tests unitaires lancés en CI.',
      },
    ],
    links: [{ label: { en: 'Repository', fr: 'Dépôt' }, href: 'https://github.com/MatheoCarval/Projet-EasySave' }],
  },
  {
    slug: 'vehicle-routing',
    name: { en: 'Delivery route optimisation', fr: 'Optimisation de tournées' },
    tagline: {
      en: 'Vehicle routing with time windows, solved on real road maps',
      fr: 'Tournées de véhicules avec fenêtres horaires, résolues sur de vraies cartes routières',
    },
    period: { en: 'Mar – Apr 2026', fr: 'mars – avr. 2026' },
    context: CESI({ en: 'operations research', fr: 'recherche opérationnelle' }),
    team: { en: 'Team of 4', fr: 'Équipe de 4' },
    role: { en: 'Instance generator and ALNS solver', fr: 'Générateur d’instances et solveur ALNS' },
    stack: ['python'],
    highlights: [
      { en: 'ALNS, Clarke-Wright, genetic', fr: 'ALNS, Clarke-Wright, génétique' },
      { en: 'Real OpenStreetMap roads', fr: 'Routes OpenStreetMap réelles' },
    ],
    did: [
      {
        en: 'Test cases generated from real OpenStreetMap road networks, with shortest paths computed by Dijkstra.',
        fr: 'Cas de test générés à partir de vrais réseaux routiers OpenStreetMap, plus courts chemins calculés par Dijkstra.',
      },
      {
        en: 'Improved the Adaptive Large Neighbourhood Search (ALNS) solver and compared it with Clarke-Wright and genetic algorithms.',
        fr: 'Amélioration du solveur ALNS (Adaptive Large Neighbourhood Search), comparé aux algorithmes Clarke-Wright et génétiques.',
      },
      {
        en: 'Final report: mathematical model, proof that the problem is NP-hard, and benchmark.',
        fr: 'Rapport final : modèle mathématique, preuve que le problème est NP-difficile, et benchmark.',
      },
    ],
    links: [{ label: { en: 'Repository', fr: 'Dépôt' }, href: 'https://github.com/MatheoCarval/Recherche_Operationnelle' }],
  },
  {
    slug: 'chess',
    name: { en: 'Chess game', fr: 'Jeu d’échecs' },
    tagline: { en: 'A chess game built with Unity', fr: 'Un jeu d’échecs réalisé sous Unity' },
    period: '2024',
    context: { en: 'Personal project', fr: 'Projet personnel' },
    team: { en: 'Solo', fr: 'Seul' },
    role: { en: 'Everything', fr: 'Tout' },
    stack: ['unity', 'csharp'],
    highlights: [],
    did: [],
    links: [],
    small: true,
  },
  {
    slug: 'graphs',
    name: { en: 'Königsberg bridges and Chinese postman', fr: 'Ponts de Königsberg et postier chinois' },
    tagline: {
      en: 'Two classic graph problems worked through in a notebook',
      fr: 'Deux problèmes classiques de graphes traités dans un notebook',
    },
    context: CESI(),
    team: { en: 'School', fr: 'École' },
    role: { en: 'Analysis and code', fr: 'Analyse et code' },
    stack: ['python', 'jupyter'],
    highlights: [],
    did: [],
    links: [],
    small: true,
  },
];

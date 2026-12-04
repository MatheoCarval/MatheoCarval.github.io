import type { T } from './i18n';

export type TeamId = 'it' | 'hr' | 'recovery' | 'staff' | 'bizfin';

/** The teams that use my work at Hérault Logement, in display order. */
export const teams: { id: TeamId; label: T }[] = [
  { id: 'it', label: { en: 'IT department', fr: 'DSI' } },
  { id: 'hr', label: { en: 'Human resources', fr: 'Ressources humaines' } },
  { id: 'recovery', label: { en: 'Debt recovery', fr: 'Recouvrement des impayés' } },
  { id: 'staff', label: { en: 'All staff', fr: 'Tous les collaborateurs' } },
  { id: 'bizfin', label: { en: 'Business and Finance', fr: 'Affaires et Finances' } },
];

export type Delivery = {
  title: T;
  team: TeamId;
  what: T;
  tools: string[]; // ids from stack.ts
  status: 'live' | 'building' | 'next';
};

export type Job = {
  org: string;
  role: T;
  period: T;
  place: string;
  context: T;
  summary: T;
  deliveries: Delivery[];
  tools: string[];
};

export const jobs: Job[] = [
  {
    org: 'Hérault Logement',
    role: { en: 'Software & Data Apprentice', fr: 'Apprenti développeur logiciel et data' },
    period: { en: 'Oct 2025 – now', fr: 'oct. 2025 – aujourd’hui' },
    place: 'Montpellier',
    context: {
      en: 'Public social housing provider, 10,000+ homes and about 230 staff. I work in the software team of the IT department.',
      fr: 'Bailleur social, plus de 10 000 logements et environ 230 salariés. Je travaille dans l’équipe logiciel de la DSI.',
    },
    summary: {
      en: 'I gather needs with business teams, then build the tools, data flows, alerts and reports they use every day.',
      fr: 'Je recueille les besoins des équipes métier, puis je construis les outils, flux de données, alertes et rapports qu’elles utilisent au quotidien.',
    },
    deliveries: [
      {
        title: { en: 'Microsoft 365 usage analytics', fr: 'Analyse de l’usage Microsoft 365' },
        team: 'it',
        what: {
          en: 'Python pipelines load Microsoft 365 data from the Graph API into AWS S3 and Athena. A star-schema model feeds Power BI reports covering 250+ users, which find unused Teams and SharePoint storage.',
          fr: 'Des pipelines Python chargent les données Microsoft 365 de l’API Graph dans AWS S3 et Athena. Un modèle en étoile alimente des rapports Power BI couvrant plus de 250 utilisateurs, qui repèrent le stockage Teams et SharePoint inutilisé.',
        },
        tools: ['python', 'msgraph', 's3', 'athena', 'powerbi'],
        status: 'live',
      },
      {
        title: { en: 'IT service dashboards', fr: 'Tableaux de bord du service informatique' },
        team: 'it',
        what: {
          en: 'Power BI dashboards and DAX measures on GLPI service-desk tickets, contracts and certificates.',
          fr: 'Tableaux de bord Power BI et mesures DAX sur les tickets du support, contrats et certificats GLPI.',
        },
        tools: ['powerbi', 'glpi'],
        status: 'live',
      },
      {
        title: { en: 'System administration', fr: 'Administration système' },
        team: 'it',
        what: {
          en: 'Debian servers, Docker deployment of a Symfony app with LDAP and PostgreSQL, Active Directory tasks automated in PowerShell.',
          fr: 'Serveurs Debian, déploiement Docker d’une app Symfony avec LDAP et PostgreSQL, tâches Active Directory automatisées en PowerShell.',
        },
        tools: ['debian', 'docker', 'symfony', 'powershell', 'activedirectory'],
        status: 'live',
      },
      {
        title: { en: 'IT infrastructure map', fr: 'Cartographie de l’infrastructure informatique' },
        team: 'it',
        what: {
          en: 'A Rust and React tool that maps the IT infrastructure by consolidating data from the GLPI, Entra ID and Centreon APIs.',
          fr: 'Un outil en Rust et React qui cartographie l’infrastructure informatique en consolidant les données des API GLPI, Entra ID et Centreon.',
        },
        tools: ['rust', 'react', 'glpi', 'entra'],
        status: 'building',
      },
      {
        title: { en: 'Trial-period alerts', fr: 'Alertes de fin de période d’essai' },
        team: 'hr',
        what: {
          en: 'A Pentaho workflow crosses the HR Excel file with Active Directory and emails the alerts.',
          fr: 'Un workflow Pentaho croise le fichier Excel RH avec l’Active Directory et envoie les alertes par email.',
        },
        tools: ['pentaho', 'sql', 'activedirectory', 'excel'],
        status: 'live',
      },
      {
        title: { en: 'Move-out inspection alerts', fr: 'Alertes états des lieux' },
        team: 'recovery',
        what: {
          en: 'A daily alert lists the move-out inspections that reach €1,000 or more. With the HR alerts, it saves several hours of manual checks each month.',
          fr: 'Une alerte quotidienne liste les états des lieux de sortie de 1 000 € ou plus. Avec les alertes RH, elle économise plusieurs heures de vérifications manuelles par mois.',
        },
        tools: ['pentaho', 'sql'],
        status: 'live',
      },
      {
        title: { en: 'Intranet redesign and backup server', fr: 'Refonte de l’intranet et serveur de secours' },
        team: 'staff',
        what: {
          en: 'A new version of the company intranet with Power Apps and SharePoint, and a backup Debian server.',
          fr: 'Une nouvelle version de l’intranet avec Power Apps et SharePoint, et un serveur Debian de secours.',
        },
        tools: ['powerapps', 'sharepoint', 'debian'],
        status: 'live',
      },
      {
        title: { en: 'New Power BI reports', fr: 'Nouveaux rapports Power BI' },
        team: 'bizfin',
        what: {
          en: 'Extending the Power BI reports to two more departments.',
          fr: 'Extension des rapports Power BI à deux nouvelles directions.',
        },
        tools: ['powerbi'],
        status: 'next',
      },
    ],
    tools: ['entra', 'ldap', 'postgresql', 'glpi', 'activedirectory'],
  },
  {
    org: 'IUT Valence',
    role: { en: 'Web Developer Apprentice', fr: 'Apprenti développeur web' },
    period: { en: 'Sep 2024 – Jul 2025', fr: 'sept. 2024 – juil. 2025' },
    place: 'Valence',
    context: { en: 'University institute of technology, IT department.', fr: 'Institut universitaire de technologie, service informatique.' },
    summary: {
      en: 'Built a grade management app in Symfony and PostgreSQL that replaced linked Excel files, used by 20 teachers for 200 students. Moved the average calculations from page load to data import, and maintained the intranet and a speed-meeting app.',
      fr: 'Application de gestion des notes en Symfony et PostgreSQL, qui a remplacé des fichiers Excel liés, utilisée par 20 enseignants pour 200 étudiants. Calcul des moyennes déplacé du chargement des pages vers l’import des données, et maintenance de l’intranet et d’une app de speed-meeting.',
    },
    deliveries: [],
    tools: ['symfony', 'php', 'postgresql'],
  },
  {
    org: 'Ing’Europ',
    role: { en: 'Software Developer Intern', fr: 'Stagiaire développeur logiciel' },
    period: { en: 'Apr – Jun 2024', fr: 'avr. – juin 2024' },
    place: 'Valence',
    context: { en: 'Street-lighting department.', fr: 'Service éclairage public.' },
    summary: {
      en: 'Rebuilt a street-lighting audit tool in Symfony, with a Python importer for Excel survey data and PDF reports for several municipalities.',
      fr: 'Refonte d’un outil d’audit de l’éclairage public en Symfony, avec un import Python des relevés Excel et des rapports PDF pour plusieurs communes.',
    },
    deliveries: [],
    tools: ['symfony', 'php', 'python', 'excel'],
  },
];

/** Every tool a job used, from its deliveries and its own list. */
export const jobTools = (job: Job) => [...new Set([...job.tools, ...job.deliveries.flatMap((d) => d.tools)])];

/** Deliveries of a job grouped by the team that uses them, in team order. */
export const byTeam = (job: Job) =>
  teams
    .map((team) => ({ team, items: job.deliveries.filter((d) => d.team === team.id) }))
    .filter((g) => g.items.length > 0);

export type Stage = { label: T; items: { name: T; tool?: string; icon?: 'mail' | 'doc'; note?: T }[] };
export type Track = { id: 'software' | 'data'; title: T; where: T; stages: Stage[] };

/**
 * The two sides of my work, each drawn as a flow from storage to what people use.
 * Stages are linked as a whole: this does not claim which item feeds which.
 */
export const tracks: Track[] = [
  {
    id: 'software',
    title: { en: 'Software development', fr: 'Développement logiciel' },
    where: {
      en: 'Hérault Logement, IUT Valence, Ing’Europ, CESI projects, Rift Rogue',
      fr: 'Hérault Logement, IUT de Valence, Ing’Europ, projets CESI, Rift Rogue',
    },
    stages: [
      {
        label: { en: 'Database', fr: 'Base de données' },
        items: [{ name: 'PostgreSQL', tool: 'postgresql' }, { name: 'MySQL', tool: 'mysql' }],
      },
      {
        label: { en: 'Back end', fr: 'Back-end' },
        items: [
          { name: 'Symfony', tool: 'symfony', note: 'PHP' },
          { name: 'Go', tool: 'go' },
          { name: 'FastAPI', tool: 'fastapi', note: 'Python' },
          { name: '.NET', tool: 'dotnet', note: 'C#' },
          { name: 'Rust', tool: 'rust' },
        ],
      },
      {
        label: { en: 'Front end', fr: 'Front-end' },
        items: [{ name: 'React', tool: 'react' }, { name: 'Angular', tool: 'angular' }, { name: 'TypeScript', tool: 'typescript' }],
      },
      {
        label: { en: 'Shipped', fr: 'Livré' },
        items: [
          { name: { en: 'Web apps', fr: 'Apps web' }, icon: 'doc', note: 'Symfony, React' },
          { name: { en: 'Mobile app', fr: 'App mobile' }, tool: 'capacitor', note: 'Android, iOS' },
          { name: { en: 'Desktop app', fr: 'App de bureau' }, tool: 'avalonia' },
          { name: { en: 'Browser game', fr: 'Jeu navigateur' }, tool: 'phaser' },
        ],
      },
    ],
  },
  {
    id: 'data',
    title: { en: 'Data engineering', fr: 'Data engineering' },
    where: { en: 'Hérault Logement, CESI projects', fr: 'Hérault Logement, projets CESI' },
    stages: [
      {
        label: { en: 'Sources', fr: 'Sources' },
        items: [
          { name: 'GLPI', tool: 'glpi' },
          { name: 'Active Directory', tool: 'activedirectory' },
          { name: 'Microsoft 365', tool: 'msgraph', note: 'Graph API' },
          { name: 'Excel', tool: 'excel' },
        ],
      },
      {
        label: { en: 'Processing', fr: 'Traitement' },
        items: [
          { name: 'Pentaho PDI', tool: 'pentaho', note: 'ETL' },
          { name: 'Python', tool: 'python' },
          { name: 'Spark', tool: 'spark' },
          { name: 'Airflow', tool: 'airflow' },
        ],
      },
      {
        label: { en: 'Data lake', fr: 'Data lake' },
        items: [{ name: 'AWS S3', tool: 's3' }, { name: 'Athena', tool: 'athena', note: 'SQL' }, { name: 'Trino', tool: 'trino' }],
      },
      {
        label: { en: 'Delivered', fr: 'Livré' },
        items: [
          { name: { en: 'Email alerts', fr: 'Alertes email' }, icon: 'mail' },
          { name: 'Power BI', tool: 'powerbi', note: 'DAX' },
        ],
      },
    ],
  },
];

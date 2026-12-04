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
      en: 'Public housing provider. I work in the software team of the IT department.',
      fr: 'Bailleur social. Je travaille dans l’équipe logiciel de la DSI.',
    },
    summary: {
      en: 'I gather needs with business teams, then build the data flows, alerts and reports they use every day.',
      fr: 'Je recueille les besoins des équipes métier, puis je construis les flux de données, alertes et rapports qu’elles utilisent au quotidien.',
    },
    deliveries: [
      {
        title: { en: 'GLPI and Active Directory data lake', fr: 'Data lake GLPI et Active Directory' },
        team: 'it',
        what: {
          en: 'Pipelines that load GLPI and Active Directory data into AWS S3, queried through Athena and Hive, with a daily supervision report.',
          fr: 'Pipelines qui chargent les données GLPI et Active Directory dans AWS S3, interrogées via Athena et Hive, avec un rapport de supervision quotidien.',
        },
        tools: ['pentaho', 's3', 'athena', 'hive'],
        status: 'live',
      },
      {
        title: { en: 'Microsoft 365 usage analytics', fr: 'Analyse de l’usage Microsoft 365' },
        team: 'it',
        what: {
          en: 'Python scripts load Microsoft 365 data from the Graph API into AWS S3 and Athena, then a star-schema model and a Power BI report find unused Teams and SharePoint storage.',
          fr: 'Des scripts Python chargent les données Microsoft 365 de l’API Graph dans AWS S3 et Athena, puis un modèle en étoile et un rapport Power BI repèrent le stockage Teams et SharePoint inutilisé.',
        },
        tools: ['python', 'msgraph', 's3', 'athena', 'powerbi'],
        status: 'live',
      },
      {
        title: { en: 'IT service dashboards', fr: 'Tableaux de bord du service informatique' },
        team: 'it',
        what: {
          en: 'Power BI dashboards and DAX measures on GLPI tickets, contracts and certificates.',
          fr: 'Tableaux de bord Power BI et mesures DAX sur les tickets, contrats et certificats GLPI.',
        },
        tools: ['powerbi', 'glpi'],
        status: 'live',
      },
      {
        title: { en: 'System administration', fr: 'Administration système' },
        team: 'it',
        what: {
          en: 'Debian servers, Docker deployment of a Symfony app with LDAP and PostgreSQL, PowerShell audits of Active Directory.',
          fr: 'Serveurs Debian, déploiement Docker d’une app Symfony avec LDAP et PostgreSQL, audits Active Directory en PowerShell.',
        },
        tools: ['debian', 'docker', 'symfony', 'powershell'],
        status: 'live',
      },
      {
        title: { en: 'Information system map', fr: 'Cartographie du système d’information' },
        team: 'it',
        what: {
          en: 'A Rust and React tool that maps the information system from GLPI and Entra ID data.',
          fr: 'Un outil en Rust et React qui cartographie le SI à partir des données GLPI et Entra ID.',
        },
        tools: ['rust', 'react'],
        status: 'building',
      },
      {
        title: { en: 'Trial-period alerts', fr: 'Alertes de fin de période d’essai' },
        team: 'hr',
        what: {
          en: 'A Pentaho workflow crosses the HR Excel file with Active Directory and emails the alerts.',
          fr: 'Un workflow Pentaho croise le fichier Excel RH avec l’Active Directory et envoie les alertes par email.',
        },
        tools: ['pentaho', 'activedirectory', 'excel'],
        status: 'live',
      },
      {
        title: { en: 'Move-out inspection alerts', fr: 'Alertes états des lieux' },
        team: 'recovery',
        what: {
          en: 'A daily alert lists the move-out inspections that reach €1,000 or more.',
          fr: 'Une alerte quotidienne liste les états des lieux de sortie de 1 000 € ou plus.',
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
    role: { en: 'Web developer, work-study', fr: 'Développeur web, en alternance' },
    period: { en: '2024 – 2025', fr: '2024 – 2025' },
    place: 'Valence',
    context: { en: 'University institute of technology.', fr: 'Institut universitaire de technologie.' },
    summary: {
      en: 'Specified, built and deployed several Symfony web applications in Scrum, and designed their relational databases.',
      fr: 'Spécification, développement et déploiement de plusieurs applications web Symfony en Scrum, et conception de leurs bases de données relationnelles.',
    },
    deliveries: [],
    tools: ['symfony', 'php', 'sql'],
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
      en: 'IUT Valence, Hérault Logement, CESI projects, Rift Rogue',
      fr: 'IUT de Valence, Hérault Logement, projets CESI, Rift Rogue',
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
        ],
      },
      {
        label: { en: 'Data lake', fr: 'Data lake' },
        items: [{ name: 'AWS S3', tool: 's3' }, { name: 'Athena / Hive', tool: 'athena', note: 'SQL' }],
      },
      {
        label: { en: 'Delivered', fr: 'Livré' },
        items: [
          { name: { en: 'Email alerts', fr: 'Alertes email' }, icon: 'mail' },
          { name: 'Power BI', tool: 'powerbi', note: 'DAX' },
          { name: { en: 'Daily reports', fr: 'Rapports quotidiens' }, icon: 'doc' },
        ],
      },
    ],
  },
];

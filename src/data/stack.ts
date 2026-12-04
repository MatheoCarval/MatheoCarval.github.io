import type { T } from './i18n';
import { projects } from './projects';
import { jobs, jobTools } from './experience';

export type Tool = {
  id: string;
  name: string;
  /** Full-colour logo (Iconify name). */
  color?: string;
  /** One-colour logo that takes the text colour (Iconify name). */
  mono?: string;
  /** Brand colour used when only a one-colour logo exists. */
  brand?: string;
  /** Short text shown when no logo exists. */
  short?: string;
};

// Logos come from Iconify sets installed locally (devicon, logos, simple-icons, devicon-plain).
export const tools: Record<string, Tool> = Object.fromEntries(
  (
    [
      // Languages
      { id: 'python', name: 'Python', color: 'devicon:python', mono: 'simple-icons:python' },
      { id: 'sql', name: 'SQL', short: 'SQL' },
      { id: 'php', name: 'PHP', color: 'devicon:php', mono: 'simple-icons:php' },
      { id: 'typescript', name: 'TypeScript', color: 'devicon:typescript', mono: 'simple-icons:typescript' },
      { id: 'javascript', name: 'JavaScript', color: 'devicon:javascript', mono: 'simple-icons:javascript' },
      { id: 'csharp', name: 'C#', color: 'devicon:csharp', mono: 'devicon-plain:csharp' },
      { id: 'java', name: 'Java', color: 'devicon:java', mono: 'devicon-plain:java' },
      { id: 'go', name: 'Go', color: 'devicon:go', mono: 'simple-icons:go' },
      { id: 'bash', name: 'Bash', color: 'devicon:bash', mono: 'simple-icons:gnubash' },
      { id: 'powershell', name: 'PowerShell', color: 'devicon:powershell', mono: 'simple-icons:powershell' },
      { id: 'rust', name: 'Rust', color: 'devicon:rust', mono: 'simple-icons:rust' },
      { id: 'html', name: 'HTML', color: 'devicon:html5', mono: 'simple-icons:html5' },
      { id: 'css', name: 'CSS', color: 'devicon:css3', mono: 'devicon-plain:css3' },
      { id: 'c', name: 'C', color: 'devicon:c', mono: 'simple-icons:c' },
      { id: 'cpp', name: 'C++', color: 'devicon:cplusplus', mono: 'simple-icons:cplusplus' },
      // Frameworks
      { id: 'symfony', name: 'Symfony', color: 'devicon:symfony', mono: 'simple-icons:symfony' },
      { id: 'react', name: 'React', color: 'devicon:react', mono: 'simple-icons:react' },
      { id: 'angular', name: 'Angular', color: 'devicon:angular', mono: 'simple-icons:angular' },
      { id: 'nodejs', name: 'Node.js', color: 'devicon:nodejs', mono: 'simple-icons:nodedotjs' },
      { id: 'dotnet', name: '.NET 8', color: 'logos:dotnet', mono: 'simple-icons:dotnet' },
      { id: 'avalonia', name: 'Avalonia', mono: 'simple-icons:avaloniaui', brand: '#8b44ac' },
      { id: 'phaser', name: 'Phaser', short: 'Ph' },
      { id: 'unity', name: 'Unity', color: 'devicon:unity', mono: 'simple-icons:unity' },
      { id: 'astro', name: 'Astro', color: 'devicon:astro', mono: 'simple-icons:astro' },
      { id: 'vite', name: 'Vite', color: 'devicon:vitejs', mono: 'simple-icons:vite' },
      { id: 'capacitor', name: 'Capacitor', color: 'devicon:capacitor', mono: 'simple-icons:capacitor' },
      { id: 'fastapi', name: 'FastAPI', color: 'devicon:fastapi', mono: 'simple-icons:fastapi' },
      // Databases
      { id: 'postgresql', name: 'PostgreSQL', color: 'devicon:postgresql', mono: 'simple-icons:postgresql' },
      { id: 'mysql', name: 'MySQL', color: 'devicon:mysql', mono: 'simple-icons:mysql' },
      { id: 'sqlserver', name: 'SQL Server', color: 'devicon:microsoftsqlserver', mono: 'simple-icons:microsoftsqlserver' },
      { id: 'athena', name: 'Athena', color: 'logos:aws-athena', short: 'Ath' },
      // Data and BI
      { id: 'pentaho', name: 'Pentaho PDI', short: 'PDI' },
      { id: 's3', name: 'AWS S3', color: 'logos:aws-s3', mono: 'simple-icons:amazons3' },
      { id: 'msgraph', name: 'Microsoft Graph', color: 'devicon:microsoftgraph', mono: 'devicon-plain:microsoftgraph' },
      { id: 'powerbi', name: 'Power BI', color: 'devicon:powerbi', mono: 'devicon-plain:powerbi' },
      { id: 'spark', name: 'Apache Spark', color: 'devicon:apachespark', mono: 'simple-icons:apachespark' },
      { id: 'airflow', name: 'Airflow', color: 'devicon:apacheairflow', mono: 'simple-icons:apacheairflow' },
      { id: 'trino', name: 'Trino', mono: 'simple-icons:trino', brand: '#dd00a1' },
      { id: 'jupyter', name: 'Jupyter', color: 'devicon:jupyter', mono: 'simple-icons:jupyter' },
      { id: 'excel', name: 'Excel', mono: 'simple-icons:microsoftexcel', brand: '#217346' },
      // Systems and DevOps
      { id: 'debian', name: 'Debian', color: 'devicon:debian', mono: 'simple-icons:debian' },
      { id: 'windows', name: 'Windows Server', color: 'devicon:windows11', mono: 'simple-icons:windows' },
      { id: 'activedirectory', name: 'Active Directory', short: 'AD' },
      { id: 'entra', name: 'Entra ID', short: 'ID' },
      { id: 'ldap', name: 'LDAP', short: 'LDAP' },
      { id: 'docker', name: 'Docker', color: 'devicon:docker', mono: 'simple-icons:docker' },
      { id: 'git', name: 'Git', color: 'devicon:git', mono: 'simple-icons:git' },
      { id: 'github', name: 'GitHub', color: 'devicon:github', mono: 'simple-icons:github' },
      { id: 'glpi', name: 'GLPI', short: 'GLPI' },
      { id: 'powerapps', name: 'Power Apps', mono: 'simple-icons:powerapps', brand: '#742774' },
      { id: 'sharepoint', name: 'SharePoint', mono: 'simple-icons:microsoftsharepoint', brand: '#0078d4' },
    ] as Tool[]
  ).map((t) => [t.id, t]),
);

export type Group = { id: string; label: T; tools: string[] };

export const groups: Group[] = [
  {
    id: 'languages',
    label: { en: 'Languages', fr: 'Langages' },
    tools: ['python', 'go', 'rust', 'typescript', 'javascript', 'php', 'java', 'csharp', 'c', 'cpp', 'sql', 'bash', 'powershell', 'html', 'css'],
  },
  {
    id: 'frameworks',
    label: { en: 'Frameworks', fr: 'Frameworks' },
    tools: ['symfony', 'react', 'angular', 'astro', 'fastapi', 'dotnet', 'nodejs', 'avalonia', 'phaser', 'unity'],
  },
  {
    id: 'databases',
    label: { en: 'Databases', fr: 'Bases de données' },
    tools: ['postgresql', 'mysql', 'sqlserver', 'athena'],
  },
  {
    id: 'data',
    label: { en: 'Data and BI', fr: 'Data et BI' },
    tools: ['s3', 'spark', 'airflow', 'trino', 'powerbi', 'pentaho', 'msgraph', 'excel'],
  },
  {
    id: 'systems',
    label: { en: 'Systems and DevOps', fr: 'Système et DevOps' },
    tools: ['debian', 'windows', 'activedirectory', 'entra', 'ldap', 'docker', 'git', 'github', 'glpi', 'powerapps', 'sharepoint'],
  },
];

export const methods: { label: T }[] = [
  { label: 'CI/CD' },
  { label: { en: 'Unit and integration testing', fr: 'Tests unitaires et d’intégration' } },
  { label: { en: 'REST APIs', fr: 'API REST' } },
  { label: 'Scrum' },
  { label: { en: 'Requirements gathering', fr: 'Recueil du besoin' } },
  { label: 'UML / PlantUML' },
  { label: { en: 'Database design', fr: 'Conception de bases de données' } },
  { label: { en: 'Star schema modelling', fr: 'Modélisation en étoile' } },
  { label: 'DAX' },
  { label: { en: 'Quotes and documentation', fr: 'Rédaction de devis et de documentation' } },
];

// Tools used on every project and job, without being listed on each one.
const everywhere = new Set(['git', 'github']);
const everywhereLabel: T = { en: 'Every project and job', fr: 'Tous mes projets et postes' };

/** Where the tool was used: jobs first, then projects. */
export const usedIn = (id: string): T[] =>
  everywhere.has(id)
    ? [everywhereLabel]
    : [
        ...jobs.filter((j) => jobTools(j).includes(id)).map((j) => j.org),
        ...projects.filter((p) => p.stack.includes(id)).map((p) => p.name),
      ];

import type { T } from './i18n';

// Personal info shared by both versions of the site.
// Empty fields are hidden on the page until you fill them in.
export const profile = {
  name: 'Mathéo Carval',
  role: {
    en: 'Software development & data engineering',
    fr: 'Développement logiciel et data engineering',
  } as T,
  headline: {
    en: 'I build web apps and data pipelines, from the database to the screen.',
    fr: 'Je construis des applications web et des pipelines de données, de la base jusqu’à l’écran.',
  } as T,
  intro: {
    en: 'Engineering student at CESI in Montpellier, on a work-study track since 2024.',
    fr: 'Élève ingénieur au CESI à Montpellier, en alternance depuis 2024.',
  } as T,
  pitch: {
    en: 'Engineering student at CESI on a work-study track. I build web applications with Symfony, React and Go, and data pipelines with Pentaho, Python, AWS and Power BI.',
    fr: 'Élève ingénieur au CESI en alternance. Je développe des applications web en Symfony, React et Go, et des pipelines de données avec Pentaho, Python, AWS et Power BI.',
  } as T,
  availabilityLine: {
    en: 'Available June 2027 for an internship abroad, 12 weeks or more',
    fr: 'Disponible en juin 2027 pour un stage à l’étranger, 12 semaines ou plus',
  } as T,
  github: 'https://github.com/MatheoCarval',
  email: 'matheocarval@gmail.com',
  linkedin: 'https://www.linkedin.com/in/math%C3%A9o-carval/',
  cv: '/CV_Matheo_Carval.pdf', // replace public/CV_Matheo_Carval.pdf to update it
  photo: '', // TODO: optional, put a square photo in /public and write its path, e.g. '/img/matheo.jpg'
};

/** Three things a recruiter should remember, balanced between software and data. */
export const proofs: { title: T; body: T; link?: { href: string; label: T } }[] = [
  {
    title: { en: 'Two work-study positions', fr: 'Deux alternances' },
    body: {
      en: 'Web developer at IUT Valence, then software & data apprentice at Hérault Logement.',
      fr: 'Développeur web à l’IUT de Valence, puis apprenti développeur logiciel et data chez Hérault Logement.',
    },
  },
  {
    title: { en: 'Software and data, both', fr: 'Logiciel et data, les deux' },
    body: {
      en: 'Symfony, React and Go apps on one side; ETL pipelines, an AWS data lake and Power BI on the other.',
      fr: 'Des apps Symfony, React et Go d’un côté ; des pipelines ETL, un data lake AWS et Power BI de l’autre.',
    },
  },
  {
    title: { en: 'A game built alone', fr: 'Un jeu fait seul' },
    body: {
      en: 'Rift Rogue, in TypeScript with pixel art I draw myself.',
      fr: 'Rift Rogue, en TypeScript avec un pixel art que je dessine moi-même.',
    },
    link: { href: '#rift-rogue', label: { en: 'Playable on this page', fr: 'Jouable sur cette page' } },
  },
];

/** Studies and jobs in order, ending with what I am looking for. Degree names are the international equivalents. */
export const path: { when: T; title: T; where: T; goal?: boolean }[] = [
  {
    when: '2022',
    title: { en: 'High school diploma, with honours', fr: 'Diplôme de fin d’études secondaires, avec mention' },
    where: 'Valence',
  },
  { when: '2024', title: { en: 'Web developer, work-study', fr: 'Développeur web en alternance' }, where: 'IUT Valence' },
  {
    when: '2025',
    title: { en: 'Bachelor’s degree in Computer Science', fr: 'Bachelor en informatique' },
    where: 'IUT Valence, Université Grenoble Alpes',
  },
  {
    when: { en: 'Oct 2025', fr: 'oct. 2025' },
    title: { en: 'Master’s programme in engineering, software & data work-study', fr: 'Cycle ingénieur, alternance en logiciel et data' },
    where: 'CESI, Hérault Logement',
  },
  {
    when: { en: 'Jun 2027', fr: 'juin 2027' },
    title: { en: 'Internship abroad', fr: 'Stage à l’étranger' },
    where: { en: '12 weeks or more. The step I am looking for.', fr: '12 semaines ou plus. L’étape que je cherche.' },
    goal: true,
  },
  {
    when: '2028',
    title: { en: 'Master’s degree in Computer Science Engineering', fr: 'Diplôme d’ingénieur en informatique, grade de master' },
    where: 'CESI',
  },
];

export const spokenLanguages: { name: T; level: T }[] = [
  { name: { en: 'French', fr: 'Français' }, level: { en: 'native', fr: 'langue maternelle' } },
  { name: { en: 'English', fr: 'Anglais' }, level: { en: 'professional working', fr: 'professionnel' } },
  { name: { en: 'Spanish', fr: 'Espagnol' }, level: { en: 'intermediate', fr: 'intermédiaire' } },
];

export const interests: T[] = [
  { en: 'Chess', fr: 'Échecs' },
  { en: 'Game development and pixel art', fr: 'Développement de jeux et pixel art' },
  { en: 'Thriller and sci-fi films', fr: 'Cinéma thriller et science-fiction' },
];

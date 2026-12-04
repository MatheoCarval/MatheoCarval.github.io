import type { T } from './i18n';

// Personal info shared by both versions of the site.
// Empty fields are hidden on the page until you fill them in.
export const profile = {
  name: 'Mathéo Carval',
  role: {
    en: 'Software engineering · Backend & full-stack',
    fr: 'Ingénierie logicielle · Backend et full-stack',
  } as T,
  headline: {
    en: 'I build backend services, data pipelines and web apps, and ship them to production.',
    fr: 'Je construis des services backend, des pipelines de données et des applications web, et je les mets en production.',
  } as T,
  intro: {
    en: 'Engineering student at CESI in Montpellier, with more than two years of work-study experience.',
    fr: 'Élève ingénieur au CESI à Montpellier, avec plus de deux ans d’expérience en alternance.',
  } as T,
  pitch: {
    en: 'Engineering student with 2+ years of work-study experience shipping backend services, data pipelines and web apps to production. Python, Go, Rust, TypeScript and Symfony, plus testing, CI/CD, Docker and AWS.',
    fr: 'Élève ingénieur avec plus de deux ans d’alternance à mettre en production des services backend, des pipelines de données et des applications web. Python, Go, Rust, TypeScript et Symfony, avec tests, CI/CD, Docker et AWS.',
  } as T,
  availabilityLine: {
    en: 'Available June 2027 for a 12+ week internship, school agreement provided',
    fr: 'Disponible en juin 2027 pour un stage de 12 semaines ou plus, convention de stage fournie',
  } as T,
  github: 'https://github.com/MatheoCarval',
  email: 'matheocarval@gmail.com',
  linkedin: 'https://www.linkedin.com/in/matheo-carval/',
  cv: '/CV_Matheo_Carval.pdf', // replace public/CV_Matheo_Carval.pdf to update it
  photo: '', // TODO: optional, put a square photo in /public and write its path, e.g. '/img/matheo.jpg'
};

/** Three things a recruiter should remember, balanced between software and data. */
export const proofs: { title: T; body: T; link?: { href: string; label: T } }[] = [
  {
    title: { en: '2+ years of work-study', fr: 'Plus de 2 ans d’alternance' },
    body: {
      en: 'Software & data apprentice at Hérault Logement, after a year as web developer apprentice at IUT Valence.',
      fr: 'Apprenti développeur logiciel et data chez Hérault Logement, après un an comme apprenti développeur web à l’IUT de Valence.',
    },
  },
  {
    title: { en: 'Backend, tested and shipped', fr: 'Du backend testé et livré' },
    body: {
      en: 'Go and FastAPI services, Python pipelines into AWS, with tests, CI/CD and Docker.',
      fr: 'Services Go et FastAPI, pipelines Python vers AWS, avec tests, CI/CD et Docker.',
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
    when: { en: 'Apr 2024', fr: 'avr. 2024' },
    title: { en: 'Software developer intern', fr: 'Stagiaire développeur logiciel' },
    where: 'Ing’Europ, Valence',
  },
  {
    when: { en: 'Sep 2024', fr: 'sept. 2024' },
    title: { en: 'Web developer apprentice', fr: 'Apprenti développeur web' },
    where: 'IUT Valence',
  },
  {
    when: '2025',
    title: { en: 'Bachelor’s in Computer Science', fr: 'Bachelor en informatique' },
    where: {
      en: 'IUT Valence, Université Grenoble Alpes. BUT, 3‑year national degree.',
      fr: 'IUT de Valence, Université Grenoble Alpes. BUT, diplôme national en 3 ans.',
    },
  },
  {
    when: { en: 'Oct 2025', fr: 'oct. 2025' },
    title: { en: 'Engineering programme, software & data work-study', fr: 'Cycle ingénieur, alternance en logiciel et data' },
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
    title: { en: 'Diplôme d’Ingénieur in Computer Science', fr: 'Diplôme d’ingénieur en informatique' },
    where: { en: 'CESI. Master’s level, CTI-accredited.', fr: 'CESI. Grade de master, habilité CTI.' },
  },
];

export const spokenLanguages: { name: T; level: T }[] = [
  { name: { en: 'French', fr: 'Français' }, level: { en: 'native', fr: 'langue maternelle' } },
  { name: { en: 'English', fr: 'Anglais' }, level: { en: 'professional working, B2', fr: 'professionnel, B2' } },
  { name: { en: 'Spanish', fr: 'Espagnol' }, level: { en: 'conversational, B1', fr: 'conversationnel, B1' } },
];

export const interests: T[] = [
  { en: 'Chess', fr: 'Échecs' },
  { en: 'Game development and pixel art', fr: 'Développement de jeux et pixel art' },
  { en: 'Thriller and sci-fi films', fr: 'Cinéma thriller et science-fiction' },
];

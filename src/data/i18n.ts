export type Lang = 'en' | 'fr';
/** A string written in both languages. Plain strings are the same in both. */
export type T = { en: string; fr: string } | string;

/** French puts a space before : ; ! ? and it must not break, so it becomes a no-break space. */
const frenchSpacing = (s: string) => s.replace(/ ([:;!?])/g, ' $1');

export const tr = (value: T, lang: Lang): string => {
  const s = typeof value === 'string' ? value : value[lang];
  return lang === 'fr' ? frenchSpacing(s) : s;
};

/** Formats a number the way each language writes it (49,000 / 49 000). */
export const num = (n: number, lang: Lang) => n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB');

/** Home of each version: the pro site is the root, the pixel one stays reachable at /pixel/. */
const home = { pro: { en: '/', fr: '/fr/' }, pixel: { en: '/pixel/', fr: '/pixel/fr/' } } as const;

export const homePath = (version: 'pixel' | 'pro', lang: Lang) => home[version][lang];

/** Path of the same page in the other language. */
export const otherLangPath = (version: 'pixel' | 'pro', lang: Lang) => home[version][lang === 'en' ? 'fr' : 'en'];

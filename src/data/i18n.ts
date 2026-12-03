export type Lang = 'en' | 'fr';
/** A string written in both languages. Plain strings are the same in both. */
export type T = { en: string; fr: string } | string;

export const tr = (value: T, lang: Lang): string => (typeof value === 'string' ? value : value[lang]);

/** Formats a number the way each language writes it (49,000 / 49 000). */
export const num = (n: number, lang: Lang) => n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB');

/** Path of the same page in the other language. */
export const otherLangPath = (version: 'pixel' | 'pro', lang: Lang) =>
  lang === 'en' ? `/${version}/fr/` : `/${version}/`;

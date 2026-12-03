// Original pixel art for the pixel version of the site.

export const heroPalette = {
  k: '#0a1714', // outline
  h: '#5b3a29', // hair
  H: '#3a2418', // hair shade
  s: '#f2c29b', // skin
  S: '#d9a07a', // skin shade
  c: '#2fa7b8', // hoodie
  C: '#1f7482', // hoodie shade
  G: '#8d99a6', // laptop
  g: '#5e6b78', // laptop shade
  y: '#f5a524', // laptop glow
  p: '#2b3448', // trousers
};

// 16 × 16 developer with a laptop.
export const hero = [
  '................',
  '.....kkkkkk.....',
  '....khhhhhhk....',
  '...khhhhhhhHk...',
  '...khhhhhhhHk...',
  '...khssssssHk...',
  '...kssssssssk...',
  '...kssksskssk...',
  '...kSssssssSk...',
  '....kssSSssk....',
  '....kccsscck....',
  '...kccccccCCk...',
  '...kgGGGGGGgk...',
  '...ksGGyyGGsk...',
  '...kCgGGGGgCk...',
  '....kppkkppk....',
];

// Same character, one frame with the eyes closed for the idle blink.
export const heroBlink = hero.map((row, i) => (i === 7 ? '...kSssssssSk...' : row));

export const iconPalette = {
  b: '#efe7d4',
  y: '#f5a524',
  c: '#5ce1f0',
  r: '#ef6b7f',
  g: '#7fd05a',
  d: '#8fa39a',
  e: '#07110f',
};

export const icons: Record<string, string[]> = {
  mail: [
    '........',
    'eeeeeeee',
    'ee....ee',
    'e.e..e.e',
    'e..ee..e',
    'e......e',
    'eeeeeeee',
    '........',
  ],
  doc: [
    '.eeeee..',
    '.e...ee.',
    '.e....e.',
    '.e.ee.e.',
    '.e....e.',
    '.e.ee.e.',
    '.e....e.',
    '.eeeeee.',
  ],
  trophy: [
    'y.yyyy.y',
    'yyyyyyyy',
    'y.yyyy.y',
    '.yyyyyy.',
    '..yyyy..',
    '...yy...',
    '..yyyy..',
    '.yyyyyy.',
  ],
  arrow: [
    '...c....',
    '...cc...',
    'cccccc..',
    'ccccccc.',
    'cccccc..',
    '...cc...',
    '...c....',
    '........',
  ],
  live: [
    '........',
    '......gg',
    '.....gg.',
    'g...gg..',
    'gg.gg...',
    '.ggg....',
    '..g.....',
    '........',
  ],
  building: [
    'cccccccc',
    '.c....c.',
    '..cyyc..',
    '...cc...',
    '...cc...',
    '..c..c..',
    '.cyyyyc.',
    'cccccccc',
  ],
  next: [
    '........',
    '........',
    '........',
    'dd.dd.dd',
    'dd.dd.dd',
    '........',
    '........',
    '........',
  ],
  commit: [
    '........',
    '..yyyy..',
    '.yyyyyy.',
    'bbyyyybb',
    'bbyyyybb',
    '.yyyyyy.',
    '..yyyy..',
    '........',
  ],
  pr: [
    'cc......',
    'cc...cc.',
    '.b...cc.',
    '.b....b.',
    '.b...b..',
    '.bbbb...',
    'cc......',
    'cc......',
  ],
  review: [
    '........',
    '..bbbb..',
    '.b....b.',
    'b..cc..b',
    'b..cc..b',
    '.b....b.',
    '..bbbb..',
    '........',
  ],
  team: [
    '.rr..yy.',
    '.rr..yy.',
    '........',
    'rrrryyyy',
    'rrrryyyy',
    'rrrryyyy',
    '........',
    '........',
  ],
  heart: [
    '.rr.rr..',
    'rrrrrrr.',
    'rrrrrrr.',
    '.rrrrr..',
    '..rrr...',
    '...r....',
    '........',
    '........',
  ],
  gem: [
    '..cccc..',
    '.cbcccc.',
    'cbccccgc',
    '.cccccc.',
    '..cccc..',
    '...cc...',
    '........',
    '........',
  ],
};

/**
 * All copy for the Gard site, in Serbian (Latin script, ekavian), as in the Figma.
 * Gard is a portfolio concept, not a real club: the address, people and prices are invented.
 */

export const SITE = {
  name: 'Gard',
  tagline: 'Borilački klub',
  city: 'Novi Sad',
  title: 'Gard — borilački klub u Novom Sadu',
  description:
    'Boks, muay thai i kik boks, judo, grappling i MMA za početnike i takmičare. Prvi trening je besplatan.',
  ogAlt: 'Gard, borilački klub: Spreman si da postaneš borac?',
};

export const NAV = [
  { href: '#o-nama', label: 'O nama' },
  { href: '#sportovi', label: 'Sportovi' },
  { href: '#raspored', label: 'Raspored' },
  { href: '#cenovnik', label: 'Cenovnik' },
  { href: '#dogadjaji', label: 'Događaji' },
  { href: '#prodavnica', label: 'Prodavnica' },
  { href: '#kontakt', label: 'Kontakt' },
];

export const HERO = {
  eyebrow: 'Borilački klub · Novi Sad',
  title: ['Spreman', 'si da', 'postaneš', 'borac?'],
  lead: 'U Gardu treniraju početnici i takmičari, od osme do pedesete godine. Pet borilačkih sportova, jedna sala i treneri koji su i sami stajali u ringu.',
  cta: 'Učlani se',
  secondary: 'Pogledaj raspored',
};

export const SPORT_NAMES = ['Boks', 'Muay thai', 'Kik boks', 'Judo', 'Grappling', 'MMA'];

export const ABOUT = {
  eyebrow: 'O nama',
  title: 'Sala sa dva džaka koja je postala klub',
  body: [
    'Gard je počeo 2014. u podrumu na Limanu, sa dva džaka i šest članova. Danas imamo 600 m² prostora, ring, tatami od 120 m² i kondicionu zonu.',
    'Pravila su ista kao prvog dana: niko ne spari dok ga trener ne pusti, početnici i takmičari ne treniraju u istoj grupi, a prvi trening je besplatan.',
  ],
  stats: [
    { value: 2014, suffix: '', label: 'godina osnivanja' },
    { value: 5, suffix: '', label: 'borilačkih sportova' },
    { value: 9, suffix: '', label: 'licenciranih trenera' },
    { value: 420, suffix: '+', label: 'aktivnih članova' },
  ],
};

export type SportArt = 'ring' | 'limbs' | 'tatami' | 'loops' | 'octagon';

export interface Sport {
  id: string;
  name: string;
  art: SportArt;
  text: string;
  details: { label: string; value: string }[];
}

export const SPORTS_INTRO = {
  eyebrow: 'Sportovi',
  title: 'Odaberi pravi sport',
  lead: 'Ne znaš odakle da kreneš? Dođi na besplatan trening, probaj dva sporta i odluči posle.',
  more: 'Saznaj više',
  less: 'Zatvori',
};

export const SPORTS: Sport[] = [
  {
    id: 'boks',
    name: 'Boks',
    art: 'ring',
    text: 'Udarci rukama, rad nogu i odbrana. Prvi mesec učiš stav, gard i kretanje, a sparing dolazi kad trener proceni da si spreman.',
    details: [
      { label: 'Za koga', value: 'Od 12 godina, početni i napredni' },
      { label: 'Termini', value: 'Pon, Sre 18:00 · Uto, Čet 17:00 (početni)' },
      { label: 'Oprema', value: 'Rukavice 12–14 oz, bandaže' },
    ],
  },
  {
    id: 'muay-thai',
    name: 'Muay thai i kik boks',
    art: 'limbs',
    text: 'Tajlandski boks koristi šake, laktove, kolena i potkolenice. Kik boks je uži, bez laktova i klinča. Kod nas treniraš oba stila.',
    details: [
      { label: 'Za koga', value: 'Od 14 godina' },
      { label: 'Termini', value: 'Uto, Čet 18:00 · Pet 17:00' },
      { label: 'Oprema', value: 'Rukavice, bandaže, štitnici za potkolenice' },
    ],
  },
  {
    id: 'judo',
    name: 'Judo',
    art: 'tatami',
    text: 'Olimpijski sport bacanja i kontrole na tatamiju. Uči ravnotežu, sigurne padove i poštovanje partnera, zato je odličan prvi sport za decu.',
    details: [
      { label: 'Za koga', value: 'Deca od 8 godina i odrasli' },
      { label: 'Termini', value: 'Pon, Sre 17:00 (deca) · Čet 19:30' },
      { label: 'Oprema', value: 'Kimono, klub ga pozajmljuje prvi mesec' },
    ],
  },
  {
    id: 'grappling',
    name: 'Grappling',
    art: 'loops',
    text: 'Borba u parteru bez udaraca: kontrola, poluge i gušenja. Treniramo sa kimonom i bez njega, a nedeljom je otvoreni open mat.',
    details: [
      { label: 'Za koga', value: 'Od 16 godina' },
      { label: 'Termini', value: 'Uto 19:30 · Pet 18:00 · Ned 10:00 open mat' },
      { label: 'Oprema', value: 'Rashguard i šorc, ili kimono' },
    ],
  },
  {
    id: 'mma',
    name: 'MMA',
    art: 'octagon',
    text: 'Mešovite borilačke veštine spajaju udarce, rvanje i parter. Preporučujemo ga posle bar šest meseci boksa, muay thaija ili grapplinga.',
    details: [
      { label: 'Za koga', value: 'Od 16 godina, uz osnovu iz drugog sporta' },
      { label: 'Termini', value: 'Pon, Sre, Pet 19:30' },
      { label: 'Oprema', value: 'MMA rukavice, štitnik za zube' },
    ],
  },
];

export const SCHEDULE = {
  eyebrow: 'Raspored',
  title: 'Nedeljni raspored treninga',
  caption: 'Raspored treninga po danima i terminima',
  hint: 'Prevuci tabelu za celu nedelju',
  days: ['Pon', 'Uto', 'Sre', 'Čet', 'Pet', 'Sub', 'Ned'],
  daysLong: ['Ponedeljak', 'Utorak', 'Sreda', 'Četvrtak', 'Petak', 'Subota', 'Nedelja'],
  /** One row per time slot; null is a free slot. */
  rows: [
    {
      time: '07:00–08:00',
      cells: ['Kondicija', null, 'Kondicija', null, 'Kondicija', null, null],
    },
    {
      time: '10:00–11:30',
      cells: [null, null, null, null, null, 'Judo deca', 'Open mat'],
    },
    {
      time: '17:00–18:00',
      cells: ['Judo deca', 'Boks početni', 'Judo deca', 'Boks početni', 'Muay thai', null, null],
    },
    {
      time: '18:00–19:30',
      cells: ['Boks', 'Muay thai', 'Boks', 'Muay thai', 'Grappling', 'Sparing', null],
    },
    {
      time: '19:30–21:00',
      cells: ['MMA', 'Grappling', 'MMA', 'Judo', 'MMA', null, null],
    },
  ] as { time: string; cells: (string | null)[] }[],
  empty: 'Slobodno',
};

/** Which colour chip a class gets in the schedule (also spelled out in the cell text). */
export function sportTone(name: string): 'peach' | 'sky' | 'maroon' | 'fog' {
  if (/Boks|Sparing/.test(name)) return 'peach';
  if (/Muay|Kondicija/.test(name)) return 'maroon';
  if (/Judo|Grappling|Open/.test(name)) return 'sky';
  return 'fog';
}

export interface Plan {
  name: string;
  price: number;
  sale: number;
  period: string;
  features: string[];
  featured?: boolean;
}

export const PRICING = {
  eyebrow: 'Cenovnik',
  title: 'Članarine',
  note: 'Decembarska akcija važi za upis do 31. decembra. Cene su u dinarima.',
  sale: 'Akcija',
  was: 'Redovna cena',
  now: 'Akcijska cena',
  cta: 'Prijavi se',
  featured: 'Najčešći izbor',
  plans: [
    {
      name: 'Basic',
      price: 5000,
      sale: 4000,
      period: 'mesečno',
      features: ['1 borilački sport', 'Kondicioni trening', 'Sauna'],
    },
    {
      name: 'Silver',
      price: 10000,
      sale: 8000,
      period: 'mesečno',
      featured: true,
      features: [
        'Svi borilački sportovi',
        'Kondicioni trening',
        'Sauna',
        'Personalni treninzi uz doplatu',
      ],
    },
    {
      name: 'VIP',
      price: 50000,
      sale: 40000,
      period: 'za 6 meseci',
      features: [
        'Svi borilački sportovi',
        'Kondicioni trening',
        'Sauna',
        '4 personalna treninga',
        'Članstvo 6 meseci',
        'Poklon klupska majica',
      ],
    },
    {
      name: 'Open gym',
      price: 4000,
      sale: 3000,
      period: 'mesečno',
      features: ['Fitnes oprema', 'Džakovi i kruške', 'Kros fit zona'],
    },
  ] as Plan[],
};

export const SHOP = {
  eyebrow: 'Prodavnica',
  title: 'Gard prodavnica',
  text: 'Rukavice, bandaže, štitnici i klupske majice. Poruči onlajn i stiže na adresu, ili preuzmi u klubu posle treninga.',
  cta: 'Pitaj za proizvode',
  items: [
    { name: 'Rukavice 12 oz', price: 6900 },
    { name: 'Bandaže 4,5 m', price: 900 },
    { name: 'Štitnici za potkolenice', price: 5400 },
    { name: 'Klupska majica', price: 2200 },
  ],
};

export const EVENTS = {
  eyebrow: 'Galerija',
  title: 'Plakati iz kluba',
  lead: 'Turniri, kampovi i radionice. Ove plakate kačimo na vrata sale, a sada i ovde.',
  items: [
    {
      title: 'Gard Open',
      kind: 'Turnir u judu i grapplingu',
      date: '14. mart',
      tone: 'peach',
      mark: 'tatami',
    },
    {
      title: 'Veče borbi',
      kind: 'Amaterski boks i muay thai',
      date: '25. april',
      tone: 'ink',
      mark: 'ring',
    },
    {
      title: 'Letnji kamp',
      kind: 'Sedam dana na Zlatiboru',
      date: '6–12. jul',
      tone: 'sky',
      mark: 'limbs',
    },
    {
      title: 'Samoodbrana',
      kind: 'Besplatna radionica za žene',
      date: 'Svake prve subote',
      tone: 'maroon',
      mark: 'loops',
    },
    {
      title: 'Dečiji kup',
      kind: 'Judo za uzrast 8–12',
      date: '7. jun',
      tone: 'fog',
      mark: 'tatami',
    },
    {
      title: 'Open mat',
      kind: 'Grappling za sve klubove',
      date: 'Nedeljom 10:00',
      tone: 'ink',
      mark: 'octagon',
    },
  ] as { title: string; kind: string; date: string; tone: string; mark: SportArt }[],
};

export const CONTACT = {
  eyebrow: 'Kontakt',
  title: 'Prvi trening je besplatan',
  lead: 'Javi se, reci nam koji sport te zanima i dogovorićemo termin. Ponesi patike, šorc i flašu vode.',
  address: ['Liman 3', '21000 Novi Sad'],
  hoursTitle: 'Radno vreme',
  hours: [
    { days: 'Ponedeljak–petak', time: '07:00–21:00' },
    { days: 'Subota', time: '10:00–14:00' },
    { days: 'Nedelja', time: '10:00–12:00' },
  ],
  form: {
    name: 'Ime i prezime',
    reach: 'Telefon ili e-mail',
    sport: 'Sport',
    sportAny: 'Još ne znam',
    message: 'Poruka (nije obavezno)',
    submit: 'Zakaži probni trening',
    note: 'Ovo je koncept sajt: forma ne šalje podatke.',
    thanks: (name: string) =>
      `Hvala, ${name}! Da je Gard pravi klub, javili bismo ti se danas. Ovo je koncept sajt, pa poruka nije poslata.`,
    required: 'Popuni ime i kontakt.',
  },
};

export const FOOTER = {
  concept: 'Gard je koncept, ne stvarni klub. Dizajn i razvoj:',
  author: 'Adam Marjanović',
  authorHref: 'https://shaghi.com',
  top: 'Na vrh',
};

export const UI = {
  skip: 'Preskoči na sadržaj',
  menuOpen: 'Otvori meni',
  menuClose: 'Zatvori meni',
  menu: 'Meni',
  join: 'Učlani se',
  home: 'Gard, na početak',
};

/** 4000 → "4.000" (Serbian thousands separator). */
export const formatRsd = (n: number) => n.toLocaleString('sr-Latn-RS');

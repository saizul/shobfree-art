/** Copy (content) shape used by layouts. Every slot is optional; layouts use what they need. */
export interface Stat { v: string; l: string }
export interface Job { role: string; org: string; when: string; text?: string }
export interface Slide { kind: 'title' | 'agenda' | 'bullets' | 'stats' | 'quote' | 'end' | 'split'; head: string; sub?: string; items?: string[]; stats?: Stat[] }

export interface Copy {
  kicker?: string;
  /** main headline (required except for resumes, cards and decks, which use name / slides) */
  head?: string;
  head2?: string;
  sub?: string;
  body?: string;
  cta?: string;
  date?: string;
  time?: string;
  place?: string;
  price?: string;
  old?: string;
  off?: string;
  brand?: string;
  handle?: string;
  phone?: string;
  email?: string;
  web?: string;
  name?: string;
  role?: string;
  items?: string[];
  quote?: string;
  author?: string;
  note?: string;
  stats?: Stat[];
  /** resume */
  jobs?: Job[];
  edu?: Job[];
  skills?: string[];
  langs?: string[];
  labels?: Record<string, string>;
  /** presentation */
  slides?: Slide[];
  /** icon refs the layout may use */
  icon?: string;
  icons?: string[];
}

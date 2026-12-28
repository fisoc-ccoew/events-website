export type RegistrationStatus = 'open' | 'coming-soon' | 'closed';

export type CardSuit = 'spade' | 'diamond' | 'club' | 'heart';

export type EventMotif =
  | 'trading'
  | 'strategy'
  | 'auction'
  | 'policy'
  | 'quiz'
  | 'poker';

export interface EventScheduleItem {
  round: string;
  time: string;
  description: string;
}

export interface EventGalleryItem {
  id: string;
  label: string;
  caption: string;
  /** Optional relative path in /public/assets/events/... when real photos are ready. */
  src: string;
}

export interface Event {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  mode: string;
  eligibility: string;
  teamSize: string;
  rules: string[];
  schedule: string[];
  registrationUrl: string;
  registrationStatus: RegistrationStatus;
  spoc: string;
  gallery: string[];
  image: string;
  /** Visual identity fields for the Casino Royale card & detail header. */
  suit: CardSuit;
  rank: string;
  motif: EventMotif;
  accentNote: string;
  prizePool: string;
  /** Set true while entry contains placeholder copy awaiting official confirmation. */
  isPlaceholder: boolean;
}

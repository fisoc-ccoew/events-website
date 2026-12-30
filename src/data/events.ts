import type { Event } from '../types/event';

/**
 * ============================================================================
 * CENTRALIZED EVENT & SITE CONTENT
 * ----------------------------------------------------------------------------
 * Student team members: Update event details, schedules, rules, SPOCs,
 * and external registration links (Unstop / Google Forms) ONLY in this file.
 * All cards, filters, and detail pages automatically read from here.
 *
 * IMPORTANT: All entries below are clearly marked SAMPLE PLACEHOLDERS.
 * Replace every "TBA" / placeholder entry before publishing live.
 * ============================================================================
 */

export const CLUB_INFO = {
  shortName: 'FiSOC',
  fullName: 'Finance and Economics Club',
  college: 'Cummins College of Engineering for Women, Pune',
  editionLabel: 'Annual Flagship Events Edition — Placeholder',
  contactEmail: 'fisoc@cumminscollege.in',
  contactPhone: 'TBA',
  officeLocation: 'CCOEW Pune',
  instagramUrl: 'https://www.instagram.com/fisoc_ccew/',
  linkedinUrl: 'https://www.linkedin.com/company/finance-and-economics-club/',
  websiteUrl: 'https://fisoc.vercel.app/',
} as const;

export interface GalleryItem {
  id: string;
  label: string;
  subtitle: string;
  alt: string;
  aspect: 'feature' | 'wide' | 'tall' | 'square';
  src: string;
  suit: 'spade' | 'diamond' | 'club' | 'heart';
  /** CSS object-position used when the grid crops the photo. */
  focus?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    label: 'The FiSOC Team',
    subtitle: 'FiSOC',
    alt: 'Nine FiSOC members in club T-shirts posing together on the seminar hall stage',
    aspect: 'feature',
    src: '/assets/gallery/fisoc-team.webp',
    suit: 'diamond',
    focus: '50% 40%',
  },
  {
    id: 'gal-2',
    label: 'Welcome to Cash of Clans',
    subtitle: 'Cash of Clans',
    alt: 'Hand-painted Welcome to Cash of Clans sign with a treasure chest, palm tree and rupee money bag',
    aspect: 'tall',
    src: '/assets/gallery/cash-of-clans-welcome.webp',
    suit: 'spade',
    focus: '50% 85%',
  },
  {
    id: 'gal-3',
    label: 'The Trading Floor',
    subtitle: 'BeTrade 2026',
    alt: 'Student teams at country desks with laptops under strings of currency-note bunting at BeTrade 2026',
    aspect: 'tall',
    src: '/assets/gallery/betrade-trading-floor.webp',
    suit: 'club',
    focus: '50% 70%',
  },
  {
    id: 'gal-4',
    label: 'News Flash',
    subtitle: 'BeTrade 2026',
    alt: 'BeTrade 2026 Barter or Betrayal table card in front of a News Flash board',
    aspect: 'tall',
    src: '/assets/gallery/betrade-news-flash.webp',
    suit: 'heart',
    focus: '50% 60%',
  },
  {
    id: 'gal-5',
    label: 'The FinCode Group Photo',
    subtitle: 'FinCode',
    alt: 'Participants and organisers standing together in a classroom at FinCode',
    aspect: 'wide',
    src: '/assets/gallery/fincode-group.webp',
    suit: 'spade',
    focus: '50% 62%',
  },
  {
    id: 'gal-6',
    label: 'Piecing It Together',
    subtitle: 'Cash of Clans',
    alt: 'Overhead view of a team crouched around cards on the floor at Cash of Clans',
    aspect: 'square',
    src: '/assets/gallery/cash-of-clans-huddle.webp',
    suit: 'diamond',
    focus: '50% 50%',
  },
  {
    id: 'gal-7',
    label: 'A Full House',
    subtitle: 'FiSOC Orientation',
    alt: 'Students seated in the seminar hall laughing during the FiSOC orientation',
    aspect: 'square',
    src: '/assets/gallery/orientation-audience.webp',
    suit: 'club',
    focus: '40% 50%',
  },
  {
    id: 'gal-8',
    label: 'On Stage',
    subtitle: 'FiSOC Orientation',
    alt: 'FiSOC members on stage running a game for the audience at orientation',
    aspect: 'wide',
    src: '/assets/gallery/orientation-stage.webp',
    suit: 'heart',
    focus: '50% 78%',
  },
];

export const EVENTS: Event[] = [
  {
    id: 'evt-01',
    slug: 'sample-event-high-table-trading',
    title: 'Sample Event 01: High-Table Trading',
    tagline: 'Simulated live-market floor where composure beats impulse.',
    category: 'Trading',
    description:
      'PLACEHOLDER DESCRIPTION — Replace this paragraph with the official overview for your flagship trading simulation. Explain how participants navigate volatile market rounds, react to breaking news flashes, manage portfolio risk, and compete for the highest risk-adjusted returns.',
    date: 'Date TBA (Sample)',
    time: 'Time TBA',
    venue: 'Venue TBA — CCOEW Campus',
    mode: 'Offline (Sample)',
    eligibility: 'Eligibility TBA (e.g. Undergraduate students)',
    teamSize: '2–3 Members (Sample)',
    rules: [
      'PLACEHOLDER RULE: Confirm permitted calculators, devices, or platform logins.',
      'PLACEHOLDER RULE: Specify starting virtual capital and position limits.',
      'PLACEHOLDER RULE: Outline penalties for late orders or policy violations.',
      'PLACEHOLDER RULE: State that judges and organizing committee decisions are final.',
    ],
    schedule: [
      'Round 1 (Time TBA) — Opening bell briefing and qualifying market session.',
      'Round 2 (Time TBA) — News-shock trading round with shifting macro triggers.',
      'Final Round (Time TBA) — Portfolio audit, leaderboard reveal, and closing.',
    ],
    registrationUrl: '',
    registrationStatus: 'coming-soon',
    spoc: 'SPOC Name & Contact TBA',
    gallery: [
      'Placeholder image 1 — Mock trading desks & scoreboard',
      'Placeholder image 2 — Team briefing before the opening bell',
      'Placeholder image 3 — Live news ticker round highlight',
    ],
    image: '',
    suit: 'spade',
    rank: 'A',
    motif: 'trading',
    accentNote: 'Flagship Table 01',
    prizePool: 'Prizes TBA',
    isPlaceholder: true,
  },
  {
    id: 'evt-02',
    slug: 'betrade',
    title: 'BeTrade',
    tagline: 'Import-export trade simulation balancing economy, diplomacy, and sustainability.',
    category: 'Trading',
    description:
      'An international import-export trade simulation where teams represent countries, trade resources, manage Cash and Green Tokens, navigate carbon border taxes, alliances, sanctions, and economic shocks, and work toward 10 national goals.',
    date: '14 & 21 Feb 2027',
    time: '10:00 AM – 3:00 PM (Lunch: 12:15 – 1:00 PM; Reporting: 9:00 – 9:30 AM)',
    venue: 'TBA',
    mode: 'Offline',
    eligibility: 'Open to all branches and academic years; no prior finance or economics knowledge required',
    teamSize: '2 members per team',
    rules: [
      'Registration fee: ₹200 per team; each team represents one randomly allocated country.',
      'Two-currency economy: Cash for trades/auctions and Green Tokens for carbon-credit impact.',
      'All transactions must be recorded on the event website (or official backup sheet if needed).',
      'Countries pursue 10 national goals and 5 alliance goals; tie-breaker is higher final carbon-credit balance.',
      'At least one member must remain at the country table; moderator and organiser decisions are final.',
    ],
    schedule: [
      'Introduction (15 min) — Rules, rounds, starting portfolio, and goal briefing.',
      'Round 1: Open Market (45 min) — Baseline resource trading and price negotiation.',
      'Round 2: Carbon Border Tax Shock (30 min) — High/medium-emission import tariffs and Green Token offsets.',
      'Round 3: Crisis, Alliances & Sanctions (15 min planning + 30 min trading) — Form alliances and work toward 5 alliance goals.',
      'Round 4: Inflationary Economic Shock (30 min) — Staged price shocks across resource categories every 10 minutes.',
      'Round 5: Auction & Closing (30 min) — Final resource auction and evaluation.',
    ],
    registrationUrl: '',
    registrationStatus: 'coming-soon',
    spoc: 'Anushree (9307480456), Soumya (9657724977), Payal (9423807320)',
    gallery: [
      '/assets/events/betrade/gallery-1.jpeg',
      '/assets/events/betrade/gallery-2.jpeg',
      '/assets/events/betrade/gallery-3.jpeg',
      '/assets/events/betrade/gallery-4.jpeg',
    ],
    image: '/assets/events/betrade/cover.jpeg',
    suit: 'diamond',
    rank: 'K',
    motif: 'strategy',
    accentNote: 'Flagship Table 02',
    prizePool: '₹15,000 (₹7,500 per day)',
    isPlaceholder: false,
  },
  {
    id: 'evt-03',
    slug: 'sample-event-grand-bid-auction',
    title: 'Sample Event 03: Grand Bid Auction',
    tagline: 'Read the room, guard your purse, outbid your rivals.',
    category: 'Auction',
    description:
      'PLACEHOLDER DESCRIPTION — Replace this text with the official format for your auction challenge. Detail what assets, franchises, or portfolios teams bid on, how hidden valuations work, and how winners are determined.',
    date: 'Date TBA (Sample)',
    time: 'Time TBA',
    venue: 'Venue TBA — CCOEW Campus',
    mode: 'Offline (Sample)',
    eligibility: 'Eligibility TBA',
    teamSize: '3–4 Members (Sample)',
    rules: [
      'PLACEHOLDER RULE: Define starting purse and minimum bid increments.',
      'PLACEHOLDER RULE: State rules for invalid bids or budget overruns.',
      'PLACEHOLDER RULE: Explain tie-breaker methodology between equal portfolios.',
      'PLACEHOLDER RULE: Confirm communication rules inside the auction hall.',
    ],
    schedule: [
      'Briefing (Time TBA) — Lot catalogue distribution and paddle check-in.',
      'Round 1 (Time TBA) — Preliminary valuation quiz / qualification screen.',
      'Round 2 (Time TBA) — Live open-outcry auction and final valuation.',
    ],
    registrationUrl: '',
    registrationStatus: 'coming-soon',
    spoc: 'SPOC Name & Contact TBA',
    gallery: [
      'Placeholder image 1 — Bidding paddles raised mid-round',
      'Placeholder image 2 — Auctioneer stage & live budget tracker',
      'Placeholder image 3 — Team strategy huddle',
    ],
    image: '',
    suit: 'club',
    rank: 'Q',
    motif: 'auction',
    accentNote: 'Flagship Table 03',
    prizePool: 'Prizes TBA',
    isPlaceholder: true,
  },
  {
    id: 'evt-04',
    slug: 'sample-event-fiscal-conclave',
    title: 'Sample Event 04: Fiscal Conclave',
    tagline: 'Monetary policy, tough trade-offs, and persuasive diplomacy.',
    category: 'Policy',
    description:
      'PLACEHOLDER DESCRIPTION — Replace this section with details of your economics policy debate or central-bank simulation. Highlight crisis scenarios, committee roles, fiscal tools, and evaluation rubrics.',
    date: 'Date TBA (Sample)',
    time: 'Time TBA',
    venue: 'Venue TBA — CCOEW Campus',
    mode: 'Offline (Sample)',
    eligibility: 'Eligibility TBA',
    teamSize: '1–2 Members (Sample)',
    rules: [
      'PLACEHOLDER RULE: Confirm delegate dress code and speaking order format.',
      'PLACEHOLDER RULE: State rules for using reference papers or policy briefs.',
      'PLACEHOLDER RULE: Specify resolution drafting deadline.',
      'PLACEHOLDER RULE: Outline scoring rubric (rigour, feasibility, rebuttal).',
    ],
    schedule: [
      'Opening (Time TBA) — Agenda release and role allocation.',
      'Session 1 (Time TBA) — Opening statements and committee caucus.',
      'Session 2 (Time TBA) — Crisis directive debate and final communiqué.',
    ],
    registrationUrl: '',
    registrationStatus: 'coming-soon',
    spoc: 'SPOC Name & Contact TBA',
    gallery: [
      'Placeholder image 1 — Policy committee roundtable',
      'Placeholder image 2 — Opening delegate addresses',
      'Placeholder image 3 — Final communiqué signing',
    ],
    image: '',
    suit: 'heart',
    rank: 'J',
    motif: 'policy',
    accentNote: 'Flagship Table 04',
    prizePool: 'Prizes TBA',
    isPlaceholder: true,
  },
  {
    id: 'evt-05',
    slug: 'sample-event-velvet-ledger-quiz',
    title: 'Sample Event 05: Velvet Ledger Quiz',
    tagline: 'Sharp recall across markets, history, business, and trivia.',
    category: 'Quiz',
    description:
      'PLACEHOLDER DESCRIPTION — Replace this with your official quiz event overview. Mention topic themes such as market history, corporate scandals, macroeconomic puzzles, brand origins, and buzzer round dynamics.',
    date: 'Date TBA (Sample)',
    time: 'Time TBA',
    venue: 'Venue TBA — CCOEW Campus',
    mode: 'Offline (Sample)',
    eligibility: 'Eligibility TBA',
    teamSize: '2 Members (Sample)',
    rules: [
      'PLACEHOLDER RULE: Strict no-phone and no-search policy during all rounds.',
      'PLACEHOLDER RULE: Confirm scoring and negative-marking rules per round.',
      'PLACEHOLDER RULE: Specify number of teams qualifying for stage finals.',
      'PLACEHOLDER RULE: Quizmaster verdict on answers is final.',
    ],
    schedule: [
      'Prelims (Time TBA) — Written elimination round (topics TBA).',
      'Round 2 (Time TBA) — Audio-visual and rapid-fire finance trivia.',
      'Finals (Time TBA) — High-stakes buzzer showdown and prize ceremony.',
    ],
    registrationUrl: '',
    registrationStatus: 'coming-soon',
    spoc: 'SPOC Name & Contact TBA',
    gallery: [
      'Placeholder image 1 — Written prelims auditorium view',
      'Placeholder image 2 — Stage buzzer showdown',
      'Placeholder image 3 — Visual round clue screen',
    ],
    image: '',
    suit: 'spade',
    rank: '10',
    motif: 'quiz',
    accentNote: 'Flagship Table 05',
    prizePool: 'Prizes TBA',
    isPlaceholder: true,
  },
  {
    id: 'evt-06',
    slug: 'mini-games',
    title: 'Mini-Games: Play. Think. Win.',
    tagline: 'Seven quick, finance-themed carnival games.',
    category: 'Mini Games',
    description:
      'A continuous drop-in carnival stall featuring 7 independent games — Currency Guess, Selling the Unsellable, Barter with a Curse, Note Detective, Emoji Ticker, Two Truths One Scam, and Stock Bulletin Hunt — introducing currency, negotiation, fraud detection, and valuation.',
    date: '14 & 21 Feb 2027',
    time: 'During the event',
    venue: 'Area between IT Building and Main Building, CCOEW Pune',
    mode: 'Offline',
    eligibility: 'Open to all branches and academic years; no prior finance knowledge required',
    teamSize: 'Individual or small groups (varies by game)',
    rules: [
      'Entry fee: ₹50 per person (includes 10 starting Fizzies); walk-in drop-in format with no separate registration link.',
      'Playing any mini-game costs 2 Fizzies; winning a round awards 4 Fizzies.',
      'Volunteers manage rules, timers, and scoring; all volunteer decisions are final.',
      'Maintain respectful conduct and return all reusable props after each round.',
    ],
    schedule: [
      'Continuous drop-in stall across 14 & 21 Feb 2027 — play any of the 7 games during the event.',
    ],
    registrationUrl: '',
    registrationStatus: 'coming-soon',
    spoc: 'Manasvi (7666445057), Ira (9403110000)',
    gallery: [],
    image: '',
    suit: 'diamond',
    rank: 'A',
    motif: 'poker',
    accentNote: 'Flagship Table 06',
    prizePool: 'Exciting gifts (goodies), badges, and stickers (stickers for all participants)',
    isPlaceholder: false,
  },
];

export const EVENT_CATEGORIES = [
  'All',
  ...Array.from(new Set(EVENTS.map((event) => event.category))),
];

export function getEventBySlug(slug: string): Event | undefined {
  return EVENTS.find((event) => event.slug === slug);
}

export function getRelatedEvents(currentSlug: string, limit = 3): Event[] {
  return EVENTS.filter((event) => event.slug !== currentSlug).slice(0, limit);
}

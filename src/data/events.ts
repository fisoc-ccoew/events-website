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

export interface GalleryPlaceholderItem {
  id: string;
  label: string;
  subtitle: string;
  aspect: 'wide' | 'tall' | 'square';
  src: string;
  suit: 'spade' | 'diamond' | 'club' | 'heart';
}

export const GALLERY_ITEMS: GalleryPlaceholderItem[] = [
  {
    id: 'gal-1',
    label: 'Archive Photo 01 — Opening Keynote',
    subtitle: 'Placeholder for flagship opening session & stage photography',
    aspect: 'wide',
    src: '',
    suit: 'spade',
  },
  {
    id: 'gal-2',
    label: 'Archive Photo 02 — Trading Floor',
    subtitle: 'Placeholder for live simulation & participant desk shots',
    aspect: 'square',
    src: '',
    suit: 'diamond',
  },
  {
    id: 'gal-3',
    label: 'Archive Photo 03 — Auction Table',
    subtitle: 'Placeholder for bidding paddles & strategy rounds',
    aspect: 'square',
    src: '',
    suit: 'club',
  },
  {
    id: 'gal-4',
    label: 'Archive Photo 04 — Policy Summit',
    subtitle: 'Placeholder for panel discussions & delegate debates',
    aspect: 'tall',
    src: '',
    suit: 'heart',
  },
  {
    id: 'gal-5',
    label: 'Archive Photo 05 — Winners Circle',
    subtitle: 'Placeholder for trophy distribution & club closing photo',
    aspect: 'square',
    src: '',
    suit: 'spade',
  },
  {
    id: 'gal-6',
    label: 'Archive Photo 06 — Organizing Team',
    subtitle: 'Placeholder for FiSOC core committee & volunteer showcase',
    aspect: 'wide',
    src: '',
    suit: 'diamond',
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
    slug: 'sample-event-capital-gambit',
    title: 'Sample Event 02: Capital Gambit',
    tagline: 'A high-stakes strategy case where every allocation is a bet.',
    category: 'Strategy',
    description:
      'PLACEHOLDER DESCRIPTION — Replace this copy with the official summary for your corporate strategy and case competition. Describe the industry problem, boardroom pitch expectations, financial modeling requirements, and judging criteria.',
    date: 'Date TBA (Sample)',
    time: 'Time TBA',
    venue: 'Venue TBA — CCOEW Campus',
    mode: 'Hybrid (Sample)',
    eligibility: 'Eligibility TBA (Confirm inter-college rules)',
    teamSize: '2–4 Members (Sample)',
    rules: [
      'PLACEHOLDER RULE: Specify submission format (PDF / deck slide limit).',
      'PLACEHOLDER RULE: Clarify whether external data sources must be cited.',
      'PLACEHOLDER RULE: Note pitch duration and Q&A time limit.',
      'PLACEHOLDER RULE: Add originality and plagiarism guidelines.',
    ],
    schedule: [
      'Stage 1 (Date TBA) — Case release and preliminary deck submission.',
      'Stage 2 (Date TBA) — Shortlist announcement and mentor check-in.',
      'Final Stage (Time TBA) — Live boardroom presentation before judges.',
    ],
    registrationUrl: '',
    registrationStatus: 'open',
    spoc: 'SPOC Name & Contact TBA',
    gallery: [
      'Placeholder image 1 — Finalist boardroom presentation',
      'Placeholder image 2 — Judges deliberation table',
      'Placeholder image 3 — Strategy deck showcase',
    ],
    image: '',
    suit: 'diamond',
    rank: 'K',
    motif: 'strategy',
    accentNote: 'Flagship Table 02',
    prizePool: 'Prizes TBA',
    isPlaceholder: true,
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
    slug: 'sample-event-quant-bluff-simulation',
    title: 'Sample Event 06: Quant Bluff',
    tagline: 'Calculated probability meets composure under pressure.',
    category: 'Simulation',
    description:
      'PLACEHOLDER DESCRIPTION — Replace this with the official description for your probability, game-theory, or risk-simulation flagship event. Describe how participants balance mathematical intuition against rival behaviour.',
    date: 'Date TBA (Sample)',
    time: 'Time TBA',
    venue: 'Venue TBA — CCOEW Campus',
    mode: 'Offline (Sample)',
    eligibility: 'Eligibility TBA',
    teamSize: '1–2 Members (Sample)',
    rules: [
      'PLACEHOLDER RULE: Confirm whether chips/tokens carry over across tables.',
      'PLACEHOLDER RULE: Detail elimination thresholds and blind escalations.',
      'PLACEHOLDER RULE: State anti-collusion and fair-play guidelines.',
      'PLACEHOLDER RULE: Confirm tie-break procedure for final standings.',
    ],
    schedule: [
      'Check-in (Time TBA) — Table assignment and token allocation.',
      'Heat Rounds (Time TBA) — Multi-table probability challenges.',
      'Championship (Time TBA) — Final table showdown and award distribution.',
    ],
    registrationUrl: '',
    registrationStatus: 'closed',
    spoc: 'SPOC Name & Contact TBA',
    gallery: [
      'Placeholder image 1 — Game-theory chip table layout',
      'Placeholder image 2 — Final table showdown',
      'Placeholder image 3 — Leaderboard announcement',
    ],
    image: '',
    suit: 'diamond',
    rank: 'A',
    motif: 'poker',
    accentNote: 'Flagship Table 06',
    prizePool: 'Prizes TBA',
    isPlaceholder: true,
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

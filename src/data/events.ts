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
    slug: 'monopoly',
    title: 'Monopoly',
    tagline: 'A 44-space finance board game of crashes, bulletins, and net worth.',
    category: 'Simulation',
    description:
      'A 44-space clockwise finance board game (FisoCoins / ₹ ledger) featuring market bulletins, board-triggered Market Crashes, Investment Desk instruments, and net-worth scoring at the final bell.',
    date: '14 & 21 Feb 2027',
    time: '6 hours total (3 rounds per day: 2 qualifiers + 1 final)',
    venue: 'Main Quad',
    mode: 'Offline',
    eligibility: 'TBA',
    teamSize: '3',
    rules: [
      '44-space clockwise loop; starting cash ₹2,500 and Payday ₹300.',
      'Market Crash occurs at position 10; Investment Desk at position 13 offers FD, PPF, Gold Bonds, and Bitcoin units.',
      'Bull/Bear market bulletins trigger after rounds 5, 10, and 15; final bell is at round 20 with a net-worth tie-breaker.',
      'Registration fee: TBA.',
    ],
    schedule: [
      'Day 1 (14 Feb 2027) — 3 rounds: 2 qualifiers + 1 final.',
      'Day 2 (21 Feb 2027) — 3 rounds: 2 qualifiers + 1 final.',
    ],
    registrationUrl: '',
    registrationStatus: 'coming-soon',
    spoc: 'Arya (9823699644), Kartiki (8530399918), Urja (7038149076)',
    gallery: [],
    image: '',
    suit: 'spade',
    rank: 'A',
    motif: 'trading',
    accentNote: 'Flagship Table 01',
    prizePool: '₹6,000',
    isPlaceholder: false,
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
    slug: 'fintech-hackathon-2027',
    title: 'FinTech Hackathon 2027 (TRON: Enter the Grid)',
    tagline: 'Where finance meets the future.',
    category: 'Hackathon',
    description:
      'An inter-college hackathon bringing together innovators and tech enthusiasts to build AI, ML, blockchain, automation, and digital infrastructure solutions for real-world financial challenges.',
    date: '14 Feb 2027',
    time: 'TBA',
    venue: 'Online',
    mode: 'Online',
    eligibility: 'TBA',
    teamSize: 'Solo and team',
    rules: [
      'Theme: TRON: ENTER THE GRID | Venue: Online.',
      'Domains: 01 AI-Driven Financial Intelligence & Automation; 02 Digital Payments, Financial Security & Fraud Prevention; 03 Financial Inclusion & Alternative Credit Systems; 04 Cross-Border Payments & Global Financial Systems; 05 Behavioural Finance & Personal Financial Management; 06 Inclusive FinTech & Smart Business Solutions.',
      'Evaluation criteria: Problem Understanding, Innovation, Technical Implementation, Feasibility, Impact, Overall Quality.',
      'Registration fee: TBA.',
    ],
    schedule: [
      'Registrations & PPT submissions open — 6 Jan 2027.',
      'Round 1 submissions close — 4 Feb 2027.',
      'Round 1 results & Round 2 submissions open — 5 Feb 2027.',
      'Round 2 submissions close — 9 Feb 2027.',
      'Round 2 results — 10 Feb 2027.',
      'Final presentations — 14 Feb 2027.',
    ],
    registrationUrl: '',
    registrationStatus: 'coming-soon',
    spoc: 'Bhumika (9555775679), Prisha (9975670530)',
    gallery: [
      '/assets/events/fintech-hackathon/gallery-1.jpeg',
      '/assets/events/fintech-hackathon/gallery-2.jpeg',
      '/assets/events/fintech-hackathon/gallery-3.jpeg',
      '/assets/events/fintech-hackathon/gallery-4.jpeg',
    ],
    image: '/assets/events/fintech-hackathon/cover.jpeg',
    suit: 'club',
    rank: 'Q',
    motif: 'auction',
    accentNote: 'Flagship Table 03',
    prizePool: 'TBA',
    isPlaceholder: false,
  },
  {
    id: 'evt-04',
    slug: 'workshop-1-financial-statements',
    title: 'Workshop 1: Understanding Financial Statements & Exploring Finance Careers',
    tagline: 'Finance & Quant Finance — financial statements, careers, and quantitative finance.',
    category: 'Workshop',
    description:
      'Day 1: Understanding Financial Statements & Exploring Finance Careers — A session introducing engineering students to Income Statements, Balance Sheets, and Cash Flow Statements, plus a hands-on Excel/Google Sheets exercise.',
    date: 'TBA',
    time: '10:00 am to 3:00 pm (Duration: 2.5 hours)',
    venue: 'TBA',
    mode: 'TBA',
    eligibility: 'TBA',
    teamSize: 'TBA',
    rules: [
      'Speaker: Ajita Jain, CFA.',
      'Covers Income Statements, Balance Sheets, and Cash Flow Statements with a hands-on Excel/Google Sheets exercise.',
      'Registration fee: TBA.',
    ],
    schedule: [],
    registrationUrl: '',
    registrationStatus: 'coming-soon',
    spoc: 'Tanvi (8788082422), Purva (8208626316)',
    gallery: [],
    image: '',
    suit: 'heart',
    rank: 'J',
    motif: 'policy',
    accentNote: 'Flagship Table 04',
    prizePool: '',
    isPlaceholder: false,
  },
  {
    id: 'evt-05',
    slug: 'workshop-2-quant-finance',
    title: 'Workshop 2: Quant Finance',
    tagline: 'Finance & Quant Finance — financial statements, careers, and quantitative finance.',
    category: 'Workshop',
    description:
      'Day 2: Quant Finance — A primarily theoretical session (duration, speaker, and final theme to be confirmed) introducing quantitative finance, its fundamentals, and applications across finance, technology, and research.',
    date: 'TBA',
    time: 'TBA',
    venue: 'TBA',
    mode: 'TBA',
    eligibility: 'TBA',
    teamSize: 'TBA',
    rules: [
      'Format: Theoretical.',
      'Speaker: TBA.',
      'Duration: TBA.',
      'Theme: TBA.',
      'Registration fee: TBA.',
    ],
    schedule: [],
    registrationUrl: '',
    registrationStatus: 'coming-soon',
    spoc: 'Tanvi (8788082422), Purva (8208626316)',
    gallery: [],
    image: '',
    suit: 'spade',
    rank: '10',
    motif: 'quiz',
    accentNote: 'Flagship Table 05',
    prizePool: '',
    isPlaceholder: false,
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

import { useId } from 'react';
import type { CardSuit } from '../../types/event';

export type PlayingCardRank = 'A' | 'K' | 'Q' | 'J' | '10';

export interface PlayingCardFaceProps {
  rank: PlayingCardRank;
  suit: CardSuit;
  gilded?: boolean;
}

export interface PlayingCardBackProps {
  suit?: CardSuit;
  gilded?: boolean;
  tone?: 'oxblood' | 'charcoal' | 'wine';
}

const SUIT_PATH: Record<CardSuit, string> = {
  spade:
    'M12 2.2C9.2 6.8 4.2 9.7 4.2 14.2a4.6 4.6 0 0 0 4.7 4.6c1.55 0 2.55-.82 2.98-1.78.42.96 1.42 1.78 2.98 1.78A4.6 4.6 0 0 0 19.8 14.2c0-4.5-5-7.4-7.8-12Zm-1.15 15.6L8.8 21.8h6.4l-2.05-4h-2.3Z',
  heart:
    'M12 21.2c-.45 0-.88-.18-1.2-.48C7.15 17.3 3.2 13.8 3.2 9.35A4.9 4.9 0 0 1 8.1 4.4c1.6 0 3.05.84 3.9 2.12.85-1.28 2.3-2.12 3.9-2.12a4.9 4.9 0 0 1 4.9 4.95c0 4.45-3.95 7.95-7.6 11.37-.32.3-.75.48-1.2.48Z',
  diamond: 'M12 2.1 19.8 12 12 21.9 4.2 12 12 2.1Z',
  club:
    'M12 2.6a3.85 3.85 0 0 0-3.35 5.75A3.95 3.95 0 0 0 4.2 12.2a3.95 3.95 0 0 0 6.42 3.05c-.12 2.25-.86 4.5-2.32 6.55h7.4c-1.46-2.05-2.2-4.3-2.32-6.55a3.95 3.95 0 0 0 6.42-3.05 3.95 3.95 0 0 0-4.45-3.85A3.85 3.85 0 0 0 12 2.6Z',
};

const isRedSuit = (suit: CardSuit) => suit === 'heart' || suit === 'diamond';

/** Positions for an authentic symmetrical 10-pip playing card (in 0..100 x 0..140 card coords). */
const TEN_PIPS: Array<{ x: number; y: number; flip?: boolean }> = [
  { x: 34, y: 31 },
  { x: 66, y: 31 },
  { x: 50, y: 45 },
  { x: 34, y: 58 },
  { x: 66, y: 58 },
  { x: 34, y: 82, flip: true },
  { x: 66, y: 82, flip: true },
  { x: 50, y: 95, flip: true },
  { x: 34, y: 109, flip: true },
  { x: 66, y: 109, flip: true },
];

function SuitSymbol({
  suit,
  x,
  y,
  size,
  color,
  flip = false,
  opacity = 1,
}: {
  suit: CardSuit;
  x: number;
  y: number;
  size: number;
  color: string;
  flip?: boolean;
  opacity?: number;
}) {
  const scale = size / 24;
  const half = size / 2;
  const transform = flip
    ? `translate(${x + half}, ${y + half}) rotate(180) scale(${scale})`
    : `translate(${x - half}, ${y - half}) scale(${scale})`;

  return <path d={SUIT_PATH[suit]} fill={color} opacity={opacity} transform={transform} />;
}

/**
 * Vintage symmetrical double-ended court crest (King / Queen / Jack) drawn
 * inside a 100×140 card coordinate space.
 */
function CourtHalf({
  rank,
  suit,
  ink,
  accent,
  gold,
  yFlip = false,
}: {
  rank: 'K' | 'Q' | 'J';
  suit: CardSuit;
  ink: string;
  accent: string;
  gold: string;
  yFlip?: boolean;
}) {
  return (
    <g transform={yFlip ? 'translate(100, 140) rotate(180)' : undefined}>
      {/* Background hatching wedge */}
      <path d="M23 23 H77 V68 L50 58 L23 68 Z" fill={gold} fillOpacity="0.1" />

      {/* Shoulder mantle / royal robe */}
      <path
        d="M27 69 C28 54, 37 48, 50 48 C63 48, 72 54, 73 69 Z"
        fill={accent}
        fillOpacity="0.9"
        stroke={gold}
        strokeWidth="0.95"
      />
      <path
        d="M35 69 L50 53 L65 69"
        fill="none"
        stroke="#f8f1e4"
        strokeOpacity="0.6"
        strokeWidth="0.85"
      />
      <path
        d="M42 69 C43 60, 46 56, 50 56 C54 56, 57 60, 58 69"
        fill={ink}
        fillOpacity="0.85"
        stroke={gold}
        strokeWidth="0.7"
      />

      {/* Collar & lapel trim */}
      <path d="M40 50 L50 58 L60 50" fill="#f8f1e4" stroke={gold} strokeWidth="0.8" />

      {/* Engraved stylized portrait head */}
      <ellipse cx="50" cy="40.5" rx="7.2" ry="8.5" fill="#f4e7d2" stroke={ink} strokeWidth="0.85" />
      <path d="M45 39.2 C46.4 38.4, 47.6 38.4, 48.6 39" stroke={ink} strokeWidth="0.6" fill="none" />
      <path d="M51.4 39 C52.4 38.4, 53.6 38.4, 55 39.2" stroke={ink} strokeWidth="0.6" fill="none" />
      <path d="M50 39.5 L49.4 42.6 L50.8 42.8" stroke={ink} strokeWidth="0.45" fill="none" opacity="0.7" />
      <path d="M47.8 44.8 Q50 45.8 52.2 44.8" stroke={accent} strokeWidth="0.6" fill="none" />

      {/* Hair / beard framing */}
      <path
        d="M42.6 38 C42.2 43, 42.6 47.5, 44.4 49.5 C44 45.5, 44.4 42, 44.6 39.2 Z"
        fill={ink}
        opacity="0.78"
      />
      <path
        d="M57.4 38 C57.8 43, 57.4 47.5, 55.6 49.5 C56 45.5, 55.6 42, 55.4 39.2 Z"
        fill={ink}
        opacity="0.78"
      />

      {rank === 'K' && (
        <g>
          {/* Imperial Crown */}
          <path
            d="M41.5 34.5 L40.5 26.5 L45.8 30.2 L50 24.4 L54.2 30.2 L59.5 26.5 L58.5 34.5 Z"
            fill={gold}
            stroke={ink}
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="24.4" r="1.25" fill={accent} />
          <circle cx="40.5" cy="26.5" r="0.95" fill={accent} />
          <circle cx="59.5" cy="26.5" r="0.95" fill={accent} />
          <rect x="41.5" y="32.2" width="17" height="2.4" rx="0.6" fill={accent} />
          {/* Raised Sword */}
          <line x1="30" y1="62" x2="30" y2="31" stroke={ink} strokeWidth="1.2" strokeLinecap="round" />
          <line x1="26.2" y1="45" x2="33.8" y2="45" stroke={gold} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="30" cy="29.5" r="1.2" fill={gold} />
        </g>
      )}

      {rank === 'Q' && (
        <g>
          {/* Ornate Tiara / Diadem */}
          <path
            d="M42.2 34.2 C43 29.2, 46.2 26.4, 50 25 C53.8 26.4, 57 29.2, 57.8 34.2 Z"
            fill={gold}
            stroke={ink}
            strokeWidth="0.75"
          />
          <path d="M50 26.8 L51.7 30.2 L50 32.8 L48.3 30.2 Z" fill={accent} />
          <circle cx="45.2" cy="31.5" r="0.9" fill="#f8f1e4" />
          <circle cx="54.8" cy="31.5" r="0.9" fill="#f8f1e4" />
          {/* Royal Rose / Scepter */}
          <line x1="69.5" y1="64" x2="69.5" y2="36" stroke={gold} strokeWidth="1" />
          <circle cx="69.5" cy="34.5" r="3.2" fill={accent} stroke={gold} strokeWidth="0.75" />
          <circle cx="69.5" cy="34.5" r="1.1" fill="#f8f1e4" />
        </g>
      )}

      {rank === 'J' && (
        <g>
          {/* Plumed Velvet Beret */}
          <path
            d="M40.5 34.2 C40.8 27.6, 46.2 25.6, 51.8 26.4 C56.8 27.2, 59.5 30, 59.5 34.2 Z"
            fill={accent}
            stroke={gold}
            strokeWidth="0.8"
          />
          <path
            d="M54 27.4 C59 24.4, 64.5 24.8, 67 27.6 C63.4 27.6, 59.6 28.4, 56 30.4 Z"
            fill={gold}
          />
          <line x1="41" y1="33.2" x2="59" y2="33.2" stroke={gold} strokeWidth="1.2" />
          {/* Engraved Halberd */}
          <line x1="69.5" y1="65" x2="69.5" y2="27" stroke={ink} strokeWidth="1.1" />
          <path d="M69.5 27 L74.2 35 L69.5 39 L66.6 34.8 Z" fill={gold} stroke={ink} strokeWidth="0.65" />
        </g>
      )}

      {/* Corner crest suit badge */}
      <SuitSymbol suit={suit} x={68} y={29} size={9.5} color={ink} opacity={0.92} />
      <SuitSymbol suit={suit} x={32} y={59} size={8} color="#f8f1e4" opacity={0.85} />
    </g>
  );
}

/**
 * High-detail vintage playing-card FACE artwork rendered as a crisp inline SVG.
 * Uses a 2.5 : 3.5 poker aspect ratio (viewBox 0 0 100 140).
 */
export function PlayingCardFace({ rank, suit, gilded = false }: PlayingCardFaceProps) {
  const uid = useId().replace(/:/g, '');
  const stockGradId = `${uid}-stock`;
  const goldGradId = `${uid}-gold`;
  const glossGradId = `${uid}-gloss`;
  const red = isRedSuit(suit);
  const ink = red ? '#8c1821' : '#1b1314';
  const courtAccent = red ? '#6f171b' : '#450609';
  const gold = gilded ? `url(#${goldGradId})` : '#b99352';

  return (
    <svg viewBox="0 0 100 140" className="pcard__svg" aria-hidden="true">
      <defs>
        <linearGradient id={stockGradId} x1="8%" y1="4%" x2="92%" y2="96%">
          <stop offset="0%" stopColor="#fcf7ed" />
          <stop offset="52%" stopColor="#f1e4cc" />
          <stop offset="100%" stopColor="#ddcba8" />
        </linearGradient>
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f0d9a3" />
          <stop offset="48%" stopColor="#c6a56a" />
          <stop offset="100%" stopColor="#8d6b34" />
        </linearGradient>
        <linearGradient id={glossGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="42%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="100%" stopColor="#450609" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Ivory card stock base */}
      <rect x="0.75" y="0.75" width="98.5" height="138.5" rx="7.2" fill={`url(#${stockGradId})`} />

      {/* Outer crisp card trim (gilded for highlighted cards) */}
      <rect
        x="1"
        y="1"
        width="98"
        height="138"
        rx="7"
        fill="none"
        stroke={gilded ? `url(#${goldGradId})` : 'rgba(130, 102, 58, 0.58)'}
        strokeWidth={gilded ? 1.8 : 1}
      />

      {/* Subtle inner pinstripe border */}
      <rect
        x="4.5"
        y="4.5"
        width="91"
        height="131"
        rx="4.6"
        fill="none"
        stroke={gilded ? '#c6a56a' : 'rgba(69, 6, 9, 0.2)'}
        strokeWidth="0.6"
      />

      {/* Inner artwork frame (classic playing card window) */}
      <rect
        x="21"
        y="21"
        width="58"
        height="98"
        rx="2.6"
        fill={rank === 'A' ? 'rgba(198, 165, 106, 0.05)' : 'rgba(69, 6, 9, 0.025)'}
        stroke={gilded ? `url(#${goldGradId})` : 'rgba(69, 6, 9, 0.34)'}
        strokeWidth={gilded ? 1.05 : 0.75}
      />

      {/* Corner tick flourishes on frame */}
      <g stroke={gold} strokeWidth="0.7" opacity={gilded ? 0.9 : 0.5}>
        <line x1="21" y1="26" x2="26" y2="21" />
        <line x1="79" y1="26" x2="74" y2="21" />
        <line x1="21" y1="114" x2="26" y2="119" />
        <line x1="79" y1="114" x2="74" y2="119" />
      </g>

      {/* Center artwork by rank */}
      {rank === 'A' && (
        <g>
          {/* Radiant vintage Ace guilloche medallion */}
          <circle cx="50" cy="70" r="24" fill="none" stroke={gold} strokeWidth="0.7" strokeDasharray="2 2.4" opacity="0.82" />
          <circle cx="50" cy="70" r="19.5" fill="rgba(198, 165, 106, 0.09)" stroke={gold} strokeWidth="0.8" />
          <circle cx="50" cy="70" r="15.5" fill="none" stroke={ink} strokeOpacity="0.22" strokeWidth="0.5" />

          {/* Cardinal filigree rays */}
          <g stroke={gold} strokeWidth="0.75" opacity="0.75">
            <line x1="50" y1="33" x2="50" y2="43" />
            <line x1="50" y1="97" x2="50" y2="107" />
            <line x1="24" y1="70" x2="29" y2="70" />
            <line x1="71" y1="70" x2="76" y2="70" />
          </g>

          {/* Grand Ace Suit Emblem */}
          <SuitSymbol suit={suit} x={50} y={70} size={31} color={ink} />
          <SuitSymbol suit={suit} x={50} y={70} size={11} color={gilded ? '#dfc48f' : '#f1e4cc'} opacity={suit === 'diamond' ? 0.45 : 0.22} />

          {/* Micro engraved house caption on Aces */}
          <text
            x="50"
            y="112"
            textAnchor="middle"
            fontFamily="var(--font-editorial)"
            fontSize="4.9"
            fontWeight="700"
            letterSpacing="1.6"
            fill={ink}
            opacity="0.65"
          >
            FISOC ROYALE
          </text>
          <text
            x="50"
            y="30.5"
            textAnchor="middle"
            fontFamily="var(--font-editorial)"
            fontSize="4.3"
            fontWeight="600"
            letterSpacing="1.4"
            fill={gold}
            opacity="0.9"
          >
            NO. 01
          </text>
        </g>
      )}

      {(rank === 'K' || rank === 'Q' || rank === 'J') && (
        <g>
          <CourtHalf rank={rank} suit={suit} ink={ink} accent={courtAccent} gold="#c6a56a" />
          <CourtHalf rank={rank} suit={suit} ink={ink} accent={courtAccent} gold="#c6a56a" yFlip />
          {/* Diagonal royal dividing sash */}
          <line x1="21" y1="70" x2="79" y2="70" stroke={gold} strokeWidth="0.9" />
          <rect x="46" y="67.5" width="8" height="5" rx="0.8" fill="#f1e4cc" stroke={gold} strokeWidth="0.7" />
          <path d="M50 68.4 L52 70 L50 71.6 L48 70 Z" fill={ink} />
        </g>
      )}

      {rank === '10' && (
        <g>
          {TEN_PIPS.map((pip, idx) => (
            <SuitSymbol
              key={`${pip.x}-${pip.y}-${idx}`}
              suit={suit}
              x={pip.x}
              y={pip.y}
              size={14}
              color={ink}
              flip={pip.flip}
            />
          ))}
        </g>
      )}

      {/* Top-Left Index */}
      <g>
        <text
          x="12.5"
          y={rank === '10' ? '17.6' : '18.2'}
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontSize={rank === '10' ? '11.4' : '13.2'}
          fontWeight="700"
          letterSpacing={rank === '10' ? '-0.6' : '0'}
          fill={ink}
        >
          {rank}
        </text>
        <SuitSymbol suit={suit} x={12.5} y={26.5} size={9.5} color={ink} />
      </g>

      {/* Bottom-Right Inverted Index */}
      <g transform="translate(100, 140) rotate(180)">
        <text
          x="12.5"
          y={rank === '10' ? '17.6' : '18.2'}
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontSize={rank === '10' ? '11.4' : '13.2'}
          fontWeight="700"
          letterSpacing={rank === '10' ? '-0.6' : '0'}
          fill={ink}
        >
          {rank}
        </text>
        <SuitSymbol suit={suit} x={12.5} y={26.5} size={9.5} color={ink} />
      </g>

      {/* Subtle directional satin gloss over card face */}
      <rect x="0.75" y="0.75" width="98.5" height="138.5" rx="7.2" fill={`url(#${glossGradId})`} />
    </svg>
  );
}

/**
 * Vintage luxury playing-card BACK artwork with crisp ivory outer margin,
 * intricate diamond-lattice guilloche field, corner rosettes, and center seal.
 */
export function PlayingCardBack({
  suit = 'spade',
  gilded = false,
  tone = 'oxblood',
}: PlayingCardBackProps) {
  const uid = useId().replace(/:/g, '');
  const backGradId = `${uid}-back`;
  const latticeId = `${uid}-lattice`;
  const goldGradId = `${uid}-gold`;

  const palette = {
    oxblood: ['#6e171c', '#450609', '#280305'],
    wine: ['#7f1d23', '#520a0e', '#300507'],
    charcoal: ['#2e2425', '#1d1616', '#120d0d'],
  }[tone];

  return (
    <svg viewBox="0 0 100 140" className="pcard__svg" aria-hidden="true">
      <defs>
        <linearGradient id={backGradId} x1="12%" y1="6%" x2="88%" y2="94%">
          <stop offset="0%" stopColor={palette[0]} />
          <stop offset="55%" stopColor={palette[1]} />
          <stop offset="100%" stopColor={palette[2]} />
        </linearGradient>
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f0d9a3" />
          <stop offset="52%" stopColor="#c6a56a" />
          <stop offset="100%" stopColor="#8d6b34" />
        </linearGradient>
        <pattern id={latticeId} width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M4 0 L8 4 L4 8 L0 4 Z" fill="none" stroke="#dfc48f" strokeOpacity="0.22" strokeWidth="0.55" />
          <circle cx="4" cy="4" r="0.7" fill="#dfc48f" fillOpacity="0.28" />
        </pattern>
      </defs>

      {/* Authentic white/ivory card back margin */}
      <rect x="0.75" y="0.75" width="98.5" height="138.5" rx="7.2" fill="#f1e4cc" />
      <rect
        x="1"
        y="1"
        width="98"
        height="138"
        rx="7"
        fill="none"
        stroke={gilded ? `url(#${goldGradId})` : 'rgba(130, 102, 58, 0.5)'}
        strokeWidth={gilded ? 1.6 : 0.9}
      />

      {/* Printed burgundy/charcoal inner back plate */}
      <rect x="6.5" y="6.5" width="87" height="127" rx="4.2" fill={`url(#${backGradId})`} />
      <rect x="6.5" y="6.5" width="87" height="127" rx="4.2" fill={`url(#${latticeId})`} />

      {/* Double antique-gold filigree border */}
      <rect
        x="9.5"
        y="9.5"
        width="81"
        height="121"
        rx="2.8"
        fill="none"
        stroke={`url(#${goldGradId})`}
        strokeWidth="1"
      />
      <rect
        x="12.5"
        y="12.5"
        width="75"
        height="115"
        rx="1.8"
        fill="none"
        stroke="#dfc48f"
        strokeOpacity="0.45"
        strokeWidth="0.55"
        strokeDasharray="1.8 1.8"
      />

      {/* Corner diamond medallions */}
      {[
        [18, 18],
        [82, 18],
        [18, 122],
        [82, 122],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <path
            d={`M${cx} ${cy - 4.2} L${cx + 4.2} ${cy} L${cx} ${cy + 4.2} L${cx - 4.2} ${cy} Z`}
            fill={palette[2]}
            stroke="#dfc48f"
            strokeWidth="0.7"
          />
          <circle cx={cx} cy={cy} r="1.1" fill="#dfc48f" />
        </g>
      ))}

      {/* Ornamental top & bottom guilloche arcs */}
      <path d="M26 24 Q50 38 74 24" fill="none" stroke="#dfc48f" strokeOpacity="0.55" strokeWidth="0.75" />
      <path d="M26 116 Q50 102 74 116" fill="none" stroke="#dfc48f" strokeOpacity="0.55" strokeWidth="0.75" />

      {/* Inner lozenge frame */}
      <path
        d="M50 32 L78 70 L50 108 L22 70 Z"
        fill={palette[2]}
        fillOpacity="0.72"
        stroke={`url(#${goldGradId})`}
        strokeWidth="0.95"
      />
      <path
        d="M50 38 L72 70 L50 102 L28 70 Z"
        fill="none"
        stroke="#dfc48f"
        strokeOpacity="0.42"
        strokeWidth="0.55"
      />

      {/* Central Casino Royale rosette seal */}
      <circle cx="50" cy="70" r="14.5" fill={palette[1]} stroke={`url(#${goldGradId})`} strokeWidth="1.05" />
      <circle cx="50" cy="70" r="11.5" fill="none" stroke="#dfc48f" strokeOpacity="0.48" strokeWidth="0.55" strokeDasharray="1.5 1.8" />
      <SuitSymbol suit={suit} x={50} y={70} size={13} color="#dfc48f" />

      {/* Micro cardinal stars */}
      <circle cx="50" cy="45" r="1.1" fill="#dfc48f" opacity="0.85" />
      <circle cx="50" cy="95" r="1.1" fill="#dfc48f" opacity="0.85" />
    </svg>
  );
}

/**
 * Bespoke large-format vintage burgundy-and-gold card back designed specifically
 * for the hero's front Ace of Spades card when it performs its 3D vertical flip.
 * Matches the Casino Royale / FiSOC House Ledger aesthetic at 245x350 scale.
 */
export function HeroAceCardBack() {
  const uid = useId().replace(/:/g, '');
  const bgId = `${uid}-hbg`;
  const goldId = `${uid}-hgold`;
  const latticeId = `${uid}-hlat`;
  const glowId = `${uid}-hglow`;

  return (
    <svg viewBox="0 0 245 350" className="hero-card__back-svg" aria-hidden="true">
      <defs>
        <linearGradient id={bgId} x1="10%" y1="6%" x2="90%" y2="94%">
          <stop offset="0%" stopColor="#6f171b" />
          <stop offset="52%" stopColor="#450609" />
          <stop offset="100%" stopColor="#1e0607" />
        </linearGradient>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f3dfb0" />
          <stop offset="48%" stopColor="#c6a56a" />
          <stop offset="100%" stopColor="#8d6b34" />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#dfc48f" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#dfc48f" stopOpacity="0" />
        </radialGradient>
        <pattern id={latticeId} width="16" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M8 0 L16 8 L8 16 L0 8 Z"
            fill="none"
            stroke="#dfc48f"
            strokeOpacity="0.18"
            strokeWidth="0.75"
          />
          <circle cx="8" cy="8" r="1" fill="#dfc48f" fillOpacity="0.26" />
        </pattern>
      </defs>

      {/* Deep oxblood engraved base (framed by outer antique-gold border) */}
      <rect x="0.75" y="0.75" width="243.5" height="348.5" rx="13" fill={`url(#${bgId})`} />
      <rect x="1" y="1" width="243" height="348" rx="13" fill="none" stroke={`url(#${goldId})`} strokeWidth="2.4" />

      {/* Outer crisp ivory hairline margin inside gold bevel */}
      <rect
        x="11"
        y="11"
        width="223"
        height="328"
        rx="8"
        fill="none"
        stroke="#f1e5d0"
        strokeOpacity="0.46"
        strokeWidth="1"
      />

      {/* Printed lattice tapestry field */}
      <rect x="16" y="16" width="213" height="318" rx="6" fill={`url(#${latticeId})`} />
      <rect x="16" y="16" width="213" height="318" rx="6" fill={`url(#${glowId})`} />

      {/* Double antique-gold filigree frames */}
      <rect x="16" y="16" width="213" height="318" rx="6" fill="none" stroke={`url(#${goldId})`} strokeWidth="1.6" />
      <rect
        x="22"
        y="22"
        width="201"
        height="306"
        rx="4"
        fill="none"
        stroke="#dfc48f"
        strokeOpacity="0.52"
        strokeWidth="0.9"
        strokeDasharray="3.2 3.2"
      />

      {/* Four ornate corner diamond & spade rosettes */}
      {[
        [36, 36],
        [209, 36],
        [36, 314],
        [209, 314],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <path
            d={`M${cx} ${cy - 11} L${cx + 11} ${cy} L${cx} ${cy + 11} L${cx - 11} ${cy} Z`}
            fill="#2b0406"
            stroke={`url(#${goldId})`}
            strokeWidth="1.15"
          />
          <circle cx={cx} cy={cy} r="3" fill="#dfc48f" />
        </g>
      ))}

      {/* Symmetrical upper & lower engraved guilloche scrolls */}
      <path d="M54 44 Q122.5 84 191 44" fill="none" stroke="#dfc48f" strokeOpacity="0.62" strokeWidth="1.2" />
      <path d="M68 38 Q122.5 66 177 38" fill="none" stroke="#c6a56a" strokeOpacity="0.38" strokeWidth="0.8" />
      <path d="M54 306 Q122.5 266 191 306" fill="none" stroke="#dfc48f" strokeOpacity="0.62" strokeWidth="1.2" />
      <path d="M68 312 Q122.5 284 177 312" fill="none" stroke="#c6a56a" strokeOpacity="0.38" strokeWidth="0.8" />

      {/* Tall royal lozenge */}
      <path
        d="M122.5 66 L192 175 L122.5 284 L53 175 Z"
        fill="#240406"
        fillOpacity="0.72"
        stroke={`url(#${goldId})`}
        strokeWidth="1.8"
      />
      <path
        d="M122.5 79 L179 175 L122.5 271 L66 175 Z"
        fill="none"
        stroke="#dfc48f"
        strokeOpacity="0.48"
        strokeWidth="1"
      />

      {/* Fine sunburst ticks radiating around center medallion */}
      <g stroke="#dfc48f" strokeOpacity="0.35" strokeWidth="0.9">
        {Array.from({ length: 16 }, (_, idx) => {
          const angle = (idx * 360) / 16;
          return (
            <line
              key={angle}
              x1="122.5"
              y1="121"
              x2="122.5"
              y2="132"
              transform={`rotate(${angle} 122.5 175)`}
            />
          );
        })}
      </g>

      {/* Central FiSOC Royale Crest Medallion */}
      <circle cx="122.5" cy="175" r="42" fill="#3a070a" stroke={`url(#${goldId})`} strokeWidth="2.2" />
      <circle
        cx="122.5"
        cy="175"
        r="36"
        fill="none"
        stroke="#dfc48f"
        strokeOpacity="0.58"
        strokeWidth="0.9"
        strokeDasharray="2.5 3.2"
      />
      <circle cx="122.5" cy="175" r="30.5" fill="#230406" stroke="#c6a56a" strokeOpacity="0.42" strokeWidth="0.75" />

      {/* Center spade crown + monogram */}
      <SuitSymbol suit="spade" x={122.5} y={160} size={19} color="#dfc48f" />
      <text
        x="122.5"
        y="186"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="16"
        fontWeight="700"
        letterSpacing="2.4"
        fill="#f1e5d0"
      >
        FS
      </text>
      <text
        x="122.5"
        y="196.5"
        textAnchor="middle"
        fontFamily="var(--font-editorial)"
        fontSize="5.8"
        fontWeight="600"
        letterSpacing="2.2"
        fill="#dfc48f"
        opacity="0.88"
      >
        ROYALE
      </text>

      {/* Top & bottom house micro-inscriptions */}
      <text
        x="122.5"
        y="108"
        textAnchor="middle"
        fontFamily="var(--font-editorial)"
        fontSize="7.4"
        fontWeight="600"
        letterSpacing="2.8"
        fill="#dfc48f"
        opacity="0.82"
      >
        FISOC
      </text>
      <text
        x="122.5"
        y="248"
        textAnchor="middle"
        fontFamily="var(--font-editorial)"
        fontSize="7.4"
        fontWeight="600"
        letterSpacing="2.8"
        fill="#dfc48f"
        opacity="0.82"
      >
        CCOEW
      </text>
    </svg>
  );
}


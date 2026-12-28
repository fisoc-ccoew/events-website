import { useId } from 'react';
import type { CSSProperties } from 'react';
import type { CardSuit, EventMotif } from '../../types/event';
import { SuitGlyph } from './SuitGlyph';
import './CasinoMotifs.css';

export type MotifTone = 'gold' | 'oxblood' | 'wine' | 'ink';

/* -------------------------------------------------------------------------- */
/* CornerFiligree — Vintage Playing-Card & Share-Certificate Corner Bracket   */
/* -------------------------------------------------------------------------- */

export interface CornerFiligreeProps {
  position?: 'tl' | 'tr' | 'bl' | 'br';
  size?: number;
  tone?: MotifTone;
  className?: string;
}

export function CornerFiligree({
  position = 'tl',
  size = 28,
  tone = 'gold',
  className = '',
}: CornerFiligreeProps) {
  const classes = [
    'corner-filigree',
    position !== 'tl' ? `corner-filigree--${position}` : '',
    tone !== 'gold' ? `corner-filigree--${tone}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={classes}
      aria-hidden="true"
    >
      <path
        d="M2 34V10C2 5.6 5.6 2 10 2H34"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.88"
      />
      <path
        d="M6 28V11.5C6 8.46 8.46 6 11.5 6H28"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.48"
      />
      <path
        d="M2 14C6.5 14 14 6.5 14 2"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.58"
      />
      <path d="M9.5 6.5L12 9L9.5 11.5L7 9Z" fill="currentColor" fillOpacity="0.9" />
      <circle cx="32" cy="2" r="1.4" fill="currentColor" fillOpacity="0.75" />
      <circle cx="2" cy="32" r="1.4" fill="currentColor" fillOpacity="0.75" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* PokerChipEmblem — Scalloped Casino Royale Clay Chip Medallion              */
/* -------------------------------------------------------------------------- */

export interface PokerChipEmblemProps {
  size?: number;
  variant?: 'oxblood' | 'charcoal' | 'parchment';
  label?: string;
  sublabel?: string;
  suit?: CardSuit;
  interactive?: boolean;
  className?: string;
}

const CHIP_SPOTS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

export function PokerChipEmblem({
  size = 104,
  variant = 'oxblood',
  label = 'FiSOC',
  sublabel,
  suit = 'spade',
  interactive = false,
  className = '',
}: PokerChipEmblemProps) {
  const uid = useId().replace(/:/g, '');
  const coreGradId = `${uid}-core`;

  const palettes = {
    oxblood: {
      outer: 'var(--color-oxblood-deep)',
      edge: 'var(--color-gold-bright)',
      edgeAlt: 'var(--color-parchment)',
      coreStart: 'var(--color-wine-bright)',
      coreEnd: 'var(--color-oxblood-deep)',
      ink: 'var(--color-gold-bright)',
      subInk: 'var(--color-parchment)',
      ring: 'var(--color-gold)',
    },
    charcoal: {
      outer: 'var(--color-charcoal)',
      edge: 'var(--color-gold)',
      edgeAlt: 'var(--color-wine)',
      coreStart: 'var(--color-charcoal-elevated)',
      coreEnd: 'var(--color-charcoal)',
      ink: 'var(--color-gold-bright)',
      subInk: 'var(--parchment-muted)',
      ring: 'var(--color-gold)',
    },
    parchment: {
      outer: 'var(--color-parchment-deep)',
      edge: 'var(--color-oxblood)',
      edgeAlt: 'var(--color-gold-deep)',
      coreStart: 'var(--color-parchment-light)',
      coreEnd: 'var(--color-parchment-deep)',
      ink: 'var(--color-oxblood)',
      subInk: 'var(--color-wine)',
      ring: 'var(--color-gold-deep)',
    },
  } as const;

  const p = palettes[variant];

  return (
    <span
      className={`poker-chip ${interactive ? 'poker-chip--interactive' : ''} ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="poker-chip__svg" fill="none">
        <defs>
          <radialGradient id={coreGradId} cx="32%" cy="28%" r="76%">
            <stop offset="0%" stopColor={p.coreStart} />
            <stop offset="100%" stopColor={p.coreEnd} />
          </radialGradient>
        </defs>

        {/* Outer clay rim */}
        <circle cx="60" cy="60" r="58" fill={p.outer} stroke={p.ring} strokeWidth="1.2" />

        {/* Alternating scalloped edge stripes */}
        {CHIP_SPOTS.map((angle, index) => (
          <rect
            key={angle}
            x="55.5"
            y="2.6"
            width="9"
            height="13.2"
            rx="1.6"
            fill={index % 2 === 0 ? p.edge : p.edgeAlt}
            opacity={index % 2 === 0 ? 0.95 : 0.72}
            transform={`rotate(${angle} 60 60)`}
          />
        ))}

        {/* Milled inner collar */}
        <circle
          cx="60"
          cy="60"
          r="43"
          fill={`url(#${coreGradId})`}
          stroke={p.ring}
          strokeWidth="1.8"
        />

        {/* Classic dashed inlay track */}
        <circle
          cx="60"
          cy="60"
          r="36.5"
          fill="none"
          stroke={p.ring}
          strokeWidth="1"
          strokeDasharray="3.2 3.8"
          opacity="0.72"
        />

        {/* Solid inner bezel */}
        <circle cx="60" cy="60" r="32" fill="none" stroke={p.ring} strokeWidth="0.7" opacity="0.45" />

        {/* Center suit mark */}
        <svg
          x="52"
          y={sublabel ? '35' : '37'}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          style={{ color: p.ink }}
        >
          <SuitGlyph suit={suit} size={24} />
        </svg>

        {/* Center brand label */}
        <text
          x="60"
          y={sublabel ? '65' : '69'}
          textAnchor="middle"
          className="poker-chip__label"
          fontSize="14.5"
          fill={p.ink}
        >
          {label}
        </text>

        {sublabel && (
          <text
            x="60"
            y="78"
            textAnchor="middle"
            className="poker-chip__sub"
            fontSize="6.4"
            fill={p.subInk}
            opacity="0.88"
          >
            {sublabel}
          </text>
        )}
      </svg>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* VintageDie — Beveled Ivory / Oxblood / Charcoal Die (1–6 Pips)             */
/* -------------------------------------------------------------------------- */

export type DieValue = 1 | 2 | 3 | 4 | 5 | 6;

export interface VintageDieProps {
  value?: DieValue;
  size?: number;
  variant?: 'ivory' | 'oxblood' | 'charcoal';
  rotate?: number;
  interactive?: boolean;
  className?: string;
}

const PIP_COORDS: Record<DieValue, Array<[number, number]>> = {
  1: [[32, 32]],
  2: [
    [19, 19],
    [45, 45],
  ],
  3: [
    [19, 19],
    [32, 32],
    [45, 45],
  ],
  4: [
    [19, 19],
    [45, 19],
    [19, 45],
    [45, 45],
  ],
  5: [
    [19, 19],
    [45, 19],
    [32, 32],
    [19, 45],
    [45, 45],
  ],
  6: [
    [19, 17],
    [45, 17],
    [19, 32],
    [45, 32],
    [19, 47],
    [45, 47],
  ],
};

export function VintageDie({
  value = 5,
  size = 56,
  variant = 'ivory',
  rotate = 12,
  interactive = false,
  className = '',
}: VintageDieProps) {
  const uid = useId().replace(/:/g, '');
  const faceId = `${uid}-face`;

  const palettes = {
    ivory: {
      start: 'var(--color-parchment-light)',
      end: 'var(--color-parchment-deep)',
      border: 'var(--color-gold)',
      bevel: 'rgba(255, 255, 255, 0.55)',
      pip: 'var(--color-oxblood)',
      pipAccent: 'var(--color-wine)',
    },
    oxblood: {
      start: 'var(--color-wine-bright)',
      end: 'var(--color-oxblood-deep)',
      border: 'var(--color-gold-bright)',
      bevel: 'rgba(223, 196, 143, 0.25)',
      pip: 'var(--color-gold-bright)',
      pipAccent: 'var(--color-parchment)',
    },
    charcoal: {
      start: 'var(--color-charcoal-elevated)',
      end: 'var(--color-charcoal)',
      border: 'var(--color-gold)',
      bevel: 'rgba(223, 196, 143, 0.18)',
      pip: 'var(--color-gold-bright)',
      pipAccent: 'var(--color-gold)',
    },
  } as const;

  const p = palettes[variant];
  const pips = PIP_COORDS[value];
  const style: CSSProperties = {
    width: size,
    height: size,
    '--die-rotate': `${rotate}deg`,
  } as CSSProperties;

  return (
    <span
      className={`vintage-die ${interactive ? 'vintage-die--interactive' : ''} ${className}`}
      style={style}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="vintage-die__svg" fill="none">
        <defs>
          <linearGradient id={faceId} x1="10%" y1="8%" x2="90%" y2="92%">
            <stop offset="0%" stopColor={p.start} />
            <stop offset="100%" stopColor={p.end} />
          </linearGradient>
        </defs>

        <rect
          x="2.5"
          y="2.5"
          width="59"
          height="59"
          rx="11.5"
          fill={`url(#${faceId})`}
          stroke={p.border}
          strokeWidth="1.6"
        />
        <rect
          x="6.5"
          y="6.5"
          width="51"
          height="51"
          rx="8"
          fill="none"
          stroke={p.bevel}
          strokeWidth="1"
        />

        {pips.map(([cx, cy], idx) => (
          <g key={`${cx}-${cy}`}>
            <circle
              cx={cx}
              cy={cy}
              r="4.8"
              fill={idx === Math.floor(pips.length / 2) && value % 2 === 1 ? p.pipAccent : p.pip}
            />
            <circle cx={cx - 1.2} cy={cy - 1.2} r="1.2" fill="rgba(255,255,255,0.28)" />
          </g>
        ))}
      </svg>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* GuillocheRing — Concentric Banknote / Security-Seal Rosette                */
/* -------------------------------------------------------------------------- */

export interface GuillocheRingProps {
  size?: number;
  tone?: 'gold' | 'oxblood' | 'wine';
  className?: string;
}

const ROSETTE_ANGLES = [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165];

export function GuillocheRing({
  size = 240,
  tone = 'gold',
  className = '',
}: GuillocheRingProps) {
  const classes = [
    'guilloche-ring',
    tone !== 'gold' ? `guilloche-ring--${tone}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      className={classes}
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="114" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
      <circle
        cx="120"
        cy="120"
        r="108"
        stroke="currentColor"
        strokeOpacity="0.34"
        strokeWidth="0.75"
        strokeDasharray="2 4"
      />
      <g stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.18">
        {ROSETTE_ANGLES.map((angle) => (
          <ellipse
            key={angle}
            cx="120"
            cy="120"
            rx="98"
            ry="38"
            transform={`rotate(${angle} 120 120)`}
          />
        ))}
      </g>
      <circle cx="120" cy="120" r="64" stroke="currentColor" strokeOpacity="0.26" strokeWidth="0.9" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* LedgerDivider — Double-Ruled Ornamental Divider With Center Suit           */
/* -------------------------------------------------------------------------- */

export interface LedgerDividerProps {
  suit?: CardSuit;
  tone?: 'gold' | 'oxblood' | 'wine';
  compact?: boolean;
  className?: string;
}

export function LedgerDivider({
  suit = 'diamond',
  tone = 'gold',
  compact = false,
  className = '',
}: LedgerDividerProps) {
  const classes = [
    'ledger-divider',
    compact ? 'ledger-divider--compact' : '',
    tone !== 'gold' ? `ledger-divider--${tone}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} aria-hidden="true">
      <span className="ledger-divider__line" />
      <span className="ledger-divider__center">
        <span className="ledger-divider__pip" />
        <SuitGlyph suit={suit} size={compact ? 11 : 13} />
        <span className="ledger-divider__pip" />
      </span>
      <span className="ledger-divider__line ledger-divider__line--end" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* EngravedEventArt — Bespoke Vintage Engraved SVG Plates for the 6 Motifs    */
/* -------------------------------------------------------------------------- */

export interface EngravedEventArtProps {
  motif: EventMotif;
  suit: CardSuit;
  rank?: string;
  className?: string;
}

const MOTIF_DEFAULT_RANKS: Record<EventMotif, string> = {
  trading: 'A',
  strategy: 'K',
  auction: 'Q',
  policy: 'J',
  quiz: '10',
  poker: 'A',
};

const MOTIF_SUBTITLES: Record<EventMotif, string> = {
  trading: 'Market Floor Plate',
  strategy: 'Strategy Deck Plate',
  auction: 'Grand Purse Plate',
  policy: 'Reserve Seal Plate',
  quiz: 'Ledger Trivia Plate',
  poker: 'Probability Plate',
};

/**
 * Upgraded engraved editorial SVG plates matching the Casino Royale / Vintage Ledger aesthetic.
 * Standalone replacement candidate for SuitGlyph's EventArtwork once M1/M3/M4 approve integration.
 */
export function EngravedEventArt({
  motif,
  suit,
  rank,
  className = '',
}: EngravedEventArtProps) {
  const uid = useId().replace(/:/g, '');
  const bgGradId = `${uid}-bg`;
  const spotGradId = `${uid}-spot`;
  const hatchId = `${uid}-hatch`;
  const goldGradId = `${uid}-gold`;

  const displayRank = rank ?? MOTIF_DEFAULT_RANKS[motif];

  return (
    <svg
      viewBox="0 0 360 202"
      fill="none"
      className={`engraved-art ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={bgGradId} cx="50%" cy="38%" r="72%">
          <stop offset="0%" stopColor="var(--color-wine)" stopOpacity="0.62" />
          <stop offset="56%" stopColor="var(--color-oxblood)" stopOpacity="0.92" />
          <stop offset="100%" stopColor="var(--color-charcoal)" stopOpacity="1" />
        </radialGradient>

        <radialGradient id={spotGradId} cx="50%" cy="46%" r="44%">
          <stop offset="0%" stopColor="var(--color-gold-bright)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--color-gold-bright)" />
          <stop offset="55%" stopColor="var(--color-gold)" />
          <stop offset="100%" stopColor="var(--color-gold-deep)" />
        </linearGradient>

        <pattern
          id={hatchId}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="8"
            stroke="var(--color-gold)"
            strokeOpacity="0.065"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      {/* Plate canvas & engraved hatching */}
      <rect width="360" height="202" fill={`url(#${bgGradId})`} />
      <rect width="360" height="202" fill={`url(#${hatchId})`} />
      <rect width="360" height="202" fill={`url(#${spotGradId})`} />

      {/* Ledger coordinate grid */}
      <g stroke="var(--color-gold)" strokeOpacity="0.09" strokeWidth="0.75">
        <line x1="28" y1="50" x2="332" y2="50" />
        <line x1="28" y1="101" x2="332" y2="101" />
        <line x1="28" y1="152" x2="332" y2="152" />
        <line x1="90" y1="22" x2="90" y2="180" />
        <line x1="180" y1="22" x2="180" y2="180" />
        <line x1="270" y1="22" x2="270" y2="180" />
      </g>

      {/* Double-ruled banknote plate border */}
      <rect
        x="10"
        y="10"
        width="340"
        height="182"
        rx="4"
        stroke="var(--color-gold)"
        strokeOpacity="0.34"
        strokeWidth="1"
      />
      <rect
        x="15"
        y="15"
        width="330"
        height="172"
        rx="2"
        stroke="var(--color-gold-bright)"
        strokeOpacity="0.18"
        strokeWidth="0.75"
        strokeDasharray="2 3"
      />

      {/* Corner registration notches */}
      <g stroke="var(--color-gold-bright)" strokeOpacity="0.58" strokeWidth="1.2">
        <path d="M10 26 V10 H26" />
        <path d="M350 26 V10 H334" />
        <path d="M10 176 V192 H26" />
        <path d="M350 176 V192 H334" />
      </g>

      {/* Top-right & bottom-left real vector suit stamps */}
      <g transform="translate(324, 21)" style={{ color: 'var(--color-gold-bright)' }} opacity="0.62">
        <svg width="13" height="13" viewBox="0 0 24 24">
          <SuitGlyph suit={suit} size={24} />
        </svg>
      </g>
      <g transform="translate(23, 168)" style={{ color: 'var(--color-gold)' }} opacity="0.45">
        <svg width="12" height="12" viewBox="0 0 24 24">
          <SuitGlyph suit={suit} size={24} />
        </svg>
      </g>

      {/* Top-left subtle rank index */}
      <text
        x="24"
        y="31"
        className="engraved-art__index"
        fontSize="10"
        fill="var(--color-gold-bright)"
        opacity="0.55"
      >
        {displayRank}
      </text>

      {/* ---------------- Motif-specific engraved artwork ---------------- */}

      {motif === 'trading' && (
        <g>
          {/* Baseline & price-axis ticks */}
          <line
            x1="44"
            y1="158"
            x2="316"
            y2="158"
            stroke="var(--color-gold)"
            strokeOpacity="0.42"
            strokeWidth="1"
          />
          <g stroke="var(--color-gold)" strokeOpacity="0.28" strokeWidth="0.9">
            {[64, 96, 128].map((y) => (
              <line key={y} x1="44" y1={y} x2="52" y2={y} />
            ))}
          </g>

          {/* Subtle volume bars */}
          {[68, 92, 116, 140, 164, 188, 212, 236, 260, 284].map((x, idx) => {
            const heights = [14, 22, 12, 28, 18, 24, 30, 16, 34, 26];
            const h = heights[idx];
            return (
              <rect
                key={x}
                x={x - 4}
                y={158 - h}
                width="8"
                height={h}
                fill="var(--color-gold)"
                fillOpacity={idx % 3 === 0 ? 0.16 : 0.08}
              />
            );
          })}

          {/* Area fill under trendline */}
          <path
            d="M54 138 L94 120 L134 128 L176 88 L216 98 L260 56 L306 46 L306 158 L54 158 Z"
            fill="var(--color-gold)"
            fillOpacity="0.1"
          />

          {/* Trendline */}
          <path
            d="M54 138 L94 120 L134 128 L176 88 L216 98 L260 56 L306 46"
            stroke={`url(#${goldGradId})`}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Engraved candlesticks */}
          {[
            { x: 76, t: 100, b: 142, y: 112, h: 18, bull: true },
            { x: 118, t: 104, b: 148, y: 114, h: 20, bull: false },
            { x: 160, t: 66, b: 118, y: 78, h: 24, bull: true },
            { x: 202, t: 72, b: 120, y: 84, h: 20, bull: false },
            { x: 244, t: 44, b: 96, y: 54, h: 26, bull: true },
            { x: 286, t: 36, b: 78, y: 46, h: 20, bull: true },
          ].map((c) => (
            <g key={c.x}>
              <line
                x1={c.x}
                y1={c.t}
                x2={c.x}
                y2={c.b}
                stroke="var(--color-gold-bright)"
                strokeOpacity="0.72"
                strokeWidth="1.2"
              />
              <rect
                x={c.x - 6}
                y={c.y}
                width="12"
                height={c.h}
                rx="1.5"
                fill={c.bull ? `url(#${goldGradId})` : 'var(--color-wine)'}
                stroke="var(--color-gold-bright)"
                strokeOpacity="0.75"
                strokeWidth="0.95"
              />
            </g>
          ))}

          {/* Apex diamond beacon */}
          <path d="M306 39 L313 46 L306 53 L299 46 Z" fill="var(--color-gold-bright)" />
          <circle cx="306" cy="46" r="10" stroke="var(--color-gold)" strokeOpacity="0.35" strokeWidth="1" />
        </g>
      )}

      {motif === 'strategy' && (
        <g>
          {/* Guilloche arc behind cards */}
          <circle
            cx="180"
            cy="101"
            r="64"
            stroke="var(--color-gold)"
            strokeOpacity="0.22"
            strokeDasharray="3 5"
          />

          {/* Left fanned card */}
          <g transform="rotate(-18 148 106)">
            <rect
              x="104"
              y="40"
              width="82"
              height="118"
              rx="7"
              fill="var(--color-charcoal-soft)"
              stroke="var(--color-gold)"
              strokeWidth="1.3"
            />
            <rect
              x="111"
              y="47"
              width="68"
              height="104"
              rx="4"
              stroke="var(--color-gold)"
              strokeOpacity="0.38"
              strokeDasharray="3 3"
            />
          </g>

          {/* Center deep oxblood card */}
          <g transform="rotate(-2 180 100)">
            <rect
              x="138"
              y="34"
              width="84"
              height="122"
              rx="7"
              fill="var(--color-oxblood-deep)"
              stroke={`url(#${goldGradId})`}
              strokeWidth="1.5"
            />
            <rect
              x="145"
              y="41"
              width="70"
              height="108"
              rx="4"
              stroke="var(--color-gold-bright)"
              strokeOpacity="0.4"
            />
            <path
              d="M180 62 L202 95 L180 128 L158 95 Z"
              fill="var(--color-gold)"
              fillOpacity="0.14"
              stroke="var(--color-gold-bright)"
              strokeWidth="1.2"
            />
          </g>

          {/* Right parchment front card */}
          <g transform="rotate(14 212 104)">
            <rect
              x="170"
              y="38"
              width="82"
              height="118"
              rx="7"
              fill="var(--color-oxblood)"
              stroke="var(--color-gold-bright)"
              strokeWidth="1.6"
            />
            <rect
              x="177"
              y="45"
              width="68"
              height="104"
              rx="4"
              stroke="var(--color-gold-bright)"
              strokeOpacity="0.46"
            />
            {/* Compass rose diamond */}
            <path
              d="M211 66 L220 90 L244 97 L220 104 L211 128 L202 104 L178 97 L202 90 Z"
              fill={`url(#${goldGradId})`}
              stroke="var(--color-parchment)"
              strokeWidth="0.6"
            />
            <circle cx="211" cy="97" r="4.5" fill="var(--color-oxblood-deep)" />
          </g>
        </g>
      )}

      {motif === 'auction' && (
        <g>
          {/* Ascending dotted bid trajectory */}
          <path
            d="M46 146 C98 136, 134 90, 186 76 C228 65, 268 46, 306 38"
            stroke="var(--color-gold-bright)"
            strokeOpacity="0.72"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <path d="M306 32 L312 38 L306 44 L300 38 Z" fill="var(--color-gold-bright)" />

          {/* Stacked beveled casino chips */}
          {[
            { x: 112, y: 132, label: 'I' },
            { x: 180, y: 114, label: 'II' },
            { x: 248, y: 94, label: 'III' },
          ].map((stack, sIdx) => (
            <g key={stack.label} transform={`translate(${stack.x}, ${stack.y})`}>
              {Array.from({ length: sIdx + 2 }).map((_, layer) => {
                const offsetY = layer * -7;
                const isTop = layer === sIdx + 1;
                return (
                  <g key={layer} transform={`translate(0, ${offsetY})`}>
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="31"
                      ry="12.5"
                      fill={isTop ? 'var(--color-wine)' : 'var(--color-oxblood-deep)'}
                      stroke={isTop ? 'var(--color-gold-bright)' : 'var(--color-gold)'}
                      strokeWidth={isTop ? '1.5' : '1.1'}
                    />
                    {isTop && (
                      <>
                        <ellipse
                          cx="0"
                          cy="0"
                          rx="22"
                          ry="8.6"
                          stroke="var(--color-parchment)"
                          strokeOpacity="0.58"
                          strokeDasharray="4 4"
                        />
                        <text
                          x="0"
                          y="3.2"
                          textAnchor="middle"
                          className="engraved-art__index"
                          fontSize="9.5"
                          fill="var(--color-parchment)"
                        >
                          {stack.label}
                        </text>
                      </>
                    )}
                  </g>
                );
              })}
            </g>
          ))}

          {/* Vintage auction gavel silhouette (lower left accent) */}
          <g transform="translate(68, 74) rotate(-32)" opacity="0.86">
            <rect
              x="-14"
              y="-6"
              width="28"
              height="12"
              rx="2.5"
              fill={`url(#${goldGradId})`}
              stroke="var(--color-oxblood-deep)"
              strokeWidth="0.9"
            />
            <rect
              x="-2.5"
              y="6"
              width="5"
              height="30"
              rx="1.5"
              fill="var(--color-gold)"
            />
          </g>
        </g>
      )}

      {motif === 'policy' && (
        <g>
          {/* Neoclassical seal outer rings */}
          <circle
            cx="180"
            cy="98"
            r="64"
            fill="var(--color-oxblood-deep)"
            fillOpacity="0.62"
            stroke={`url(#${goldGradId})`}
            strokeWidth="1.5"
          />
          <circle
            cx="180"
            cy="98"
            r="56"
            stroke="var(--color-gold-bright)"
            strokeOpacity="0.38"
            strokeDasharray="2.5 3.5"
          />

          {/* Subtle sunburst rays inside seal */}
          <g stroke="var(--color-gold)" strokeOpacity="0.14" strokeWidth="0.8">
            {[0, 30, 60, 90, 120, 150].map((deg) => (
              <line
                key={deg}
                x1="180"
                y1="44"
                x2="180"
                y2="152"
                transform={`rotate(${deg} 180 98)`}
              />
            ))}
          </g>

          {/* Equilibrium scale pillar & base */}
          <line
            x1="180"
            y1="52"
            x2="180"
            y2="136"
            stroke="var(--color-gold-bright)"
            strokeWidth="2.1"
          />
          <path
            d="M150 138 H210 L204 132 H156 Z"
            fill={`url(#${goldGradId})`}
          />

          {/* Tilted balance beam */}
          <line
            x1="128"
            y1="76"
            x2="232"
            y2="68"
            stroke={`url(#${goldGradId})`}
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Left chain & pan */}
          <path
            d="M128 76 L112 108 H144 Z"
            fill="var(--color-gold)"
            fillOpacity="0.16"
            stroke="var(--color-gold-bright)"
            strokeWidth="1.15"
          />
          <path
            d="M110 108 Q128 118 146 108"
            fill="var(--color-gold)"
            fillOpacity="0.45"
            stroke="var(--color-gold-bright)"
            strokeWidth="1.1"
          />

          {/* Right chain & pan */}
          <path
            d="M232 68 L216 100 H248 Z"
            fill="var(--color-gold)"
            fillOpacity="0.16"
            stroke="var(--color-gold-bright)"
            strokeWidth="1.15"
          />
          <path
            d="M214 100 Q232 110 250 100"
            fill="var(--color-gold)"
            fillOpacity="0.45"
            stroke="var(--color-gold-bright)"
            strokeWidth="1.1"
          />

          {/* Fulcrum medallion */}
          <circle
            cx="180"
            cy="72"
            r="6"
            fill="var(--color-gold-bright)"
            stroke="var(--color-oxblood-deep)"
            strokeWidth="1.4"
          />
          <circle cx="180" cy="52" r="3" fill="var(--color-gold)" />
        </g>
      )}

      {motif === 'quiz' && (
        <g>
          {/* Flanking diamond brackets */}
          <path
            d="M84 68 L108 100 L84 132"
            stroke="var(--color-gold)"
            strokeOpacity="0.52"
            strokeWidth="1.3"
          />
          <path
            d="M276 68 L252 100 L276 132"
            stroke="var(--color-gold)"
            strokeOpacity="0.52"
            strokeWidth="1.3"
          />
          <path d="M68 100 L75 94 L82 100 L75 106 Z" fill="var(--color-gold)" fillOpacity="0.45" />
          <path d="M278 100 L285 94 L292 100 L285 106 Z" fill="var(--color-gold)" fillOpacity="0.45" />

          {/* Central tarot-style card */}
          <rect
            x="122"
            y="26"
            width="116"
            height="146"
            rx="8"
            fill="var(--color-oxblood-deep)"
            stroke={`url(#${goldGradId})`}
            strokeWidth="1.7"
          />
          <rect
            x="130"
            y="34"
            width="100"
            height="130"
            rx="5"
            stroke="var(--color-gold-bright)"
            strokeOpacity="0.42"
            strokeWidth="0.95"
          />

          {/* Concentric medallion */}
          <circle
            cx="180"
            cy="99"
            r="36"
            fill="var(--color-charcoal-soft)"
            stroke="var(--color-gold-bright)"
            strokeWidth="1.4"
          />
          <circle
            cx="180"
            cy="99"
            r="30"
            stroke="var(--color-gold)"
            strokeOpacity="0.45"
            strokeDasharray="2.5 3.5"
          />

          {/* Engraved question glyph */}
          <text
            x="180"
            y="102"
            textAnchor="middle"
            dominantBaseline="central"
            className="engraved-art__index"
            fontSize="44"
            fill={`url(#${goldGradId})`}
          >
            ?
          </text>

          {/* Crown pips */}
          <path d="M180 42 L185 48 L180 54 L175 48 Z" fill="var(--color-gold-bright)" />
          <path d="M180 144 L185 150 L180 156 L175 150 Z" fill="var(--color-gold-bright)" />
        </g>
      )}

      {motif === 'poker' && (
        <g>
          {/* Scalloped felt rosette */}
          <circle
            cx="180"
            cy="99"
            r="64"
            fill="var(--color-oxblood-deep)"
            fillOpacity="0.55"
            stroke="var(--color-gold)"
            strokeWidth="1.4"
            strokeDasharray="7 5"
          />
          <circle
            cx="180"
            cy="99"
            r="54"
            stroke="var(--color-gold-bright)"
            strokeOpacity="0.28"
            strokeWidth="0.9"
          />

          {/* Subtle backing card silhouette */}
          <g transform="rotate(-24 148 98)">
            <rect
              x="104"
              y="52"
              width="58"
              height="84"
              rx="6"
              fill="var(--color-charcoal-soft)"
              stroke="var(--color-gold)"
              strokeOpacity="0.46"
              strokeWidth="1.1"
            />
          </g>

          {/* Ivory die (5) */}
          <g transform="rotate(-11 148 106)">
            <rect
              x="116"
              y="74"
              width="64"
              height="64"
              rx="11"
              fill="var(--color-parchment)"
              stroke={`url(#${goldGradId})`}
              strokeWidth="2"
            />
            <rect
              x="121"
              y="79"
              width="54"
              height="54"
              rx="7.5"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="0.9"
            />
            {[
              [133, 91],
              [163, 91],
              [148, 106],
              [133, 121],
              [163, 121],
            ].map(([cx, cy], idx) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="4.6"
                fill={idx === 2 ? 'var(--color-wine)' : 'var(--color-oxblood)'}
              />
            ))}
          </g>

          {/* Obsidian die (3) */}
          <g transform="rotate(13 214 90)">
            <rect
              x="182"
              y="58"
              width="64"
              height="64"
              rx="11"
              fill="var(--color-charcoal)"
              stroke="var(--color-gold-bright)"
              strokeWidth="2"
            />
            <rect
              x="187"
              y="63"
              width="54"
              height="54"
              rx="7.5"
              stroke="rgba(223,196,143,0.22)"
              strokeWidth="0.9"
            />
            {[
              [199, 75],
              [214, 90],
              [229, 105],
            ].map(([cx, cy], idx) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="4.6"
                fill={idx === 1 ? 'var(--color-gold)' : 'var(--color-gold-bright)'}
              />
            ))}
          </g>
        </g>
      )}

      {/* Subtle bottom plate caption */}
      <text
        x="180"
        y="180"
        textAnchor="middle"
        className="engraved-art__mono"
        fontSize="7.4"
        fill="var(--color-gold-bright)"
        opacity="0.54"
      >
        {MOTIF_SUBTITLES[motif]}
      </text>
    </svg>
  );
}

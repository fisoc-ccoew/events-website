import { useId } from 'react';
import type { CSSProperties } from 'react';
import type { CardSuit } from '../../types/event';
import { SuitGlyph } from './SuitGlyph';
import './WaxSeal.css';

export type WaxSealVariant = 'oxblood' | 'wine' | 'gold';
export type WaxSealSize = 'sm' | 'md' | 'lg';

export interface WaxSealProps {
  /** Visual wax colour finish. */
  variant?: WaxSealVariant;
  /** Preset seal diameter. Overridden if `sizePx` is provided. */
  size?: WaxSealSize;
  /** Optional explicit diameter in pixels. */
  sizePx?: number;
  /** Optional playing-card suit stamped into the seal core. */
  suit?: CardSuit;
  /** Optional short monogram (1–3 characters) stamped instead of a suit. */
  monogram?: string;
  /** Optional subtle circular stamp text along the recessed ring. */
  ringText?: string;
  /** Static tilt in degrees for an authentic hand-stamped feel. */
  tilt?: number;
  /** Enable subtle lift & specular hover response. */
  interactive?: boolean;
  /** Accessible label. When omitted, the seal is treated as decorative. */
  label?: string;
  className?: string;
}

const SEAL_PALETTES: Record<
  WaxSealVariant,
  {
    outerLight: string;
    outerMid: string;
    outerDark: string;
    innerLight: string;
    innerDark: string;
    ink: string;
    inkShadow: string;
    ring: string;
  }
> = {
  oxblood: {
    outerLight: 'var(--color-wine)',
    outerMid: 'var(--color-oxblood)',
    outerDark: 'var(--color-oxblood-deep)',
    innerLight: 'var(--color-wine-bright)',
    innerDark: 'var(--color-oxblood-deep)',
    ink: 'var(--color-gold-bright)',
    inkShadow: 'rgba(23, 19, 19, 0.72)',
    ring: 'rgba(223, 196, 143, 0.56)',
  },
  wine: {
    outerLight: 'var(--color-wine-bright)',
    outerMid: 'var(--color-wine)',
    outerDark: 'var(--color-oxblood)',
    innerLight: 'var(--color-wine)',
    innerDark: 'var(--color-oxblood-deep)',
    ink: 'var(--color-parchment)',
    inkShadow: 'rgba(43, 4, 6, 0.75)',
    ring: 'rgba(241, 229, 208, 0.52)',
  },
  gold: {
    outerLight: 'var(--color-gold-bright)',
    outerMid: 'var(--color-gold)',
    outerDark: 'var(--color-gold-deep)',
    innerLight: 'var(--color-gold)',
    innerDark: '#7a5d2e',
    ink: 'var(--color-oxblood-deep)',
    inkShadow: 'rgba(248, 241, 228, 0.4)',
    ring: 'rgba(69, 6, 9, 0.55)',
  },
};

/**
 * Hand-crafted organic melted-wax silhouette (100x100 viewBox).
 * Subtle irregular lobes mimic authentic poured sealing wax without looking cartoonish.
 */
const WAX_OUTLINE_PATH =
  'M50 3.2C56.8 2.8 63.1 6.4 69.2 7.8C75.5 9.2 82.8 9.9 86.8 14.8C91.1 20.1 91.2 27.6 93.4 33.8C95.6 40.1 98.4 46.2 97.1 52.8C95.8 59.3 91.4 64.9 89.2 71.1C86.9 77.6 85.4 85.4 79.8 89.1C74.2 92.8 66.8 91.2 60.4 93.6C53.9 96 47.4 98.8 40.8 96.8C34.2 94.8 29.1 89.6 22.8 86.8C16.2 83.9 9.1 81.4 6.6 74.8C4.2 68.4 7.6 61.1 5.8 54.4C4.1 48.1 1.6 41.6 3.9 35.1C6.2 28.5 11.8 23.7 15.1 17.6C18.5 11.3 21.8 5.9 28.8 4.4C35.8 2.9 43.1 3.6 50 3.2Z';

/**
 * Embossed inline SVG wax seal inspired by vintage financial ledgers and royal correspondence.
 */
export function WaxSeal({
  variant = 'oxblood',
  size = 'md',
  sizePx,
  suit = 'spade',
  monogram,
  ringText,
  tilt = -6,
  interactive = false,
  label,
  className = '',
}: WaxSealProps) {
  const uid = useId().replace(/:/g, '');
  const palette = SEAL_PALETTES[variant];

  const outerGradId = `${uid}-outer`;
  const innerGradId = `${uid}-inner`;
  const rimGradId = `${uid}-rim`;
  const textArcId = `${uid}-arc`;

  const classes = [
    'wax-seal',
    `wax-seal--${size}`,
    interactive ? 'wax-seal--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const style: CSSProperties = {
    '--seal-tilt': `${tilt}deg`,
    ...(sizePx ? { '--seal-size': `${sizePx}px` } : {}),
  } as CSSProperties;

  const trimmedMonogram = monogram?.trim().slice(0, 3);
  const monogramFontSize =
    trimmedMonogram && trimmedMonogram.length >= 3
      ? 18
      : trimmedMonogram && trimmedMonogram.length === 2
        ? 22
        : 28;

  return (
    <span
      className={classes}
      style={style}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <svg
        viewBox="0 0 100 100"
        className="wax-seal__svg"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={outerGradId} cx="32%" cy="26%" r="78%">
            <stop offset="0%" stopColor={palette.outerLight} />
            <stop offset="52%" stopColor={palette.outerMid} />
            <stop offset="100%" stopColor={palette.outerDark} />
          </radialGradient>

          <radialGradient id={innerGradId} cx="68%" cy="72%" r="76%">
            <stop offset="0%" stopColor={palette.innerLight} />
            <stop offset="100%" stopColor={palette.innerDark} />
          </radialGradient>

          <linearGradient id={rimGradId} x1="16%" y1="12%" x2="84%" y2="88%">
            <stop offset="0%" stopColor="rgba(255, 248, 232, 0.34)" />
            <stop offset="48%" stopColor="rgba(255, 248, 232, 0.04)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0.42)" />
          </linearGradient>

          {ringText && (
            <path
              id={textArcId}
              d="M 50,50 m -31,0 a 31,31 0 1,1 62,0 a 31,31 0 1,1 -62,0"
            />
          )}
        </defs>

        {/* Poured irregular wax base */}
        <path
          d={WAX_OUTLINE_PATH}
          fill={`url(#${outerGradId})`}
          stroke={`url(#${rimGradId})`}
          strokeWidth="1.2"
        />

        {/* Subtle raised collar lip */}
        <circle
          cx="50"
          cy="50"
          r="38.5"
          fill="none"
          stroke={`url(#${rimGradId})`}
          strokeWidth="3.2"
          opacity="0.7"
        />

        {/* Recessed signet well */}
        <circle
          cx="50"
          cy="50"
          r="35.5"
          fill={`url(#${innerGradId})`}
          stroke={palette.ring}
          strokeWidth="0.9"
        />

        {/* Milled dashed inner impression ring */}
        <circle
          cx="50"
          cy="50"
          r={ringText ? '25.5' : '30.5'}
          fill="none"
          stroke={palette.ring}
          strokeWidth="0.85"
          strokeDasharray="1.8 2.6"
        />

        {/* Subtle solid hairline border */}
        <circle
          cx="50"
          cy="50"
          r={ringText ? '23.2' : '28'}
          fill="none"
          stroke={palette.ring}
          strokeWidth="0.6"
          opacity="0.75"
        />

        {/* Optional circular inscription */}
        {ringText && (
          <text
            className="wax-seal__ring-text"
            fill={palette.ink}
            opacity="0.88"
          >
            <textPath href={`#${textArcId}`} startOffset="50%" textAnchor="middle">
              {ringText}
            </textPath>
          </text>
        )}

        {/* Debossed center emblem (monogram or suit glyph) */}
        {trimmedMonogram ? (
          <g>
            <text
              x="50"
              y="51.2"
              textAnchor="middle"
              dominantBaseline="central"
              className="wax-seal__text"
              fontSize={monogramFontSize}
              fill={palette.inkShadow}
            >
              {trimmedMonogram}
            </text>
            <text
              x="50"
              y="50"
              textAnchor="middle"
              dominantBaseline="central"
              className="wax-seal__text"
              fontSize={monogramFontSize}
              fill={palette.ink}
            >
              {trimmedMonogram}
            </text>
          </g>
        ) : (
          <g>
            <svg
              x="34"
              y="35.2"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              style={{ color: palette.inkShadow }}
            >
              <SuitGlyph suit={suit} size={24} />
            </svg>
            <svg
              x="34"
              y="34"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              style={{ color: palette.ink }}
            >
              <SuitGlyph suit={suit} size={24} />
            </svg>
          </g>
        )}
      </svg>

      <span className="wax-seal__sheen" aria-hidden="true" />
    </span>
  );
}

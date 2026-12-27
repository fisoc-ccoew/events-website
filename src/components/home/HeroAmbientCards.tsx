import type { CSSProperties } from 'react';
import type { CardSuit } from '../../types/event';
import { PokerChipEmblem } from '../ui/CasinoMotifs';
import {
  PlayingCardBack,
  PlayingCardFace,
  type PlayingCardRank,
} from './PlayingCardArtwork';
import './HeroAmbientCards.css';

type DepthLayer = 'far' | 'mid' | 'near';
type FallTrajectory = 'se' | 'sw' | 'glide-r' | 'glide-l' | 'drift-s' | 'sweep-r';
type TumbleProfile = 'a' | 'b' | 'c' | 'd' | 'e' | 'f';
type BackTone = 'oxblood' | 'wine' | 'charcoal';

interface FallingCardSpec {
  id: number;
  rank: PlayingCardRank;
  suit: CardSuit;
  backTone: BackTone;
  gilded?: boolean;
  depth: DepthLayer;
  /** Starting horizontal position along top of viewport (percentage). */
  left: string;
  /** Static scatter top offset used only when prefers-reduced-motion is active. */
  reducedTop: string;
  reducedRot: string;
  width: number;
  opacity: number;
  blur: number;
  perspective: number;
  trajectory: FallTrajectory;
  tumble: TumbleProfile;
  fallDuration: string;
  fallDelay: string;
  tumbleDuration: string;
  tumbleDelay: string;
  hideClass?: string;
}

interface FallingChipSpec {
  id: number;
  variant: 'oxblood' | 'charcoal' | 'parchment';
  label: string;
  suit: CardSuit;
  size: number;
  left: string;
  reducedTop: string;
  opacity: number;
  blur: number;
  trajectory: FallTrajectory;
  fallDuration: string;
  fallDelay: string;
  tumbleDuration: string;
  tumbleDelay: string;
  hideClass?: string;
}

/**
 * Curated deck entering at staggered horizontal positions across the top of the
 * hero viewport. Negative delays ensure cards are already scattered mid-fall
 * and mid-tumble (some showing faces, others showing backs) from frame 0.
 */
const FALLING_CARDS: FallingCardSpec[] = [
  {
    id: 1,
    rank: 'A',
    suit: 'spade',
    backTone: 'oxblood',
    gilded: true,
    depth: 'near',
    left: '74%',
    reducedTop: '14%',
    reducedRot: '16deg',
    width: 118,
    opacity: 0.72,
    blur: 0,
    perspective: 760,
    trajectory: 'sw',
    tumble: 'a',
    fallDuration: '14.8s',
    fallDelay: '-3.2s',
    tumbleDuration: '7.4s',
    tumbleDelay: '-1.1s',
  },
  {
    id: 2,
    rank: 'K',
    suit: 'spade',
    backTone: 'charcoal',
    gilded: true,
    depth: 'mid',
    left: '51%',
    reducedTop: '58%',
    reducedRot: '-12deg',
    width: 94,
    opacity: 0.56,
    blur: 0,
    perspective: 840,
    trajectory: 'glide-r',
    tumble: 'b',
    fallDuration: '17.6s',
    fallDelay: '-11.4s',
    tumbleDuration: '8.9s',
    tumbleDelay: '-4.2s',
  },
  {
    id: 3,
    rank: 'Q',
    suit: 'heart',
    backTone: 'wine',
    gilded: true,
    depth: 'near',
    left: '89%',
    reducedTop: '56%',
    reducedRot: '-18deg',
    width: 110,
    opacity: 0.68,
    blur: 0,
    perspective: 780,
    trajectory: 'glide-l',
    tumble: 'c',
    fallDuration: '15.9s',
    fallDelay: '-9.6s',
    tumbleDuration: '6.8s',
    tumbleDelay: '-2.6s',
  },
  {
    id: 4,
    rank: 'J',
    suit: 'diamond',
    backTone: 'oxblood',
    depth: 'mid',
    left: '34%',
    reducedTop: '18%',
    reducedRot: '22deg',
    width: 84,
    opacity: 0.44,
    blur: 0.35,
    perspective: 860,
    trajectory: 'se',
    tumble: 'd',
    fallDuration: '19.4s',
    fallDelay: '-6.8s',
    tumbleDuration: '9.6s',
    tumbleDelay: '-5.8s',
    hideClass: 'ambient--tablet-hide',
  },
  {
    id: 5,
    rank: '10',
    suit: 'club',
    backTone: 'charcoal',
    depth: 'mid',
    left: '63%',
    reducedTop: '28%',
    reducedRot: '-9deg',
    width: 88,
    opacity: 0.52,
    blur: 0.25,
    perspective: 840,
    trajectory: 'drift-s',
    tumble: 'e',
    fallDuration: '18.2s',
    fallDelay: '-14.1s',
    tumbleDuration: '8.1s',
    tumbleDelay: '-3.4s',
    hideClass: 'ambient--mobile-hide',
  },
  {
    id: 6,
    rank: 'A',
    suit: 'heart',
    backTone: 'oxblood',
    depth: 'far',
    left: '17%',
    reducedTop: '24%',
    reducedRot: '-21deg',
    width: 68,
    opacity: 0.3,
    blur: 0.9,
    perspective: 960,
    trajectory: 'sweep-r',
    tumble: 'f',
    fallDuration: '23.5s',
    fallDelay: '-16.3s',
    tumbleDuration: '11.2s',
    tumbleDelay: '-7.1s',
    hideClass: 'ambient--mobile-hide',
  },
  {
    id: 7,
    rank: 'K',
    suit: 'diamond',
    backTone: 'wine',
    depth: 'near',
    left: '3%',
    reducedTop: '64%',
    reducedRot: '14deg',
    width: 102,
    opacity: 0.54,
    blur: 0,
    perspective: 790,
    trajectory: 'glide-r',
    tumble: 'b',
    fallDuration: '16.5s',
    fallDelay: '-4.9s',
    tumbleDuration: '7.9s',
    tumbleDelay: '-0.9s',
  },
  {
    id: 8,
    rank: 'Q',
    suit: 'club',
    backTone: 'oxblood',
    depth: 'far',
    left: '82%',
    reducedTop: '72%',
    reducedRot: '11deg',
    width: 64,
    opacity: 0.28,
    blur: 1.0,
    perspective: 980,
    trajectory: 'sw',
    tumble: 'd',
    fallDuration: '24.8s',
    fallDelay: '-1.5s',
    tumbleDuration: '10.6s',
    tumbleDelay: '-6.4s',
    hideClass: 'ambient--tablet-hide',
  },
  {
    id: 9,
    rank: 'J',
    suit: 'spade',
    backTone: 'charcoal',
    depth: 'mid',
    left: '44%',
    reducedTop: '70%',
    reducedRot: '19deg',
    width: 80,
    opacity: 0.42,
    blur: 0.4,
    perspective: 880,
    trajectory: 'glide-l',
    tumble: 'a',
    fallDuration: '20.7s',
    fallDelay: '-13.2s',
    tumbleDuration: '9.1s',
    tumbleDelay: '-2.2s',
    hideClass: 'ambient--mobile-hide',
  },
  {
    id: 10,
    rank: '10',
    suit: 'heart',
    backTone: 'wine',
    depth: 'far',
    left: '58%',
    reducedTop: '10%',
    reducedRot: '-15deg',
    width: 66,
    opacity: 0.3,
    blur: 0.85,
    perspective: 950,
    trajectory: 'se',
    tumble: 'e',
    fallDuration: '22.9s',
    fallDelay: '-8.4s',
    tumbleDuration: '10.4s',
    tumbleDelay: '-4.9s',
    hideClass: 'ambient--tablet-hide',
  },
  {
    id: 11,
    rank: 'A',
    suit: 'diamond',
    backTone: 'oxblood',
    gilded: true,
    depth: 'mid',
    left: '93%',
    reducedTop: '22%',
    reducedRot: '-24deg',
    width: 96,
    opacity: 0.58,
    blur: 0.2,
    perspective: 820,
    trajectory: 'sw',
    tumble: 'f',
    fallDuration: '17.1s',
    fallDelay: '-12.7s',
    tumbleDuration: '7.2s',
    tumbleDelay: '-3.8s',
  },
  {
    id: 12,
    rank: 'K',
    suit: 'club',
    backTone: 'charcoal',
    depth: 'far',
    left: '26%',
    reducedTop: '62%',
    reducedRot: '-8deg',
    width: 62,
    opacity: 0.26,
    blur: 1.1,
    perspective: 980,
    trajectory: 'drift-s',
    tumble: 'c',
    fallDuration: '26.2s',
    fallDelay: '-19.5s',
    tumbleDuration: '11.8s',
    tumbleDelay: '-8.2s',
    hideClass: 'ambient--tablet-hide',
  },
];

const FALLING_CHIPS: FallingChipSpec[] = [
  {
    id: 1,
    variant: 'oxblood',
    label: 'FS',
    suit: 'spade',
    size: 46,
    left: '67%',
    reducedTop: '20%',
    opacity: 0.56,
    blur: 0,
    trajectory: 'sw',
    fallDuration: '19.8s',
    fallDelay: '-6.2s',
    tumbleDuration: '6.4s',
    tumbleDelay: '-1.8s',
  },
  {
    id: 2,
    variant: 'charcoal',
    label: 'A',
    suit: 'diamond',
    size: 38,
    left: '12%',
    reducedTop: '44%',
    opacity: 0.42,
    blur: 0.35,
    trajectory: 'se',
    fallDuration: '23.4s',
    fallDelay: '-15.1s',
    tumbleDuration: '7.8s',
    tumbleDelay: '-3.5s',
    hideClass: 'ambient--mobile-hide',
  },
  {
    id: 3,
    variant: 'parchment',
    label: 'K',
    suit: 'club',
    size: 34,
    left: '48%',
    reducedTop: '42%',
    opacity: 0.38,
    blur: 0.5,
    trajectory: 'glide-r',
    fallDuration: '25.6s',
    fallDelay: '-10.4s',
    tumbleDuration: '8.4s',
    tumbleDelay: '-2.7s',
    hideClass: 'ambient--tablet-hide',
  },
];

const MOTES = [1, 2, 3, 4, 5, 6, 7, 8] as const;

/**
 * Cinematic falling playing-card & poker-chip background layer rendered strictly
 * behind the homepage hero content. Each card has two-sided detailed SVG faces
 * and vintage diamond-lattice backs with thin physical cardstock edges, genuine
 * CSS 3D tumbling (rotateX / rotateY / rotateZ), per-card perspective depth,
 * and decoupled flutter trajectories. Zero JS animation loop, zero extra deps.
 */
export function HeroAmbientCards() {
  return (
    <div className="hero-ambient" aria-hidden="true">
      {/* Falling & 3D-tumbling playing cards */}
      {FALLING_CARDS.map((card) => {
        const trackStyle = {
          left: card.left,
          '--card-w': `${card.width}px`,
          '--card-base-opacity': String(card.opacity),
          '--card-blur': `${card.blur}px`,
          '--card-persp': `${card.perspective}px`,
          '--fall-duration': card.fallDuration,
          '--fall-delay': card.fallDelay,
          '--tumble-duration': card.tumbleDuration,
          '--tumble-delay': card.tumbleDelay,
          '--reduced-top': card.reducedTop,
          '--reduced-rot': card.reducedRot,
        } as CSSProperties;

        const trackClasses = [
          'falling-card-track',
          `falling-card-track--${card.depth}`,
          `falling-card-track--${card.trajectory}`,
          card.gilded ? 'falling-card-track--gilded' : '',
          card.hideClass ?? '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <div key={card.id} className={trackClasses} style={trackStyle}>
            <div className={`falling-card__body falling-card__body--${card.tumble}`}>
              {/* Thin layered cardstock edges so cards never vanish paper-thin at 90° */}
              <div className="pcard__edge pcard__edge--mid" />
              <div className="pcard__edge pcard__edge--rim" />

              {/* Front detailed playing-card face */}
              <div className="pcard__plane pcard__face">
                <PlayingCardFace rank={card.rank} suit={card.suit} gilded={card.gilded} />
                {card.gilded && <span className="pcard__glint" />}
              </div>

              {/* Reverse vintage card back */}
              <div className="pcard__plane pcard__back">
                <PlayingCardBack
                  suit={card.suit}
                  gilded={card.gilded}
                  tone={card.backTone}
                />
                {card.gilded && <span className="pcard__glint pcard__glint--back" />}
              </div>
            </div>
          </div>
        );
      })}

      {/* Occasionally tumbling 3D casino poker chips */}
      {FALLING_CHIPS.map((chip) => {
        const chipStyle = {
          left: chip.left,
          '--chip-size': `${chip.size}px`,
          '--chip-base-opacity': String(chip.opacity),
          '--chip-blur': `${chip.blur}px`,
          '--fall-duration': chip.fallDuration,
          '--fall-delay': chip.fallDelay,
          '--tumble-duration': chip.tumbleDuration,
          '--tumble-delay': chip.tumbleDelay,
          '--reduced-top': chip.reducedTop,
        } as CSSProperties;

        const chipClasses = [
          'falling-chip-track',
          `falling-card-track--${chip.trajectory}`,
          chip.hideClass ?? '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <div key={chip.id} className={chipClasses} style={chipStyle}>
            <div className={`falling-chip__body falling-chip__body--${chip.id}`}>
              <div className={`pchip__edge pchip__edge--${chip.variant}`} />
              <div className={`pchip__edge pchip__edge--${chip.variant} pchip__edge--mid`} />
              <div className="pchip__plane pchip__front">
                <PokerChipEmblem
                  size={chip.size}
                  variant={chip.variant}
                  label={chip.label}
                  suit={chip.suit}
                />
              </div>
              <div className="pchip__plane pchip__back">
                <PokerChipEmblem
                  size={chip.size}
                  variant={chip.variant}
                  label="FS"
                  suit={chip.suit}
                />
              </div>
            </div>
          </div>
        );
      })}

      {/* Delicate chandelier antique-gold dust motes */}
      {MOTES.map((n) => (
        <span
          key={n}
          className={`ambient-mote ambient-mote--${n} ${
            n > 5 ? 'ambient--tablet-hide' : n > 3 ? 'ambient--mobile-hide' : ''
          }`}
        />
      ))}

      {/* Soft readability scrim strictly above cards and behind hero foreground */}
      <div className="hero-ambient__scrim" />
    </div>
  );
}

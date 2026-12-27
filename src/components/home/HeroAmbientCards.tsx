import type { CardSuit } from '../../types/event';
import { PokerChipEmblem } from '../ui/CasinoMotifs';
import { SuitGlyph } from '../ui/SuitGlyph';
import './HeroAmbientCards.css';

interface AmbientCardSpec {
  id: number;
  kind: 'face' | 'back';
  rank?: string;
  suit?: CardSuit;
  red?: boolean;
  hideClass?: string;
}

const AMBIENT_CARDS: AmbientCardSpec[] = [
  { id: 1, kind: 'face', rank: 'A', suit: 'spade' },
  { id: 2, kind: 'back', suit: 'diamond', hideClass: 'ambient--mobile-hide' },
  { id: 3, kind: 'face', rank: 'K', suit: 'diamond', red: true },
  { id: 4, kind: 'back', suit: 'club', hideClass: 'ambient--tablet-hide' },
  { id: 5, kind: 'face', rank: 'Q', suit: 'heart', red: true },
  { id: 6, kind: 'back', suit: 'spade', hideClass: 'ambient--mobile-hide' },
  { id: 7, kind: 'face', rank: 'J', suit: 'club', hideClass: 'ambient--tablet-hide' },
  { id: 8, kind: 'back', suit: 'heart' },
  { id: 9, kind: 'face', rank: '10', suit: 'spade', hideClass: 'ambient--tablet-hide' },
];

/**
 * Purely decorative continuous ambient playing-card layer rendered strictly
 * behind the main homepage hero content. Uses GPU-composited CSS keyframes
 * with negative staggered delays so motion is visibly active from frame 0.
 */
export function HeroAmbientCards() {
  return (
    <div className="hero-ambient" aria-hidden="true">
      <div className="hero-ambient__scrim" />

      {AMBIENT_CARDS.map((card) => {
        const cardClasses = [
          'ambient-card',
          `ambient-card--${card.id}`,
          card.kind === 'face' ? 'ambient-card--face' : 'ambient-card--back',
          card.red ? 'ambient-card--face-red' : '',
          card.hideClass ?? '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <div key={card.id} className={cardClasses}>
            {card.kind === 'face' ? (
              <div className="ambient-card__face-inner">
                <span className="ambient-card__corner">
                  <span>{card.rank}</span>
                  <SuitGlyph suit={card.suit ?? 'spade'} size={9} />
                </span>
                <span className="ambient-card__center">
                  <SuitGlyph suit={card.suit ?? 'spade'} size={28} />
                </span>
                <span className="ambient-card__corner ambient-card__corner--bottom">
                  <span>{card.rank}</span>
                  <SuitGlyph suit={card.suit ?? 'spade'} size={9} />
                </span>
              </div>
            ) : (
              <div className="ambient-card__back-inner">
                <span className="ambient-card__back-seal">
                  <SuitGlyph suit={card.suit ?? 'diamond'} size={12} />
                </span>
              </div>
            )}
          </div>
        );
      })}

      {/* Subtle drifting casino chip medallions */}
      <div className="ambient-chip ambient-chip--1">
        <PokerChipEmblem size={42} variant="oxblood" label="FS" suit="spade" />
      </div>
      <div className="ambient-chip ambient-chip--2 ambient--mobile-hide">
        <PokerChipEmblem size={36} variant="charcoal" label="A" suit="diamond" />
      </div>
      <div className="ambient-chip ambient-chip--3 ambient--tablet-hide">
        <PokerChipEmblem size={32} variant="parchment" label="K" suit="club" />
      </div>

      {/* Subtle chandelier gold dust motes */}
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <span
          key={n}
          className={`ambient-mote ambient-mote--${n} ${n > 3 ? 'ambient--mobile-hide' : ''}`}
        />
      ))}
    </div>
  );
}

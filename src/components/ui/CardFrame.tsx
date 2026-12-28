import type { ReactNode } from 'react';
import { CornerFiligree } from './CasinoMotifs';
import './CardFrame.css';

export type CardFrameVariant = 'dark' | 'oxblood' | 'parchment';
export type CardFramePadding = 'none' | 'sm' | 'md' | 'lg';
export type CardFrameElement = 'div' | 'article' | 'section' | 'aside';

export interface CardFrameProps {
  /** Surface styling matched to the FiSOC theme palette. */
  variant?: CardFrameVariant;
  /** Inner content padding preset. */
  padding?: CardFramePadding;
  /** Show vintage corner filigree brackets at all four corners. */
  filigree?: boolean;
  /** Enable diagonal gold/parchment foil sheen sweep on interactive hover. */
  sheen?: boolean;
  /** Enable hover lift, border glow, and filigree highlight. */
  interactive?: boolean;
  /** Semantic HTML wrapper element. */
  as?: CardFrameElement;
  className?: string;
  children: ReactNode;
}

/**
 * Composable double-ruled Casino Royale / Vintage Ledger card frame.
 * Ready to wrap event cards, bond certificates, registration boxes, or callouts.
 */
export function CardFrame({
  variant = 'dark',
  padding = 'md',
  filigree = true,
  sheen = true,
  interactive = false,
  as: Tag = 'div',
  className = '',
  children,
}: CardFrameProps) {
  const filigreeTone = variant === 'parchment' ? 'wine' : 'gold';

  const classes = [
    'card-frame',
    `card-frame--${variant}`,
    `card-frame--pad-${padding}`,
    interactive ? 'card-frame--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag className={classes}>
      <span className="card-frame__inner-rule" aria-hidden="true" />

      {sheen && interactive && <span className="card-frame__sheen" aria-hidden="true" />}

      {filigree && (
        <>
          <CornerFiligree
            position="tl"
            size={24}
            tone={filigreeTone}
            className="card-frame__corner card-frame__corner--tl"
          />
          <CornerFiligree
            position="tr"
            size={24}
            tone={filigreeTone}
            className="card-frame__corner card-frame__corner--tr"
          />
          <CornerFiligree
            position="bl"
            size={24}
            tone={filigreeTone}
            className="card-frame__corner card-frame__corner--bl"
          />
          <CornerFiligree
            position="br"
            size={24}
            tone={filigreeTone}
            className="card-frame__corner card-frame__corner--br"
          />
        </>
      )}

      <div className="card-frame__content">{children}</div>
    </Tag>
  );
}

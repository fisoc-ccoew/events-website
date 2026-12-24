import type { CardSuit } from '../../types/event';
import { SuitGlyph } from './SuitGlyph';
import './SectionHeading.css';

interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  suit?: CardSuit;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  suit = 'diamond',
}: SectionHeadingProps) {
  return (
    <div className={`section-heading ${align === 'center' ? 'section-heading--center' : ''}`}>
      <p className="eyebrow section-heading__eyebrow">
        <span className="section-heading__suit">
          <SuitGlyph suit={suit} size={13} />
        </span>
        {eyebrow}
      </p>
      <h2 id={id} className="section-heading__title">{title}</h2>
      <div className="section-heading__divider" aria-hidden="true">
        <span className="section-heading__line" />
        <span className="section-heading__diamond" />
        <span className="section-heading__line" />
      </div>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  );
}

import { useCallback, useEffect, useRef } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar } from 'lucide-react';
import type { Event, RegistrationStatus } from '../../types/event';
import { CornerFiligree, EngravedEventArt } from '../ui/CasinoMotifs';
import { SuitGlyph } from '../ui/SuitGlyph';
import './EventCard.css';

const STATUS_LABELS: Record<RegistrationStatus, string> = {
  open: 'Open',
  'coming-soon': 'Soon',
  closed: 'Closed',
};

interface EventCardProps {
  event: Event;
  variant?: 'default' | 'invitation';
}

export function EventCard({ event, variant = 'invitation' }: EventCardProps) {
  const isInvitation = variant === 'invitation';
  const cardRef = useRef<HTMLAnchorElement>(null);
  const rafRef = useRef<number | null>(null);
  const tiltRef = useRef({ rx: 0, ry: 0, sx: 50, sy: 30 });
  const reduceMotionRef = useRef(false);
  const isRedSuit = event.suit === 'heart' || event.suit === 'diamond';

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduceMotionRef.current = mq.matches;
    const handleChange = (e: MediaQueryListEvent) => {
      reduceMotionRef.current = e.matches;
    };
    mq.addEventListener('change', handleChange);
    return () => {
      mq.removeEventListener('change', handleChange);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const commitTilt = useCallback(() => {
    rafRef.current = null;
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--card-rx', `${tiltRef.current.rx.toFixed(2)}deg`);
    el.style.setProperty('--card-ry', `${tiltRef.current.ry.toFixed(2)}deg`);
    el.style.setProperty('--spot-x', `${tiltRef.current.sx.toFixed(1)}%`);
    el.style.setProperty('--spot-y', `${tiltRef.current.sy.toFixed(1)}%`);
  }, []);

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLAnchorElement>) => {
      const el = cardRef.current;
      if (!el || !isInvitation || reduceMotionRef.current || e.pointerType !== 'mouse') {
        return;
      }
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const nx = Math.max(-1, Math.min(1, px * 2 - 1));
      const ny = Math.max(-1, Math.min(1, py * 2 - 1));
      tiltRef.current = {
        rx: ny * -5.2,
        ry: nx * 5.6,
        sx: Math.max(0, Math.min(100, px * 100)),
        sy: Math.max(0, Math.min(100, py * 100)),
      };
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(commitTilt);
      }
    },
    [commitTilt, isInvitation],
  );

  const handlePointerLeave = useCallback(() => {
    tiltRef.current = { rx: 0, ry: 0, sx: 50, sy: 25 };
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(commitTilt);
    }
  }, [commitTilt]);

  const cardClasses = [
    'event-card',
    isInvitation ? 'event-card--invitation' : '',
    isRedSuit ? 'event-card--suit-red' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Link
      ref={cardRef}
      to={`/events/${event.slug}`}
      className={cardClasses}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={`Explore details for ${event.title}`}
    >
      {/* Harlequin diamond trims & spotlight (shown when variant="invitation") */}
      <span className="event-card__harlequin event-card__harlequin--tl" aria-hidden="true" />
      <span className="event-card__harlequin event-card__harlequin--br" aria-hidden="true" />
      <span className="event-card__spotlight" aria-hidden="true" />
      <span className="event-card__inner-frame" aria-hidden="true" />

      <span className="event-card__sheen" aria-hidden="true" />
      <CornerFiligree position="tl" size={20} tone="gold" className="event-card__filigree event-card__filigree--tl" />
      <CornerFiligree position="tr" size={20} tone="gold" className="event-card__filigree event-card__filigree--tr" />
      <CornerFiligree position="bl" size={20} tone="gold" className="event-card__filigree event-card__filigree--bl" />
      <CornerFiligree position="br" size={20} tone="gold" className="event-card__filigree event-card__filigree--br" />

      <div className="event-card__media">
        <span className="event-card__rank-badge tabular-nums" aria-hidden="true">
          <span>{event.rank}</span>
          <SuitGlyph suit={event.suit} size={11} />
        </span>

        <span className={`event-card__status event-card__status--${event.registrationStatus}`}>
          <span className="event-card__status-label">{STATUS_LABELS[event.registrationStatus]}</span>
        </span>

        {event.image ? (
          <img
            src={event.image}
            alt={event.title}
            className="event-card__img"
            loading="lazy"
          />
        ) : (
          <EngravedEventArt motif={event.motif} suit={event.suit} rank={event.rank} className="event-artwork-svg" />
        )}
      </div>

      <div className="event-card__body">
        <div className="event-card__meta-top">
          <span className="event-card__category">{event.category}</span>
          <span className="event-card__table">{event.accentNote}</span>
        </div>

        <h3 className="event-card__title">{event.title}</h3>
        <p className="event-card__tagline">{event.tagline}</p>

        {/* Ornamental invitation rule (shown only inside .events-page) */}
        <div className="event-card__divider" aria-hidden="true">
          <span className="event-card__divider-line" />
          <SuitGlyph suit={event.suit} size={10} className="event-card__divider-suit" />
          <span className="event-card__divider-line event-card__divider-line--end" />
        </div>

        <div className="event-card__footer">
          <span className="event-card__date">
            <Calendar size={13} aria-hidden="true" />
            <span>{event.date}</span>
          </span>
          <span className="event-card__cta">
            <span>Explore Details</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </div>

        {/* Inverted playing-card micro-stamp (shown only inside .events-page) */}
        <span className="event-card__corner-bottom tabular-nums" aria-hidden="true">
          <span>{event.rank}</span>
          <SuitGlyph suit={event.suit} size={9} />
        </span>
      </div>
    </Link>
  );
}

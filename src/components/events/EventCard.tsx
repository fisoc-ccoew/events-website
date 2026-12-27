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
}

export function EventCard({ event }: EventCardProps) {
  return (
    <Link
      to={`/events/${event.slug}`}
      className="event-card"
      aria-label={`Explore details for ${event.title}`}
    >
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
          {STATUS_LABELS[event.registrationStatus]}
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
      </div>
    </Link>
  );
}

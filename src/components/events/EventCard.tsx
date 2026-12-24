import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar } from 'lucide-react';
import type { Event, RegistrationStatus } from '../../types/event';
import { EventArtwork, SuitGlyph } from '../ui/SuitGlyph';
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
      <div className="event-card__media">
        <span className="event-card__rank-badge" aria-hidden="true">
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
          <EventArtwork motif={event.motif} suit={event.suit} />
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

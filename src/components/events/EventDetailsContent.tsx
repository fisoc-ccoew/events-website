import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  GraduationCap,
  ImageIcon,
  Layers,
  MapPin,
  Trophy,
  UserCheck,
  Users,
} from 'lucide-react';
import type { Event } from '../../types/event';
import { EventArtwork, SuitGlyph } from '../ui/SuitGlyph';
import { EventGrid } from './EventGrid';
import { RegistrationCTA } from './RegistrationCTA';
import { SectionHeading } from '../ui/SectionHeading';
import './EventDetailsContent.css';

interface EventDetailsContentProps {
  event: Event;
  relatedEvents: Event[];
}

export function EventDetailsContent({ event, relatedEvents }: EventDetailsContentProps) {
  const facts = [
    { label: 'Date', value: event.date, Icon: Calendar },
    { label: 'Time', value: event.time, Icon: Clock },
    { label: 'Venue', value: event.venue, Icon: MapPin },
    { label: 'Format / Mode', value: event.mode, Icon: Layers },
    { label: 'Eligibility', value: event.eligibility, Icon: GraduationCap },
    { label: 'Team Size', value: event.teamSize, Icon: Users },
  ];

  return (
    <article>
      <header className="event-detail__hero">
        <div className="grain-overlay" aria-hidden="true" />
        <div className="container">
          <Link to="/events" className="event-detail__back">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to All Events</span>
          </Link>

          <div className="event-detail__hero-grid">
            <div>
              <div className="event-detail__badges">
                <span className="event-detail__category">
                  <SuitGlyph suit={event.suit} size={12} />
                  <span>{event.category}</span>
                </span>
                {event.isPlaceholder && (
                  <span className="placeholder-tag">Sample Placeholder Data</span>
                )}
              </div>
              <h1 className="event-detail__title">{event.title}</h1>
              <p className="event-detail__tagline">{event.tagline}</p>
            </div>

            <div className="event-detail__art-card">
              {event.image ? (
                <img src={event.image} alt={event.title} />
              ) : (
                <EventArtwork motif={event.motif} suit={event.suit} />
              )}
              <div className="event-detail__art-meta">
                <span>{event.accentNote}</span>
                <span>
                  {event.rank} &middot; {event.suit}
                </span>
              </div>
            </div>
          </div>

          <div className="event-detail__facts" aria-label="Event summary">
            {facts.map(({ label, value, Icon }) => (
              <div key={label} className="event-fact">
                <Icon size={18} className="event-fact__icon" aria-hidden="true" />
                <div>
                  <p className="event-fact__label">{label}</p>
                  <p className="event-fact__value">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="event-detail__body surface-parchment">
        <div className="grain-overlay" aria-hidden="true" />
        <div className="container event-detail__grid" style={{ position: 'relative', zIndex: 1 }}>
          <div className="event-detail__main">
            <section className="detail-block" aria-labelledby="overview-heading">
              <h2 id="overview-heading" className="detail-block__title">
                <SuitGlyph suit={event.suit} size={16} />
                <span>Event Overview</span>
              </h2>
              <p className="detail-block__prose">{event.description}</p>
            </section>

            <section className="detail-block" aria-labelledby="schedule-heading">
              <h2 id="schedule-heading" className="detail-block__title">
                <SuitGlyph suit="diamond" size={16} />
                <span>Rounds &amp; Schedule</span>
              </h2>
              <ol className="detail-timeline">
                {event.schedule.map((item, idx) => (
                  <li key={item} className="detail-timeline__item">
                    <span className="detail-timeline__num" aria-hidden="true">
                      {idx + 1}
                    </span>
                    <p className="detail-timeline__text">{item}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="detail-block" aria-labelledby="rules-heading">
              <h2 id="rules-heading" className="detail-block__title">
                <SuitGlyph suit="club" size={16} />
                <span>Rules &amp; Guidelines</span>
              </h2>
              <ul className="detail-rules">
                {event.rules.map((rule) => (
                  <li key={rule} className="detail-rules__item">
                    <span className="detail-rules__marker" aria-hidden="true">
                      <SuitGlyph suit="diamond" size={10} />
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-block" aria-labelledby="event-gallery-heading">
              <h2 id="event-gallery-heading" className="detail-block__title">
                <ImageIcon size={18} aria-hidden="true" />
                <span>Event Gallery Slots</span>
              </h2>
              <div className="detail-gallery">
                {event.gallery.map((slot) => (
                  <div key={slot} className="detail-gallery__slot">
                    <SuitGlyph suit={event.suit} size={22} />
                    <span>{slot}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="event-detail__sidebar" aria-label="Registration and contact">
            <RegistrationCTA event={event} />

            <div className="sidebar-card">
              <p className="sidebar-card__heading">
                <Trophy size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />
                Prize Pool
              </p>
              <p className="sidebar-card__value">{event.prizePool}</p>
              <p className="sidebar-card__sub">
                Official cash/goodie pool will be updated once confirmed in{' '}
                <code>src/data/events.ts</code>.
              </p>
            </div>

            <div className="sidebar-card">
              <p className="sidebar-card__heading">
                <UserCheck size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />
                Event Contact / SPOC
              </p>
              <p className="sidebar-card__value">{event.spoc}</p>
              <p className="sidebar-card__sub">
                Add verified student coordinator name, phone, or email before launch.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {relatedEvents.length > 0 && (
        <section className="event-detail__related surface-dark" aria-label="Explore other events">
          <div className="grain-overlay" aria-hidden="true" />
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <SectionHeading
              eyebrow="Keep Playing"
              title="Explore Other Flagship Tables"
              suit="spade"
            />
            <EventGrid events={relatedEvents} />
          </div>
        </section>
      )}
    </article>
  );
}

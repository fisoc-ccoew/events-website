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
import { motion } from 'motion/react';
import { CardFrame } from '../ui/CardFrame';
import { EngravedEventArt, GuillocheRing } from '../ui/CasinoMotifs';
import { SuitGlyph } from '../ui/SuitGlyph';
import { LUXURY_EASE, revealItem, VIEWPORT_ONCE } from '../../lib/motion';
import { EventGrid } from './EventGrid';
import { RegistrationCTA } from './RegistrationCTA';
import { SectionHeading } from '../ui/SectionHeading';
import './EventDetailsContent.css';

interface EventDetailsContentProps {
  event: Event;
  relatedEvents: Event[];
}

export function EventDetailsContent({ event, relatedEvents }: EventDetailsContentProps) {
  const isWorkshop =
    event.slug === 'workshop-1-financial-statements' ||
    event.slug === 'workshop-2-quant-finance';
  const galleryImages = Array.isArray(event.gallery)
    ? event.gallery.filter((slot) => slot.startsWith('/'))
    : [];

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
        <GuillocheRing size={380} tone="gold" className="event-detail__ring" />
        <div className="container surface-content">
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
                <EngravedEventArt motif={event.motif} suit={event.suit} rank={event.rank} />
              )}
              <div className="event-detail__art-meta">
                <span>{event.accentNote}</span>
                <span className="tabular-nums">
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
        <div className="container event-detail__grid surface-content">
          <div className="event-detail__main">
            <motion.div
              variants={revealItem}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              <CardFrame variant="parchment" padding="md" as="section" className="detail-block-frame">
                <h2 id="overview-heading" className="detail-block__title">
                  <SuitGlyph suit={event.suit} size={16} />
                  <span>Event Overview</span>
                </h2>
                <p className="detail-block__prose">{event.description}</p>
              </CardFrame>
            </motion.div>

            {!isWorkshop && event.schedule.length > 0 && (
              <motion.div
                variants={revealItem}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.52, ease: LUXURY_EASE, delay: 0.05 }}
              >
                <CardFrame variant="parchment" padding="md" as="section" className="detail-block-frame">
                  <h2 id="schedule-heading" className="detail-block__title">
                    <SuitGlyph suit="diamond" size={16} />
                    <span>Rounds &amp; Schedule</span>
                  </h2>
                  <ol className="detail-timeline">
                    {event.schedule.map((item, idx) => (
                      <li key={item} className="detail-timeline__item">
                        <span className="detail-timeline__num tabular-nums" aria-hidden="true">
                          {idx + 1}
                        </span>
                        <p className="detail-timeline__text">{item}</p>
                      </li>
                    ))}
                  </ol>
                </CardFrame>
              </motion.div>
            )}

            <motion.div
              variants={revealItem}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.52, ease: LUXURY_EASE, delay: 0.08 }}
            >
              <CardFrame variant="parchment" padding="md" as="section" className="detail-block-frame">
                <h2 id="rules-heading" className="detail-block__title">
                  <SuitGlyph suit="club" size={16} />
                  <span>Rules &amp; Guidelines</span>
                </h2>
                <ul className="detail-rules">
                  {event.rules.map((rule) => {
                    const feeMatch = /^(Registration fee|Entry fee):[^;.]+/i.exec(rule);
                    return (
                      <li key={rule} className="detail-rules__item">
                        <span className="detail-rules__marker" aria-hidden="true">
                          <SuitGlyph suit="diamond" size={10} />
                        </span>
                        <span>
                          {feeMatch ? (
                            <>
                              <span className="font-semibold" style={{ fontWeight: 600 }}>
                                {feeMatch[0]}
                              </span>
                              {rule.slice(feeMatch[0].length)}
                            </>
                          ) : (
                            rule
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </CardFrame>
            </motion.div>

            {event.slug !== 'mini-games' && galleryImages.length > 0 && (
              <motion.div
                variants={revealItem}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.52, ease: LUXURY_EASE, delay: 0.1 }}
              >
                <CardFrame variant="parchment" padding="md" as="section" className="detail-block-frame">
                  <h2 id="event-gallery-heading" className="detail-block__title">
                    <ImageIcon size={18} aria-hidden="true" />
                    <span>Event Gallery Slots</span>
                  </h2>
                  <div className="detail-gallery">
                    {galleryImages.map((slot, idx) => (
                      <div
                        key={slot}
                        className="detail-gallery__slot"
                        style={{ padding: 0, overflow: 'hidden', borderStyle: 'solid' }}
                      >
                        <img
                          src={slot}
                          alt={`${event.title} gallery photo ${idx + 1}`}
                          loading="lazy"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                      </div>
                    ))}
                  </div>
                </CardFrame>
              </motion.div>
            )}
          </div>

          <aside className="event-detail__sidebar" aria-label="Registration and contact">
            {event.slug !== 'mini-games' && <RegistrationCTA event={event} />}

            {!isWorkshop && (
              <CardFrame variant="parchment" padding="sm">
                <p className="sidebar-card__heading">
                  <Trophy size={13} className="sidebar-card__icon" />
                  {event.slug === 'mini-games' ? 'Prizes' : 'Prize Pool'}
                </p>
                <p className="sidebar-card__value">{event.prizePool}</p>
                {event.isPlaceholder && (
                  <p className="sidebar-card__sub">
                    Official cash/goodie pool will be updated once confirmed in{' '}
                    <code>src/data/events.ts</code>.
                  </p>
                )}
              </CardFrame>
            )}

            <CardFrame variant="parchment" padding="sm">
              <p className="sidebar-card__heading">
                <UserCheck size={13} className="sidebar-card__icon" />
                Event Contact / SPOC
              </p>
              <div className="sidebar-card__value">
                {event.spoc.split(',').map((contact) => {
                  const trimmed = contact.trim();
                  return (
                    <span key={trimmed} style={{ display: 'block' }}>
                      {trimmed}
                    </span>
                  );
                })}
              </div>
              {event.isPlaceholder && (
                <p className="sidebar-card__sub">
                  Add verified student coordinator name, phone, or email before launch.
                </p>
              )}
            </CardFrame>
          </aside>
        </div>
      </section>

      {relatedEvents.length > 0 && (
        <section className="event-detail__related surface-dark" aria-label="Explore other events">
          <div className="grain-overlay" aria-hidden="true" />
          <div className="container surface-content">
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

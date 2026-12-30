import { useId, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import { EVENT_CATEGORIES, EVENTS } from '../data/events';
import { LUXURY_EASE } from '../lib/motion';
import { EventCarousel } from '../components/events/EventCarousel';
import { useEventsTransition } from '../components/transitions/eventsTransition';
import { SectionHeading } from '../components/ui/SectionHeading';
import './Events.css';

export function Events() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const { isCovering } = useEventsTransition();
  const pillGroupId = useId();

  const filteredEvents = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return EVENTS.filter((event) => {
      const matchesCategory = activeCategory === 'All' || event.category === activeCategory;
      const matchesQuery =
        normalized.length === 0 ||
        event.title.toLowerCase().includes(normalized) ||
        event.tagline.toLowerCase().includes(normalized) ||
        event.category.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <div className="events-page">
      <header className="events-page__header">
        <div className="grain-overlay events-page__grain" aria-hidden="true" />
        <div className="container surface-content events-page__header-inner">
          <SectionHeading
            eyebrow="Events Directory"
            title="All Flagship Events"
            description="Browse every FiSOC competition table by category or keyword. Drag, swipe, or use the arrows to explore each invitation."
            suit="diamond"
          />
        </div>
      </header>

      <section className="events-page__listings" aria-label="Event listings">
        <div className="grain-overlay events-page__grain" aria-hidden="true" />
        <div className="container surface-content">
          <div className="events-page__toolbar">
            <div className="events-page__search">
              <Search size={15} className="events-page__search-icon" aria-hidden="true" />
              <label htmlFor="event-search" className="sr-only">
                Search events
              </label>
              <input
                id="event-search"
                type="search"
                className="events-page__search-input"
                placeholder="Search by event name or category"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <p className="events-page__count tabular-nums">
              {filteredEvents.length} of {EVENTS.length} tables
            </p>
          </div>

          <div className="event-filters" role="tablist" aria-label="Filter events by category">
            {EVENT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`event-filter-btn ${isActive ? 'event-filter-btn--active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`filter-pill-${pillGroupId}`}
                      className="event-filter-btn__pill"
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="event-filter-btn__label">{category}</span>
                </button>
              );
            })}
          </div>

          {!isCovering && (
            <EventCarousel
              key={`${activeCategory}-${query}`}
              events={filteredEvents}
            />
          )}
        </div>
      </section>
    </div>
  );
}

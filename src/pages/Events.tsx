import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { EVENT_CATEGORIES, EVENTS } from '../data/events';
import { EventGrid } from '../components/events/EventGrid';
import { GuillocheRing } from '../components/ui/CasinoMotifs';
import { SectionHeading } from '../components/ui/SectionHeading';
import './Events.css';

export function Events() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');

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
        <div className="grain-overlay" aria-hidden="true" />
        <span className="events-page__harlequin events-page__harlequin--tr" aria-hidden="true" />
        <span className="events-page__harlequin events-page__harlequin--bl" aria-hidden="true" />
        <GuillocheRing size={360} tone="gold" className="events-page__ring" />
        <div className="container surface-content">
          <SectionHeading
            eyebrow="Events Directory"
            title="All Flagship Events"
            description="Browse every FiSOC competition table by category or keyword. Select any card to view rules, rounds, SPOC contact, and registration status."
            suit="diamond"
          />
        </div>
      </header>

      <section className="surface-dark section-pad" aria-label="Event listings">
        <div className="grain-overlay" aria-hidden="true" />
        <div className="container surface-content">
          <div className="events-page__controls">
            <div className="events-page__search">
              <Search size={16} className="events-page__search-icon" aria-hidden="true" />
              <label htmlFor="event-search" className="sr-only">
                Search events
              </label>
              <input
                id="event-search"
                type="search"
                className="events-page__search-input"
                placeholder="Search by event name or category..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <p className="events-page__count tabular-nums">
              Showing {filteredEvents.length} of {EVENTS.length} Tables
            </p>
          </div>

          <EventGrid
            events={filteredEvents}
            categories={EVENT_CATEGORIES}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </section>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EVENT_CATEGORIES, EVENTS } from '../data/events';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { About } from '../components/home/About';
import { Gallery } from '../components/home/Gallery';
import { Hero } from '../components/home/Hero';
import { EventGrid } from '../components/events/EventGrid';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import './Home.css';

export function Home() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref: eventsRef, isVisible: eventsVisible } = useScrollReveal<HTMLDivElement>();

  const filteredEvents = useMemo(() => {
    if (activeCategory === 'All') return EVENTS;
    return EVENTS.filter((event) => event.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <Hero />

      <section id="events" className="surface-dark section-pad" aria-labelledby="events-heading">
        <div className="grain-overlay" aria-hidden="true" />
        <div
          className={`container reveal ${eventsVisible ? 'is-visible' : ''}`}
          ref={eventsRef}
          style={{ position: 'relative', zIndex: 1 }}
        >
          <div className="events-section__header-row">
            <SectionHeading
              id="events-heading"
              eyebrow="Flagship Lineup"
              title="Six Tables. One Arena."
              description="Explore our six flagship event slots below. Every card opens a reusable detail template powered by centralized data."
              suit="spade"
            />
            <Button to="/events" variant="secondary" size="sm">
              <span>View Full Directory</span>
              <ArrowRight size={14} />
            </Button>
          </div>

          <EventGrid
            events={filteredEvents}
            categories={EVENT_CATEGORIES}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          <div className="events-section__disclaimer">
            <span className="placeholder-tag">Sample Event Cards</span>
            <span>
              All event titles, dates, rules, and SPOCs are placeholders editable in{' '}
              <code>src/data/events.ts</code>.
            </span>
          </div>
        </div>
      </section>

      <About />
      <Gallery />
    </>
  );
}

import { useId } from 'react';
import { motion } from 'motion/react';
import type { Event } from '../../types/event';
import { cardFadeUp, LUXURY_EASE, VIEWPORT_ONCE } from '../../lib/motion';
import { EventCard } from './EventCard';
import './EventGrid.css';

interface EventGridProps {
  events: Event[];
  categories?: string[];
  activeCategory?: string;
  onCategoryChange?: (category: string) => void;
  emptyTitle?: string;
  emptyMessage?: string;
}

export function EventGrid({
  events,
  categories,
  activeCategory = 'All',
  onCategoryChange,
  emptyTitle = 'No matching tables found',
  emptyMessage = 'Try selecting another category or clearing your search filter.',
}: EventGridProps) {
  const pillGroupId = useId();

  return (
    <div className="event-grid-wrap">
      {categories && categories.length > 0 && onCategoryChange && (
        <div className="event-filters" role="tablist" aria-label="Filter events by category">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`event-filter-btn ${
                  isActive ? 'event-filter-btn--active' : ''
                }`}
                onClick={() => onCategoryChange(category)}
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
      )}

      {events.length === 0 ? (
        <div className="event-grid__empty">
          <p className="event-grid__empty-title">{emptyTitle}</p>
          <p>{emptyMessage}</p>
        </div>
      ) : (
        <div className="event-grid">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              className="event-grid__item"
              variants={cardFadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, ease: LUXURY_EASE, delay: Math.min(index * 0.06, 0.3) }}
            >
              <EventCard event={event} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

import type { Event } from '../../types/event';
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
  return (
    <div className="event-grid-wrap">
      {categories && categories.length > 0 && onCategoryChange && (
        <div className="event-filters" role="tablist" aria-label="Filter events by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`event-filter-btn ${
                activeCategory === category ? 'event-filter-btn--active' : ''
              }`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {events.length === 0 ? (
        <div className="event-grid__empty">
          <p className="event-grid__empty-title">{emptyTitle}</p>
          <p>{emptyMessage}</p>
        </div>
      ) : (
        <div className="event-grid">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}

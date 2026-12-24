import { useParams } from 'react-router-dom';
import { getEventBySlug, getRelatedEvents } from '../data/events';
import { EventDetailsContent } from '../components/events/EventDetailsContent';
import { NotFound } from './NotFound';

export function EventDetails() {
  const { slug } = useParams<{ slug: string }>();
  const event = slug ? getEventBySlug(slug) : undefined;

  if (!event) {
    return (
      <NotFound
        title="Table Not Found"
        message="We could not find an event matching this link. It may have been renamed or removed from src/data/events.ts."
      />
    );
  }

  const relatedEvents = getRelatedEvents(event.slug, 3);
  return <EventDetailsContent event={event} relatedEvents={relatedEvents} />;
}

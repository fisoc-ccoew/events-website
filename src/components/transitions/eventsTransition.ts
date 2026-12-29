import { createContext, useContext } from 'react';

export interface EventsTransitionContextValue {
  isTransitioning: boolean;
  triggerEventsTransition: () => void;
}

export const EventsTransitionContext = createContext<EventsTransitionContextValue | null>(null);

export function useEventsTransition(): EventsTransitionContextValue {
  const ctx = useContext(EventsTransitionContext);
  if (!ctx) {
    throw new Error('useEventsTransition must be used within EventsTransitionProvider');
  }
  return ctx;
}

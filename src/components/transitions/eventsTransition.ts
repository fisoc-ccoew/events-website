import { createContext, useContext } from 'react';

export interface EventsTransitionContextValue {
  /** True from click until the fade-out overlay unmounts completely. */
  isTransitioning: boolean;
  /** True while the full-screen slot machine is spinning or holding the jackpot reveal. */
  isCovering: boolean;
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

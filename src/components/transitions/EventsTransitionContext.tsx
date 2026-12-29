import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { EventsTransitionContext } from './eventsTransition';
import type { EventsTransitionContextValue } from './eventsTransition';
import { SlotMachineTransition } from './SlotMachineTransition';
import type { SlotPhase } from './SlotMachineTransition';

const EVENTS_ROUTE = '/events';

export function EventsTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [phase, setPhase] = useState<SlotPhase | null>(null);
  const runningRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const navTimerRef = useRef<number | null>(null);
  const previousOverflowRef = useRef<{ html: string; body: string }>({ html: '', body: '' });
  const initiatedPathRef = useRef<string>('');

  const clearTimers = useCallback(() => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }
  }, []);

  const unlockBody = useCallback(() => {
    document.documentElement.style.overflow = previousOverflowRef.current.html;
    document.body.style.overflow = previousOverflowRef.current.body;
  }, []);

  const finishImmediately = useCallback(() => {
    clearTimers();
    runningRef.current = false;
    setPhase(null);
    unlockBody();
  }, [clearTimers, unlockBody]);

  // Ensure browser Back/Forward navigation cancels any in-flight transition cleanly.
  useEffect(() => {
    const handlePopState = () => {
      if (runningRef.current) {
        finishImmediately();
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      clearTimers();
      if (runningRef.current) {
        document.documentElement.style.overflow = previousOverflowRef.current.html;
        document.body.style.overflow = previousOverflowRef.current.body;
      }
    };
  }, [clearTimers, finishImmediately]);

  // Also abort cleanly if route changes externally while overlay is active before our own navigate.
  useEffect(() => {
    if (
      runningRef.current &&
      phase !== 'exiting' &&
      location.pathname !== initiatedPathRef.current &&
      location.pathname !== EVENTS_ROUTE
    ) {
      finishImmediately();
    }
  }, [finishImmediately, location.pathname, phase]);

  const navigateAndFadeOut = useCallback(() => {
    if (!runningRef.current) return;
    clearTimers();

    // Swap route cleanly underneath the fully opaque slot overlay first.
    navigate(EVENTS_ROUTE);

    // Wait briefly so the Events page paints at the top before revealing it.
    navTimerRef.current = window.setTimeout(() => {
      setPhase('exiting');
      exitTimerRef.current = window.setTimeout(() => {
        runningRef.current = false;
        setPhase(null);
        unlockBody();
      }, 540);
    }, 90);
  }, [clearTimers, navigate, unlockBody]);

  const handleSkip = useCallback(() => {
    if (!runningRef.current) return;
    navigateAndFadeOut();
  }, [navigateAndFadeOut]);

  const triggerEventsTransition = useCallback(() => {
    // Prevent repeated animation triggers while spinning.
    if (runningRef.current) return;

    // If already on the Events page, simply scroll smoothly to the top.
    if (location.pathname === EVENTS_ROUTE) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Respect prefers-reduced-motion accessibility settings.
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      navigate(EVENTS_ROUTE);
      return;
    }

    runningRef.current = true;
    initiatedPathRef.current = location.pathname;
    previousOverflowRef.current = {
      html: document.documentElement.style.overflow,
      body: document.body.style.overflow,
    };
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    setPhase('spinning');
  }, [location.pathname, navigate]);

  const value = useMemo<EventsTransitionContextValue>(
    () => ({
      isTransitioning: phase !== null,
      triggerEventsTransition,
    }),
    [phase, triggerEventsTransition],
  );

  return (
    <EventsTransitionContext.Provider value={value}>
      {children}
      {phase !== null && (
        <SlotMachineTransition
          phase={phase}
          onJackpotComplete={navigateAndFadeOut}
          onSkip={handleSkip}
        />
      )}
    </EventsTransitionContext.Provider>
  );
}

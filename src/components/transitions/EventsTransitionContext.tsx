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
const SCROLL_LOCK_CLASS = 'slot-transition-lock';

export function EventsTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [phase, setPhase] = useState<SlotPhase | null>(null);
  const runningRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const navTimerRef = useRef<number | null>(null);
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

  const unlockScroll = useCallback(() => {
    document.documentElement.classList.remove(SCROLL_LOCK_CLASS);
  }, []);

  const finishImmediately = useCallback(() => {
    clearTimers();
    runningRef.current = false;
    setPhase(null);
    unlockScroll();
  }, [clearTimers, unlockScroll]);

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
      document.documentElement.classList.remove(SCROLL_LOCK_CLASS);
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

  const handleJackpotReached = useCallback(() => {
    if (!runningRef.current) return;
    setPhase('jackpot');
  }, []);

  const navigateAndFadeOut = useCallback(() => {
    if (!runningRef.current) return;
    clearTimers();

    // Navigate to /events while the full-screen opaque overlay is still covering.
    navigate(EVENTS_ROUTE);

    // Hold opaque coverage briefly so /events mounts cleanly at top before fading in.
    navTimerRef.current = window.setTimeout(() => {
      setPhase('exiting');
      exitTimerRef.current = window.setTimeout(() => {
        runningRef.current = false;
        setPhase(null);
        unlockScroll();
      }, 540);
    }, 90);
  }, [clearTimers, navigate, unlockScroll]);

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
    document.documentElement.classList.add(SCROLL_LOCK_CLASS);
    setPhase('spinning');
  }, [location.pathname, navigate]);

  const isCovering = phase === 'spinning' || phase === 'jackpot';

  const value = useMemo<EventsTransitionContextValue>(
    () => ({
      isTransitioning: phase !== null,
      isCovering,
      triggerEventsTransition,
    }),
    [isCovering, phase, triggerEventsTransition],
  );

  return (
    <EventsTransitionContext.Provider value={value}>
      {children}
      {phase !== null && (
        <SlotMachineTransition
          phase={phase}
          onJackpotReached={handleJackpotReached}
          onJackpotComplete={navigateAndFadeOut}
          onSkip={handleSkip}
        />
      )}
    </EventsTransitionContext.Provider>
  );
}

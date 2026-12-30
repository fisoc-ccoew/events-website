import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { DragEvent, KeyboardEvent, MouseEvent, PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { Event } from '../../types/event';
import { EventCard } from './EventCard';
import './EventCarousel.css';

interface EventCarouselProps {
  events: Event[];
  emptyTitle?: string;
  emptyMessage?: string;
}

/** Subtle continuous drift speed in cards per second (~7.4s per card). */
const AUTO_SPEED_CARDS_PER_SEC = 0.135;
/** Drag distance in pixels equal to moving one card slot. */
const DRAG_STEP_PX = 310;
/** Smooth eased snap duration when clicking arrows, pips, neighbors, or releasing drag. */
const SNAP_DURATION_MS = 560;

function formatIndex(value: number): string {
  return String(value).padStart(2, '0');
}

function wrapMod(value: number, mod: number): number {
  return ((value % mod) + mod) % mod;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

interface SnapAnim {
  startPos: number;
  targetPos: number;
  startTime: number;
  duration: number;
}

export function EventCarousel({
  events,
  emptyTitle = 'No matching tables found',
  emptyMessage = 'Try selecting another category or clearing your search filter.',
}: EventCarouselProps) {
  const total = events.length;
  const isLoopable = total > 1;

  // Ensure enough cards sit on the circular ring so both viewport edges always stay filled.
  const virtualSlides = useMemo(() => {
    if (total === 0) return [];
    const copies = total === 1 ? 1 : Math.max(1, Math.ceil(7 / total));
    const list: Array<{ key: string; event: Event; logicalIndex: number; slotIndex: number }> = [];
    for (let copy = 0; copy < copies; copy += 1) {
      for (let i = 0; i < total; i += 1) {
        list.push({
          key: `${copy}-${events[i].id}`,
          event: events[i],
          logicalIndex: i,
          slotIndex: copy * total + i,
        });
      }
    }
    return list;
  }, [events, total]);

  const ringLength = virtualSlides.length;

  const [activeLogicalIndex, setActiveLogicalIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const posRef = useRef(0);
  const snapRef = useRef<SnapAnim | null>(null);
  const lastActiveLogicalRef = useRef(0);
  const hoverPausedRef = useRef(false);
  const focusPausedRef = useRef(false);
  const userPausedRef = useRef(false);
  const draggingRef = useRef(false);
  const reduceMotionRef = useRef(false);
  const resumeAtRef = useRef(0);

  // Drag tracking refs
  const pointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const startPosRef = useRef(0);
  const lastMoveXRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const velocityRef = useRef(0);
  const axisLockRef = useRef<'x' | 'y' | null>(null);
  const didDragRef = useRef(false);

  useEffect(() => {
    userPausedRef.current = userPaused;
  }, [userPaused]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduceMotionRef.current = mq.matches;
    const handleChange = (e: MediaQueryListEvent) => {
      reduceMotionRef.current = e.matches;
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  /** Write 3D ring transforms directly to slide DOM nodes at 60fps+ with zero React re-renders. */
  const applyTransforms = useCallback(
    (pos: number) => {
      if (ringLength === 0) return;

      for (let slotIndex = 0; slotIndex < ringLength; slotIndex += 1) {
        const el = slideRefs.current[slotIndex];
        if (!el) continue;

        let d = 0;
        if (ringLength > 1) {
          d = wrapMod(slotIndex - pos, ringLength);
          if (d > ringLength / 2) d -= ringLength;
        }

        const absD = Math.abs(d);
        const hidden = absD > 3.65;
        const tx = d * 76;
        const tz = -Math.min(absD, 3.2) * 108;
        const ry = -Math.max(-26, Math.min(26, d * 13.5));
        const scale = Math.max(0.72, 1 - Math.min(absD, 3.2) * 0.11);
        const opacity = absD > 3.35 ? 0 : Math.max(0, 1 - absD * 0.28);
        const isCenter = absD < 0.35;

        el.style.transform = `translate(-50%, -50%) translateX(${tx.toFixed(2)}%) translateZ(${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(50 - absD * 10));
        el.style.visibility = hidden ? 'hidden' : 'visible';
        el.style.pointerEvents = hidden ? 'none' : 'auto';
        el.dataset.active = isCenter ? 'true' : 'false';
        el.dataset.side = isCenter ? 'false' : 'true';
      }

      if (total > 0) {
        const roundedSlot = Math.round(wrapMod(pos, ringLength)) % ringLength;
        const logical = roundedSlot % total;
        if (logical !== lastActiveLogicalRef.current) {
          lastActiveLogicalRef.current = logical;
          setActiveLogicalIndex(logical);
        }
      }
    },
    [ringLength, total],
  );

  // Main seamless rAF loop for continuous glide + eased manual snap animations.
  useEffect(() => {
    if (ringLength === 0) return;

    // Position all cards immediately on mount so there is never an unpositioned flash.
    applyTransforms(posRef.current);

    if (!isLoopable) return;

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const snap = snapRef.current;
      if (snap) {
        const t = Math.min(1, (now - snap.startTime) / snap.duration);
        const nextPos = snap.startPos + (snap.targetPos - snap.startPos) * easeOutCubic(t);
        posRef.current = wrapMod(nextPos, ringLength);
        if (t >= 1) {
          posRef.current = wrapMod(snap.targetPos, ringLength);
          snapRef.current = null;
          resumeAtRef.current = now + 900;
        }
      } else if (
        !draggingRef.current &&
        !hoverPausedRef.current &&
        !focusPausedRef.current &&
        !userPausedRef.current &&
        !reduceMotionRef.current &&
        !document.hidden &&
        now >= resumeAtRef.current
      ) {
        posRef.current = wrapMod(posRef.current + AUTO_SPEED_CARDS_PER_SEC * dt, ringLength);
      }

      applyTransforms(posRef.current);
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [applyTransforms, isLoopable, ringLength]);

  const animateToRelative = useCallback((targetPos: number, duration = SNAP_DURATION_MS) => {
    if (reduceMotionRef.current) {
      snapRef.current = null;
      posRef.current = wrapMod(targetPos, ringLength);
      applyTransforms(posRef.current);
      return;
    }
    snapRef.current = {
      startPos: posRef.current,
      targetPos,
      startTime: performance.now(),
      duration,
    };
  }, [applyTransforms, ringLength]);

  const goStep = useCallback(
    (delta: number) => {
      if (!isLoopable) return;
      const base = snapRef.current ? Math.round(snapRef.current.targetPos) : Math.round(posRef.current);
      animateToRelative(base + delta);
    },
    [animateToRelative, isLoopable],
  );

  const goToLogical = useCallback(
    (logicalIndex: number) => {
      if (!isLoopable) return;
      const current = posRef.current;
      // Pick the nearest copy of `logicalIndex` along the circular ring so travel is always shortest.
      let bestTarget = current;
      let bestDist = Infinity;
      for (let slot = logicalIndex; slot < ringLength; slot += total) {
        let d = wrapMod(slot - current, ringLength);
        if (d > ringLength / 2) d -= ringLength;
        if (Math.abs(d) < Math.abs(bestDist)) {
          bestDist = d;
          bestTarget = current + d;
        }
      }
      animateToRelative(bestTarget);
    },
    [animateToRelative, isLoopable, ringLength, total],
  );

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!isLoopable || e.button !== 0) return;
    pointerIdRef.current = e.pointerId;
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    startPosRef.current = posRef.current;
    lastMoveXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    velocityRef.current = 0;
    axisLockRef.current = null;
    didDragRef.current = false;
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return;

    const dx = e.clientX - startXRef.current;
    const dy = e.clientY - startYRef.current;

    if (axisLockRef.current === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      axisLockRef.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      if (axisLockRef.current === 'x') {
        draggingRef.current = true;
        snapRef.current = null;
        setIsDragging(true);
        stageRef.current?.setPointerCapture(e.pointerId);
      } else {
        pointerIdRef.current = null;
        return;
      }
    }

    if (axisLockRef.current === 'x') {
      didDragRef.current = Math.abs(dx) > 8;
      const now = performance.now();
      const dtMs = Math.max(8, now - lastMoveTimeRef.current);
      velocityRef.current = (e.clientX - lastMoveXRef.current) / dtMs;
      lastMoveXRef.current = e.clientX;
      lastMoveTimeRef.current = now;

      posRef.current = wrapMod(startPosRef.current - dx / DRAG_STEP_PX, ringLength);
      applyTransforms(posRef.current);
    }
  };

  const finishDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return;

    if (axisLockRef.current === 'x') {
      // Gently apply release velocity for a tactile flick without overshooting wildly.
      const momentumCards = Math.max(-0.85, Math.min(0.85, -velocityRef.current * 0.42));
      const nearest = Math.round(posRef.current + momentumCards);
      animateToRelative(nearest, 480);

      if (stageRef.current?.hasPointerCapture(e.pointerId)) {
        stageRef.current.releasePointerCapture(e.pointerId);
      }
    }

    pointerIdRef.current = null;
    axisLockRef.current = null;
    draggingRef.current = false;
    setIsDragging(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goStep(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goStep(1);
    } else if (e.key === ' ' || e.key === 'Spacebar') {
      if ((e.target as HTMLElement)?.tagName === 'BUTTON' || (e.target as HTMLElement)?.tagName === 'A') {
        return;
      }
      e.preventDefault();
      setUserPaused((p) => !p);
    }
  };

  const handleSlideClickCapture = (e: MouseEvent<HTMLDivElement>, slotIndex: number) => {
    if (didDragRef.current) {
      e.preventDefault();
      e.stopPropagation();
      didDragRef.current = false;
      return;
    }

    // Check live distance from center so clicking any side card smoothly centers it first.
    let d = wrapMod(slotIndex - posRef.current, ringLength);
    if (d > ringLength / 2) d -= ringLength;

    if (Math.abs(d) >= 0.35) {
      e.preventDefault();
      e.stopPropagation();
      animateToRelative(posRef.current + d);
    }
  };

  if (total === 0) {
    return (
      <div className="event-grid__empty">
        <p className="event-grid__empty-title">{emptyTitle}</p>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  const safeActive = Math.min(activeLogicalIndex, total - 1);

  return (
    <div
      className={`event-carousel ${isDragging ? 'event-carousel--dragging' : ''}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="FiSOC flagship events"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => {
        hoverPausedRef.current = true;
      }}
      onMouseLeave={() => {
        hoverPausedRef.current = false;
      }}
      onFocusCapture={() => {
        focusPausedRef.current = true;
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          focusPausedRef.current = false;
        }
      }}
    >
      <div className="event-carousel__viewport">
        {isLoopable && (
          <button
            type="button"
            className="event-carousel__arrow event-carousel__arrow--prev"
            aria-label="Previous event"
            onClick={() => goStep(-1)}
          >
            <ChevronLeft size={19} strokeWidth={1.6} aria-hidden="true" />
          </button>
        )}

        <div
          ref={stageRef}
          className="event-carousel__stage"
          onDragStart={(e: DragEvent<HTMLDivElement>) => e.preventDefault()}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          <div className="event-carousel__track">
            {virtualSlides.map((slide) => (
              <div
                key={slide.key}
                ref={(el) => {
                  slideRefs.current[slide.slotIndex] = el;
                }}
                className="event-carousel__slide"
                data-active="false"
                data-side="true"
                onClickCapture={(e) => handleSlideClickCapture(e, slide.slotIndex)}
              >
                <div className="event-carousel__card-shell">
                  <EventCard event={slide.event} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {isLoopable && (
          <button
            type="button"
            className="event-carousel__arrow event-carousel__arrow--next"
            aria-label="Next event"
            onClick={() => goStep(1)}
          >
            <ChevronRight size={19} strokeWidth={1.6} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Tasteful editorial footer: counter, hairline pips, pause/play & mobile arrows */}
      <div className="event-carousel__footer">
        {isLoopable && (
          <button
            type="button"
            className="event-carousel__arrow event-carousel__arrow--mobile"
            aria-label="Previous event"
            onClick={() => goStep(-1)}
          >
            <ChevronLeft size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
        )}

        <div className="event-carousel__meta">
          <div className="event-carousel__counter-row">
            <p className="event-carousel__counter tabular-nums" aria-live="polite">
              <span className="event-carousel__counter-current">
                {formatIndex(safeActive + 1)}
              </span>
              <span className="event-carousel__counter-sep">/</span>
              <span className="event-carousel__counter-total">{formatIndex(total)}</span>
            </p>

            {isLoopable && (
              <button
                type="button"
                className="event-carousel__playback"
                aria-label={userPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
                aria-pressed={userPaused}
                onClick={() => setUserPaused((p) => !p)}
              >
                {userPaused ? (
                  <Play size={11} fill="currentColor" aria-hidden="true" />
                ) : (
                  <Pause size={11} fill="currentColor" aria-hidden="true" />
                )}
              </button>
            )}
          </div>

          {isLoopable && (
            <div className="event-carousel__dots" role="tablist" aria-label="Select event card">
              {events.map((event, index) => (
                <button
                  key={event.id}
                  type="button"
                  role="tab"
                  aria-selected={index === safeActive}
                  aria-label={`Show ${event.title}`}
                  className={`event-carousel__dot ${
                    index === safeActive ? 'event-carousel__dot--active' : ''
                  }`}
                  onClick={() => goToLogical(index)}
                />
              ))}
            </div>
          )}
        </div>

        {isLoopable && (
          <button
            type="button"
            className="event-carousel__arrow event-carousel__arrow--mobile"
            aria-label="Next event"
            onClick={() => goStep(1)}
          >
            <ChevronRight size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

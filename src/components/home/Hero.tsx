import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { CLUB_INFO } from '../../data/events';
import { heroStagger, LUXURY_EASE } from '../../lib/motion';
import { useEventsTransition } from '../transitions/eventsTransition';
import { Button } from '../ui/Button';
import { GuillocheRing, PokerChipEmblem, VintageDie } from '../ui/CasinoMotifs';
import { SuitGlyph } from '../ui/SuitGlyph';
import { WaxSeal } from '../ui/WaxSeal';
import { HeroAceCardBack } from './PlayingCardArtwork';
import './Hero.css';

const INVITATION_SESSION_KEY = 'fisoc_arena_invitation_dismissed';

const DUST_MOTES = [
  { id: 'd1', left: '54%', bottom: '28%', size: 3, delay: '0s', duration: '11s' },
  { id: 'd2', left: '68%', bottom: '22%', size: 2.5, delay: '-3.5s', duration: '13s' },
  { id: 'd3', left: '78%', bottom: '34%', size: 3, delay: '-6s', duration: '12s' },
  { id: 'd4', left: '62%', bottom: '46%', size: 2, delay: '-2s', duration: '14s' },
  { id: 'd5', left: '86%', bottom: '48%', size: 2.5, delay: '-8s', duration: '15s' },
  { id: 'd6', left: '48%', bottom: '18%', size: 2, delay: '-4.5s', duration: '12.5s' },
] as const;

function shouldStartImmediately(): boolean {
  try {
    if (window.sessionStorage.getItem(INVITATION_SESSION_KEY) === 'true') {
      return true;
    }
  } catch {
    // Ignore restricted storage access.
  }
  return false;
}

const CAMERA_EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const [arenaEntered, setArenaEntered] = useState<boolean>(() => shouldStartImmediately());
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const tableauRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const reduceMotionRef = useRef(false);
  const { triggerEventsTransition } = useEventsTransition();

  // Respect user's reduced-motion preference dynamically.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      reduceMotionRef.current = mq.matches;
      setPrefersReducedMotion(mq.matches);
      if (mq.matches && tableauRef.current) {
        tableauRef.current.style.setProperty('--tilt-x', '0');
        tableauRef.current.style.setProperty('--tilt-y', '0');
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Wait for the Phase 2 invitation exit event on first-time session entry,
  // or start immediately if no invitation overlay is mounted.
  useEffect(() => {
    if (arenaEntered) return;

    const handleEnter = () => setArenaEntered(true);
    window.addEventListener('fisoc:arena-enter', handleEnter, { once: true });

    const fallbackId = window.setTimeout(() => {
      if (!document.querySelector('.fi-inv')) {
        setArenaEntered(true);
      }
    }, 120);

    return () => {
      window.removeEventListener('fisoc:arena-enter', handleEnter);
      window.clearTimeout(fallbackId);
    };
  }, [arenaEntered]);

  const commitTilt = useCallback(() => {
    rafRef.current = null;
    const el = tableauRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', targetTiltRef.current.x.toFixed(3));
    el.style.setProperty('--tilt-y', targetTiltRef.current.y.toFixed(3));
  }, []);

  const handleTableauPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (reduceMotionRef.current || e.pointerType !== 'mouse') return;
      const el = tableauRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      targetTiltRef.current.x = nx;
      targetTiltRef.current.y = ny;
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(commitTilt);
      }
    },
    [commitTilt],
  );

  const handleTableauPointerLeave = useCallback(() => {
    targetTiltRef.current.x = 0;
    targetTiltRef.current.y = 0;
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(commitTilt);
    }
  }, [commitTilt]);

  const scrollToEvents = useCallback(() => {
    document.getElementById('events')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const textReady = arenaEntered || prefersReducedMotion;

  return (
    <section
      id="home"
      className="hero"
      aria-label="FiSOC Casino Arena Introduction"
    >
      {/* Background cinematic salon camera rig */}
      <div className="hero__viewport" aria-hidden="true">
        <motion.div
          className="hero__camera"
          initial={
            prefersReducedMotion
              ? { scale: 1.02, y: 0, rotateX: 0 }
              : { scale: 1.13, y: 16, rotateX: 3.2 }
          }
          animate={
            prefersReducedMotion
              ? { scale: 1.02, y: 0, rotateX: 0 }
              : arenaEntered
                ? { scale: 1.02, y: 0, rotateX: 0 }
                : { scale: 1.13, y: 16, rotateX: 3.2 }
          }
          transition={{
            duration: prefersReducedMotion ? 0.01 : 2.8,
            ease: CAMERA_EASE,
          }}
          style={{
            transformOrigin: '62% 72%',
          }}
        >
          <div
            className="hero__bg-image"
            style={{
              background:
                'radial-gradient(ellipse at 72% 28%, rgba(198, 165, 106, 0.16), transparent 38%), radial-gradient(ellipse at 62% 62%, rgba(111, 23, 27, 0.22), transparent 54%), #160e0e',
            }}
          />
          <div className="hero__spotlight" />
        </motion.div>

        {!prefersReducedMotion && (
          <div className="hero__motes">
            {DUST_MOTES.map((mote) => (
              <span
                key={mote.id}
                className="hero__mote"
                style={{
                  left: mote.left,
                  bottom: mote.bottom,
                  width: mote.size,
                  height: mote.size,
                  animationDelay: mote.delay,
                  animationDuration: mote.duration,
                }}
              />
            ))}
          </div>
        )}

        <div className="hero__scrim" />
        <div className="grain-overlay hero__grain" />
      </div>

      {/* Main foreground arena composition */}
      <div className="container hero__container">
        <div className="hero__content">
          <motion.p
            className="eyebrow hero__eyebrow"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
            animate={textReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.72,
              delay: prefersReducedMotion ? 0 : 0.3,
              ease: LUXURY_EASE,
            }}
          >
            <SuitGlyph suit="spade" size={12} />
            <span>WELCOME TO THE FISOC ARENA</span>
          </motion.p>

          <motion.h1
            className="hero__headline"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
            animate={textReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.85,
              delay: prefersReducedMotion ? 0 : 0.48,
              ease: LUXURY_EASE,
            }}
          >
            THE HOUSE IS
            <br />
            <em>OPEN.</em>
          </motion.h1>

          <motion.p
            className="hero__sub"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
            animate={textReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.76,
              delay: prefersReducedMotion ? 0 : 0.68,
              ease: LUXURY_EASE,
            }}
          >
            Where strategy meets opportunity, and every move has a story.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
            animate={textReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.74,
              delay: prefersReducedMotion ? 0 : 0.88,
              ease: LUXURY_EASE,
            }}
          >
            <Button
              variant="primary"
              size="lg"
              onClick={triggerEventsTransition}
            >
              <span>EXPLORE THE ARENA</span>
              <ArrowRight size={17} className="hero__cta-arrow" aria-hidden="true" />
            </Button>

            <p className="hero__microcopy">
              <span className="hero__micro-pip" aria-hidden="true" />
              <span>SIX EVENTS. ENDLESS POSSIBILITIES.</span>
            </p>
          </motion.div>
        </div>

        {/* Preserved original two-card Casino Royale tableau */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.94, y: prefersReducedMotion ? 0 : 18 }}
          animate={
            textReady
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.94, y: 18 }
          }
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.85, ease: LUXURY_EASE, delay: prefersReducedMotion ? 0 : 0.25 }}
          onPointerMove={handleTableauPointerMove}
          onPointerLeave={handleTableauPointerLeave}
          aria-hidden="true"
        >
          <div className="hero__tableau" ref={tableauRef}>
            <GuillocheRing size={390} tone="gold" className="hero__guilloche" />

            {/* Rear Ivory House Ledger Card — independent gentle float, parallax & lighting */}
            <div className="hero-card-slot hero-card-slot--back">
              <div className="hero-card-shadow hero-card-shadow--back" />
              <div className="hero-card-float hero-card-float--back">
                <div className="hero-card-tilt hero-card-tilt--back">
                  <div className="hero-card hero-card--back">
                    <div className="hero-card__inner">
                      <div className="hero-card__corner">
                        <span>K</span>
                        <SuitGlyph suit="diamond" size={14} />
                      </div>
                      <div className="hero-card__center">
                        <span className="hero-card__mono">House Ledger</span>
                        <svg viewBox="0 0 140 60" className="hero-card__chart" fill="none">
                          <path
                            d="M6 48 L30 40 L52 44 L76 24 L100 30 L134 10"
                            stroke="var(--color-oxblood)"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M6 48 L30 40 L52 44 L76 24 L100 30 L134 10 L134 54 L6 54 Z"
                            fill="rgba(111,23,27,0.14)"
                          />
                          <circle cx="134" cy="10" r="3.5" fill="var(--color-wine)" />
                        </svg>
                        <SuitGlyph suit="diamond" size={26} />
                      </div>
                      <div className="hero-card__corner hero-card__corner--bottom">
                        <span>K</span>
                        <SuitGlyph suit="diamond" size={14} />
                      </div>
                    </div>
                    <span className="hero-card__lighting hero-card__lighting--ledger" />
                  </div>
                </div>
              </div>
            </div>

            {/* Front Burgundy Ace of Spades Card — float, mouse tilt, occasional 3D vertical flip */}
            <div className="hero-card-slot hero-card-slot--front">
              <div className="hero-card-shadow hero-card-shadow--front" />
              <div className="hero-card-float hero-card-float--front">
                <div className="hero-card-tilt hero-card-tilt--front">
                  <div className="hero-card-flipper">
                    <div className="hero-card__edge hero-card__edge--mid" />
                    <div className="hero-card__edge hero-card__edge--rim" />

                    {/* Original Front Face */}
                    <div className="hero-card hero-card--front hero-card__plane hero-card__plane--front">
                      <div className="hero-card__inner">
                        <div className="hero-card__corner">
                          <span>A</span>
                          <SuitGlyph suit="spade" size={14} />
                        </div>
                        <div className="hero-card__center">
                          <SuitGlyph suit="spade" size={58} />
                          <span className="hero-card__mono">FiSOC Royale</span>
                        </div>
                        <div className="hero-card__corner hero-card__corner--bottom">
                          <span>A</span>
                          <SuitGlyph suit="spade" size={14} />
                        </div>
                      </div>
                      <span className="hero-card__lighting hero-card__lighting--ace" />
                    </div>

                    {/* Bespoke Vintage Burgundy-and-Gold Reverse */}
                    <div className="hero-card__plane hero-card__plane--back">
                      <HeroAceCardBack />
                      <span className="hero-card__lighting hero-card__lighting--back" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Embossed Wax Seal Stamp */}
            <div className="hero-seal">
              <WaxSeal variant="gold" size="sm" monogram="FS" tilt={9} />
            </div>

            {/* Scalloped Poker Chip Medallion */}
            <div className="hero-chip-wrap">
              <PokerChipEmblem
                size={118}
                variant="oxblood"
                label="FiSOC"
                sublabel="Club"
                suit="spade"
                className="hero-chip-emblem"
              />
            </div>

            {/* Beveled Ivory Die */}
            <div className="hero-die-wrap">
              <VintageDie value={5} size={58} variant="ivory" rotate={18} className="hero-die-prop" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle bottom hairline border & scroll cue into existing #events section */}
      <div className="hero__footer">
        <div className="container hero__footer-inner">
          <span className="hero__footer-rule" aria-hidden="true" />
          <button
            type="button"
            className="hero__scroll-cue"
            onClick={scrollToEvents}
            aria-label="Scroll to flagship events section"
          >
            <span>Enter the Tables</span>
            <span className="hero__scroll-line" aria-hidden="true" />
          </button>
          <span className="hero__footer-rule" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

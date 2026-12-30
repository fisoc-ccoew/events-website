import { useCallback, useEffect, useRef } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { CLUB_INFO } from '../../data/events';
import { heroStagger, LUXURY_EASE } from '../../lib/motion';
import { useEventsTransition } from '../transitions/eventsTransition';
import { Button } from '../ui/Button';
import { GuillocheRing, PokerChipEmblem, VintageDie } from '../ui/CasinoMotifs';
import { SuitGlyph } from '../ui/SuitGlyph';
import { WaxSeal } from '../ui/WaxSeal';
import { HeroAmbientCards } from './HeroAmbientCards';
import { HeroAceCardBack } from './PlayingCardArtwork';
import './Hero.css';

const PILLARS = [
  'Strategy',
  'Capital Markets',
  'Risk & Probability',
  'Policy Debates',
  'High-Stakes Play',
];

export function Hero() {
  const tableauRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const reduceMotionRef = useRef(false);
  const { triggerEventsTransition } = useEventsTransition();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduceMotionRef.current = mq.matches;
    const handleChange = (e: MediaQueryListEvent) => {
      reduceMotionRef.current = e.matches;
      if (e.matches && tableauRef.current) {
        tableauRef.current.style.setProperty('--tilt-x', '0');
        tableauRef.current.style.setProperty('--tilt-y', '0');
      }
    };
    mq.addEventListener('change', handleChange);
    return () => {
      mq.removeEventListener('change', handleChange);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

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

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="grain-overlay" aria-hidden="true" />
      <div className="hero__backdrop-grid" aria-hidden="true" />
      <div className="hero__halo" aria-hidden="true" />
      <HeroAmbientCards />

      <div className="container hero__container">
        <motion.div
          className="hero__content"
          variants={heroStagger.container}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={heroStagger.item} className="eyebrow hero__eyebrow">
            <SuitGlyph suit="spade" size={13} />
            <span>
              {CLUB_INFO.shortName} &middot; {CLUB_INFO.fullName}
            </span>
          </motion.p>

          <motion.h1 variants={heroStagger.item} className="hero__headline">
            Where Capital Meets <em>High Stakes</em>
          </motion.h1>

          <motion.p variants={heroStagger.item} className="hero__sub">
            The official flagship events arena of {CLUB_INFO.shortName}, {CLUB_INFO.college}. Step
            into a curated house of trading simulations, strategy cases, policy conclaves, and
            calculated competition.
          </motion.p>

          <motion.div variants={heroStagger.item} className="hero__actions">
            <Button
              variant="primary"
              size="lg"
              onClick={triggerEventsTransition}
            >
              <span>Explore Events</span>
              <ArrowDownRight size={18} />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => scrollToSection('about')}
            >
              About FiSOC
            </Button>
          </motion.div>

          <motion.div variants={heroStagger.item} className="hero__ledger tabular-nums">
            <div>
              <p className="hero__ledger-value">06</p>
              <p className="hero__ledger-label">Flagship Tables</p>
            </div>
            <div>
              <p className="hero__ledger-value">CCOEW</p>
              <p className="hero__ledger-label">Pune Chapter</p>
            </div>
            <div>
              <p className="hero__ledger-value">TBA</p>
              <p className="hero__ledger-label">Edition Dates</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE, delay: 0.16 }}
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

      <div className="hero__strip" aria-hidden="true">
        <div className="container hero__strip-inner">
          {PILLARS.map((label, index) => (
            <span key={label} className="hero__strip-item">
              <SuitGlyph
                suit={(['spade', 'diamond', 'club', 'heart', 'spade'] as const)[index]}
                size={11}
              />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

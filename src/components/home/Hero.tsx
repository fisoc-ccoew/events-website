import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { CLUB_INFO } from '../../data/events';
import { heroStagger, LUXURY_EASE } from '../../lib/motion';
import { Button } from '../ui/Button';
import { GuillocheRing, PokerChipEmblem, VintageDie } from '../ui/CasinoMotifs';
import { SuitGlyph } from '../ui/SuitGlyph';
import { WaxSeal } from '../ui/WaxSeal';
import { HeroAmbientCards } from './HeroAmbientCards';
import './Hero.css';

const PILLARS = [
  'Strategy',
  'Capital Markets',
  'Risk & Probability',
  'Policy Debates',
  'High-Stakes Play',
];

export function Hero() {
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
              onClick={() => scrollToSection('events')}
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
          aria-hidden="true"
        >
          <div className="hero__tableau">
            <GuillocheRing size={390} tone="gold" className="hero__guilloche" />

            {/* Back Parchment Card */}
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
            </div>

            {/* Front Oxblood Card */}
            <div className="hero-card hero-card--front">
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

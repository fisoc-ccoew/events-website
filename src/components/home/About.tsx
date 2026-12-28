import { motion } from 'motion/react';
import { BookOpen, Compass, Landmark, TrendingUp } from 'lucide-react';
import { CLUB_INFO, EVENTS } from '../../data/events';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { LUXURY_EASE, revealItem, staggerContainer, VIEWPORT_ONCE } from '../../lib/motion';
import { CardFrame } from '../ui/CardFrame';
import { SectionHeading } from '../ui/SectionHeading';
import { WaxSeal } from '../ui/WaxSeal';
import './About.css';

const WHAT_WE_DO = [
  {
    title: 'Market Simulations',
    desc: 'Resource trading floors and auction rounds that test valuation, timing, and composure.',
    Icon: TrendingUp,
  },
  {
    title: 'Strategy & Games',
    desc: 'Capital-allocation challenges and interactive formats from Monopoly to tabletop rounds.',
    Icon: Compass,
  },
  {
    title: 'Policy & Literacy',
    desc: 'Debates and awareness sessions on budgeting, markets, and finance/economics careers.',
    Icon: Landmark,
  },
  {
    title: 'Workshops & Research',
    desc: 'Hands-on technical tracks, newsletters, and guides linking engineering with DeFi.',
    Icon: BookOpen,
  },
];

const TOTAL_PARTICIPANTS = 0;

const HIGHLIGHTS = [
  { value: String(EVENTS.length).padStart(2, '0'), label: 'Flagship Lineup Slots' },
  { value: String(TOTAL_PARTICIPANTS), label: 'Total Participants' },
  { value: 'The Code Club', label: 'FinCode Hackathon Partner' },
];

export function About() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" className="about surface-parchment section-pad" aria-labelledby="about-heading">
      <div className="grain-overlay" aria-hidden="true" />
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="about__layout">
          <div>
            <SectionHeading
              id="about-heading"
              eyebrow={`About ${CLUB_INFO.shortName}`}
              title="The House of Financial Curiosity"
              suit="club"
            />
            <p className="about__lead">
              FiSOC is the Finance and Economics Club of MKSSS&apos;s Cummins College of Engineering
              for Women, Pune — a student-led community for sharing ideas around money as a life
              skill, personal finance, and budgeting.
            </p>
            <p className="about__body">
              Members explore finance and economics careers, internships, and how decentralized
              finance intersects with engineering — complementing CCOEW&apos;s mission to advance
              financial independence among women.
            </p>
            <p className="about__body">
              Each edition pairs structured learning with high-pressure decision tables so students
              build practical judgment rather than memorizing theory.
            </p>
            <div className="about__notice">
              <span className="about__notice-text">
                Founder: Snigdha Srivastava · Faculty Coordinator: Prof. Parag Chaware
              </span>
            </div>
          </div>

          <motion.div
            className="about__cards"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            <motion.div variants={revealItem}>
              <CardFrame variant="parchment" padding="md" interactive as="article" className="about-bond-frame">
                <div className="about-bond__top">
                  <span className="about-bond__label">Our Mission</span>
                  <WaxSeal variant="oxblood" size="sm" suit="spade" tilt={-6} />
                </div>
                <h3 className="about-bond__title">Demystify Finance Through Practice</h3>
                <p className="about-bond__text">
                  Build disciplined budgeting, market awareness, and collaborative problem-solving
                  through seminars, debates, and simulations.
                </p>
              </CardFrame>
            </motion.div>

            <motion.div variants={revealItem}>
              <CardFrame variant="parchment" padding="md" interactive as="article" className="about-bond-frame">
                <div className="about-bond__top">
                  <span className="about-bond__label">Our Vision</span>
                  <WaxSeal variant="gold" size="sm" suit="diamond" tilt={5} />
                </div>
                <h3 className="about-bond__title">Shape Confident Women Leaders in Finance</h3>
                <p className="about-bond__text">
                  Equip CCOEW engineers to navigate markets, economics, and emerging financial
                  systems with clarity and integrity.
                </p>
              </CardFrame>
            </motion.div>
          </motion.div>
        </div>

        <div className="about__pillars">
          <h3 className="about__pillars-heading">What The Club Does</h3>
          <motion.div
            className="about__pillars-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            {WHAT_WE_DO.map(({ title, desc, Icon }) => (
              <motion.article
                key={title}
                className="about-pillar"
                variants={revealItem}
                transition={{ duration: 0.48, ease: LUXURY_EASE }}
              >
                <div className="about-pillar__icon" aria-hidden="true">
                  <Icon size={19} />
                </div>
                <h4 className="about-pillar__title">{title}</h4>
                <p className="about-pillar__desc">{desc}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>

        <div className="about__highlights tabular-nums" aria-label="Club highlights">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="about-highlight">
              <p className="about-highlight__value">{item.value}</p>
              <p className="about-highlight__label">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

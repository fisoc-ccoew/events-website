import { motion } from 'motion/react';
import { BookOpen, Compass, Landmark, TrendingUp } from 'lucide-react';
import { CLUB_INFO } from '../../data/events';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { LUXURY_EASE, revealItem, staggerContainer, VIEWPORT_ONCE } from '../../lib/motion';
import { CardFrame } from '../ui/CardFrame';
import { SectionHeading } from '../ui/SectionHeading';
import { WaxSeal } from '../ui/WaxSeal';
import './About.css';

const WHAT_WE_DO = [
  {
    title: 'Market Simulations',
    desc: 'Hands-on trading floors and risk games designed to build sharp instinct under shifting conditions.',
    Icon: TrendingUp,
  },
  {
    title: 'Case & Strategy',
    desc: 'Structured problem-solving rounds blending corporate finance, valuation, and boardroom storytelling.',
    Icon: Compass,
  },
  {
    title: 'Policy & Economics',
    desc: 'Debates, macroeconomic conclaves, and real-world policy discussions on current financial affairs.',
    Icon: Landmark,
  },
  {
    title: 'Literacy & Workshops',
    desc: 'Peer-led sessions, guest talks, and starter guides making financial concepts accessible to every student.',
    Icon: BookOpen,
  },
];

const HIGHLIGHTS = [
  { value: '06', label: 'Flagship Event Slots (Sample)' },
  { value: 'TBA', label: 'Total Participants (Update)' },
  { value: 'TBA', label: 'Partner & Sponsor Count (Update)' },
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
              {CLUB_INFO.shortName} is the Finance and Economics Club of {CLUB_INFO.college} — a
              student-run community built for analytical thinkers, strategists, and aspiring
              decision-makers.
            </p>
            <p className="about__body">
              Placeholder Club Overview: Replace this paragraph with the club&apos;s official
              history, founding year, and signature annual initiatives. Keep the tone sharp,
              welcoming, and reflective of how FiSOC brings finance, economics, and practical
              strategy alive on campus.
            </p>
            <p className="about__body">
              From first-time explorers learning how markets move to seasoned competitors testing
              their composure at the final table, FiSOC turns textbook theory into high-energy
              experiences worth remembering.
            </p>
            <div className="about__notice">
              <span className="placeholder-tag">Editable Copy</span>
              <span className="about__notice-text">
                Update club copy &amp; official figures in src/components/home/About.tsx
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
                  Placeholder Mission Statement: Cultivate practical financial literacy, economic
                  awareness, and disciplined risk-taking through engaging competitions, simulations,
                  and collaborative learning.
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
                  Placeholder Vision Statement: Build a lasting platform at CCOEW Pune that
                  prepares students to lead in markets, consulting, economics, and entrepreneurship
                  with clarity and integrity.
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

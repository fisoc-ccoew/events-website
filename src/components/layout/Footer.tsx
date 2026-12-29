import { useState } from 'react';
import type { MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { CLUB_INFO } from '../../data/events';
import { useEventsTransition } from '../transitions/eventsTransition';
import { LedgerDivider } from '../ui/CasinoMotifs';
import { SuitGlyph } from '../ui/SuitGlyph';
import { WaxSeal } from '../ui/WaxSeal';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <line x1="8" y1="11" x2="8" y2="16" />
      <line x1="8" y1="8" x2="8" y2="8.01" />
      <path d="M12 16v-5m0 2c0-1.5 1-2.5 2.5-2.5S17 11.5 17 13v3" />
    </svg>
  );
}

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const { triggerEventsTransition } = useEventsTransition();
  const [notice, setNotice] = useState<string | null>(null);

  const goToSection = (sectionId: string) => {
    if (location.pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate(`/#${sectionId}`);
  };

  const handleEventsClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    triggerEventsTransition();
  };

  const handlePlaceholderSocial = (platform: string) => {
    setNotice(`${platform} link placeholder — add the official URL in src/data/events.ts.`);
  };

  return (
    <footer id="contact" className="footer">
      <div className="grain-overlay" aria-hidden="true" />
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__brand-row">
              <WaxSeal
                variant="oxblood"
                size="sm"
                suit="spade"
                tilt={-4}
                interactive
              />
              <div>
                <p className="footer__title">{CLUB_INFO.shortName}</p>
                <p className="footer__subtitle">Finance &amp; Economics Club</p>
              </div>
            </div>
            <p className="footer__bio">
              Official events platform for {CLUB_INFO.shortName} at {CLUB_INFO.college}. Designed as
              a reusable, modular foundation for annual flagship competitions.
            </p>
            <span className="placeholder-tag">Contact Details Pending</span>
          </div>

          <div>
            <h3 className="footer__heading">Quick Navigation</h3>
            <ul className="footer__list">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About FiSOC', id: 'about' },
                { label: 'Gallery', id: 'gallery' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    className="footer__link"
                    onClick={(e) => {
                      e.preventDefault();
                      goToSection(item.id);
                    }}
                  >
                    <SuitGlyph suit="diamond" size={10} />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <Link to="/events" className="footer__link" onClick={handleEventsClick}>
                  <SuitGlyph suit="diamond" size={10} />
                  <span>Events</span>
                </Link>
              </li>
              <li>
                <Link to="/events" className="footer__link" onClick={handleEventsClick}>
                  <SuitGlyph suit="diamond" size={10} />
                  <span>All Events Directory</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Contact (Placeholders)</h3>
            <ul className="footer__list">
              <li className="footer__contact-item">
                <Mail size={16} className="footer__contact-icon" aria-hidden="true" />
                <span>{CLUB_INFO.contactEmail}</span>
              </li>
              <li className="footer__contact-item">
                <Phone size={16} className="footer__contact-icon" aria-hidden="true" />
                <span>{CLUB_INFO.contactPhone}</span>
              </li>
              <li className="footer__contact-item">
                <MapPin size={16} className="footer__contact-icon" aria-hidden="true" />
                <span>{CLUB_INFO.officeLocation}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Connect</h3>
            <div className="footer__socials">
              {[
                { label: 'Instagram', url: CLUB_INFO.instagramUrl, Icon: InstagramIcon },
                { label: 'LinkedIn', url: CLUB_INFO.linkedinUrl, Icon: LinkedInIcon },
                { label: 'Club Website', url: CLUB_INFO.websiteUrl, Icon: Globe },
              ].map(({ label, url, Icon }) =>
                url ? (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__social-btn"
                  >
                    <span className="footer__social-label">
                      <Icon size={15} />
                      {label}
                    </span>
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <button
                    key={label}
                    type="button"
                    className="footer__social-btn"
                    onClick={() => handlePlaceholderSocial(label)}
                  >
                    <span className="footer__social-label">
                      <Icon size={15} />
                      {label} (TBA)
                    </span>
                    <ArrowUpRight size={14} />
                  </button>
                ),
              )}
            </div>
            {notice && (
              <p className="footer__social-feedback" role="status" aria-live="polite">
                {notice}
              </p>
            )}
          </div>
        </div>

        <div className="footer__seam">
          <LedgerDivider suit="spade" tone="gold" />
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {CURRENT_YEAR} {CLUB_INFO.shortName} — {CLUB_INFO.college}. All rights reserved.
          </p>
          <p className="footer__motto">
            <SuitGlyph suit="spade" size={11} />
            <span>Strategy</span>
            <span>&middot;</span>
            <span>Risk</span>
            <span>&middot;</span>
            <span>Excellence</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

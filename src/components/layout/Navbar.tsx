import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { CLUB_INFO } from '../../data/events';
import { drawerPanel, modalBackdrop } from '../../lib/motion';
import { useEventsTransition } from '../transitions/eventsTransition';
import { Button } from '../ui/Button';
import { SuitGlyph } from '../ui/SuitGlyph';
import './Navbar.css';

interface NavItem {
  label: string;
  sectionId?: string;
  to?: string;
  useSlotTransition?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', sectionId: 'home' },
  { label: 'Events', to: '/events', useSlotTransition: true },
  { label: 'About', sectionId: 'about' },
  { label: 'Gallery', sectionId: 'gallery' },
  { label: 'Contact', sectionId: 'contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { triggerEventsTransition } = useEventsTransition();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const handleSectionNav = (sectionId: string) => {
    setMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigate(`/#${sectionId}`);
  };

  const handleEventsClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Allow browser native behavior for new-tab / modifier clicks.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMenuOpen(false);
    triggerEventsTransition();
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <Link
            to="/"
            className="navbar__brand"
            aria-label={`${CLUB_INFO.shortName} Home`}
            onClick={() => {
              setMenuOpen(false);
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <span className="navbar__mark" aria-hidden="true">
              <SuitGlyph suit="spade" size={20} />
            </span>
            <span className="navbar__brand-text">
              <span className="navbar__brand-name">{CLUB_INFO.shortName}</span>
              <span className="navbar__brand-sub">CCOEW Pune</span>
            </span>
          </Link>

          <nav className="navbar__nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) =>
              item.sectionId ? (
                <a
                  key={item.label}
                  href={`/#${item.sectionId}`}
                  className={`navbar__link ${
                    location.pathname === '/' && location.hash === `#${item.sectionId}`
                      ? 'navbar__link--active'
                      : ''
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSectionNav(item.sectionId!);
                  }}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to ?? '/'}
                  className={`navbar__link ${
                    location.pathname === item.to ? 'navbar__link--active' : ''
                  }`}
                  onClick={item.useSlotTransition ? handleEventsClick : undefined}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="navbar__actions">
            <Button
              to="/events"
              variant="primary"
              size="sm"
              className="navbar__desktop-cta"
              onClick={handleEventsClick}
            >
              Explore Events
            </Button>
            <button
              type="button"
              className="navbar__toggle"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="navbar__drawer-backdrop"
              aria-hidden="true"
              variants={modalBackdrop}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              id="mobile-navigation-drawer"
              className="navbar__drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              variants={drawerPanel}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="navbar__drawer-head">
                <span className="navbar__brand-name">{CLUB_INFO.shortName}</span>
                <button
                  type="button"
                  className="navbar__toggle navbar__toggle--visible"
                  aria-label="Close navigation menu"
                  onClick={() => setMenuOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="navbar__drawer-links" aria-label="Mobile links">
                {NAV_ITEMS.map((item) =>
                  item.sectionId ? (
                    <a
                      key={item.label}
                      href={`/#${item.sectionId}`}
                      className="navbar__drawer-link"
                      onClick={(e) => {
                        e.preventDefault();
                        handleSectionNav(item.sectionId!);
                      }}
                    >
                      <span>{item.label}</span>
                      <SuitGlyph suit="diamond" size={12} />
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      to={item.to ?? '/'}
                      className="navbar__drawer-link"
                      onClick={item.useSlotTransition ? handleEventsClick : () => setMenuOpen(false)}
                    >
                      <span>{item.label}</span>
                      <SuitGlyph suit="diamond" size={12} />
                    </Link>
                  ),
                )}
              </nav>

              <div className="navbar__drawer-footer">
                <Button
                  to="/events"
                  variant="primary"
                  fullWidth
                  onClick={handleEventsClick}
                >
                  Explore Events
                </Button>
                <p className="navbar__drawer-note">{CLUB_INFO.fullName}</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

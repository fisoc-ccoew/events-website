import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { EventsTransitionProvider } from '../transitions/EventsTransitionContext';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function RootLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
      const timer = window.setTimeout(scrollToTarget, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <MotionConfig reducedMotion="user">
      <EventsTransitionProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <Outlet />
        </main>
        <Footer />
      </EventsTransitionProvider>
    </MotionConfig>
  );
}

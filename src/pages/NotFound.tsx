import { Button } from '../components/ui/Button';
import { SuitGlyph } from '../components/ui/SuitGlyph';
import './NotFound.css';

interface NotFoundProps {
  title?: string;
  message?: string;
}

export function NotFound({
  title = 'The House Cannot Find That Page',
  message = 'The route you requested does not match any active FiSOC page or flagship event table.',
}: NotFoundProps) {
  return (
    <section className="not-found surface-oxblood">
      <div className="grain-overlay" aria-hidden="true" />
      <div className="container">
        <div className="not-found__card">
          <div style={{ display: 'inline-flex', color: 'var(--color-gold)' }}>
            <SuitGlyph suit="spade" size={28} />
          </div>
          <p className="not-found__code">404</p>
          <h1 className="not-found__title">{title}</h1>
          <p className="not-found__message">{message}</p>
          <div className="not-found__actions">
            <Button to="/" variant="primary">
              Return Home
            </Button>
            <Button to="/events" variant="secondary">
              Explore Events
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

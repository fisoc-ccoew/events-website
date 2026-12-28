import { Button } from '../components/ui/Button';
import { CardFrame } from '../components/ui/CardFrame';
import { WaxSeal } from '../components/ui/WaxSeal';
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
      <div className="container surface-content">
        <CardFrame variant="oxblood" padding="lg" className="not-found__frame">
          <div className="not-found__seal">
            <WaxSeal variant="gold" size="sm" suit="spade" tilt={-5} />
          </div>
          <p className="not-found__code tabular-nums">404</p>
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
        </CardFrame>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Clock, ExternalLink, Lock } from 'lucide-react';
import type { Event } from '../../types/event';
import { Button } from '../ui/Button';
import './RegistrationCTA.css';

interface RegistrationCTAProps {
  event: Event;
}

function isValidExternalUrl(url: string): boolean {
  const trimmed = url.trim();
  return trimmed.startsWith('https://') || trimmed.startsWith('http://');
}

export function RegistrationCTA({ event }: RegistrationCTAProps) {
  const [showNotice, setShowNotice] = useState(false);
  const hasLiveUrl = isValidExternalUrl(event.registrationUrl);

  if (event.registrationStatus === 'open' && hasLiveUrl) {
    return (
      <div className="reg-cta">
        <p className="reg-cta__eyebrow">Registrations Open</p>
        <h3 className="reg-cta__title">Claim Your Seat at the Table</h3>
        <p className="reg-cta__note">
          Registration is handled securely via our official external form. Complete your team
          details before the deadline.
        </p>
        <Button
          href={event.registrationUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          fullWidth
        >
          <span>Register Now</span>
          <ExternalLink size={16} />
        </Button>
      </div>
    );
  }

  if (event.registrationStatus === 'closed') {
    return (
      <div className="reg-cta">
        <p className="reg-cta__eyebrow">Status: Closed</p>
        <h3 className="reg-cta__title">Registrations Closed</h3>
        <p className="reg-cta__note">
          This table is no longer accepting new entries. Reach out to the listed SPOC for any
          confirmed participant queries.
        </p>
        <Button variant="secondary" fullWidth disabled>
          <Lock size={15} />
          <span>Registrations Closed</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="reg-cta">
      <p className="reg-cta__eyebrow">
        {event.registrationStatus === 'open' ? 'Link Pending' : 'Coming Soon'}
      </p>
      <h3 className="reg-cta__title">
        {event.registrationStatus === 'open'
          ? 'Registration URL Not Added Yet'
          : 'Registrations Opening Soon'}
      </h3>
      <p className="reg-cta__note">
        No live Unstop or Google Forms link has been configured for this placeholder event yet.
      </p>
      <Button
        variant="primary"
        fullWidth
        onClick={() => setShowNotice((prev) => !prev)}
      >
        <Clock size={15} />
        <span>
          {event.registrationStatus === 'open'
            ? 'Registration Link Pending'
            : 'Coming Soon'}
        </span>
      </Button>
      {showNotice && (
        <p className="reg-cta__feedback" role="status" aria-live="polite">
          Team note: Add the official Unstop or Google Forms URL to{' '}
          <code>registrationUrl</code> for <strong>{event.id}</strong> inside{' '}
          <code>src/data/events.ts</code>.
        </p>
      )}
    </div>
  );
}

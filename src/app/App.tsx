import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { RouterProvider } from 'react-router-dom';
import { InvitationEnvelope } from '../components/invitation/InvitationEnvelope';
import { LoadingState } from '../components/ui/LoadingState';
import { router } from './router';
import './App.css';

const INVITATION_SESSION_KEY = 'fisoc_arena_invitation_dismissed';

function hasDismissedInvitation(): boolean {
  try {
    return window.sessionStorage.getItem(INVITATION_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

function persistInvitationDismissed(): void {
  try {
    window.sessionStorage.setItem(INVITATION_SESSION_KEY, 'true');
  } catch {
    // Ignore storage errors (e.g., restricted browsing modes).
  }
}

export function App() {
  const [showInvitation, setShowInvitation] = useState(() => !hasDismissedInvitation());
  const [isRevealing, setIsRevealing] = useState(false);
  const revealTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current);
      }
    };
  }, []);

  const startHomepageReveal = useCallback(() => {
    persistInvitationDismissed();
    setIsRevealing(true);
    window.dispatchEvent(new CustomEvent('fisoc:arena-enter'));
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
    }
    revealTimerRef.current = window.setTimeout(() => {
      setIsRevealing(false);
    }, 980);
  }, []);

  const handleInvitationDismiss = useCallback(() => {
    persistInvitationDismissed();
    setShowInvitation(false);
  }, []);

  return (
    <>
      <div className={isRevealing ? 'app-shell--revealing' : undefined}>
        <Suspense fallback={<LoadingState />}>
          <RouterProvider router={router} />
        </Suspense>
      </div>

      <InvitationEnvelope
        isOpen={showInvitation}
        autoDismissOnAccept
        onAccept={startHomepageReveal}
        onSkip={startHomepageReveal}
        onDismiss={handleInvitationDismiss}
      />
    </>
  );
}

export default App;

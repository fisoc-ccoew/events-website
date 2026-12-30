import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { RouterProvider } from 'react-router-dom';
import { BackgroundMusicProvider } from '../components/audio/BackgroundMusicContext';
import { useBackgroundMusic } from '../components/audio/backgroundMusic';
import { MusicControl } from '../components/audio/MusicControl';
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

function AppContent() {
  const { startMusic } = useBackgroundMusic();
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

  const handleInvitationOpen = useCallback(() => {
    startMusic();
  }, [startMusic]);

  const handleInvitationAccept = useCallback(() => {
    startMusic();
    startHomepageReveal();
  }, [startHomepageReveal, startMusic]);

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

      <MusicControl />

      <InvitationEnvelope
        isOpen={showInvitation}
        autoDismissOnAccept
        onOpen={handleInvitationOpen}
        onAccept={handleInvitationAccept}
        onSkip={startHomepageReveal}
        onDismiss={handleInvitationDismiss}
      />
    </>
  );
}

export function App() {
  return (
    <BackgroundMusicProvider>
      <AppContent />
    </BackgroundMusicProvider>
  );
}

export default App;

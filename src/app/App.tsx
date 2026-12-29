import { Suspense, useCallback, useState } from 'react';
import { RouterProvider } from 'react-router-dom';
import { InvitationEnvelope } from '../components/invitation/InvitationEnvelope';
import { LoadingState } from '../components/ui/LoadingState';
import { router } from './router';

export function App() {
  const [showInvitation, setShowInvitation] = useState(true);

  const handleInvitationAccept = useCallback(() => {
    // Isolated Phase 1 hook: homepage transition will be wired in Phase 2.
  }, []);

  const handleInvitationDismiss = useCallback(() => {
    setShowInvitation(false);
  }, []);

  return (
    <>
      <Suspense fallback={<LoadingState />}>
        <RouterProvider router={router} />
      </Suspense>

      <InvitationEnvelope
        isOpen={showInvitation}
        onAccept={handleInvitationAccept}
        onDismiss={handleInvitationDismiss}
      />
    </>
  );
}

export default App;

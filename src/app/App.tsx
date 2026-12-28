import { Suspense } from 'react';
import { RouterProvider } from 'react-router-dom';
import { LoadingState } from '../components/ui/LoadingState';
import { router } from './router';

export function App() {
  return (
    <Suspense fallback={<LoadingState />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default App;

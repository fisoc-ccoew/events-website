import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '../components/layout/RootLayout';
import { EventDetails } from '../pages/EventDetails';
import { Events } from '../pages/Events';
import { Home } from '../pages/Home';
import { NotFound } from '../pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'events', element: <Events /> },
      { path: 'events/:slug', element: <EventDetails /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/theme.css';
import '../styles/globals.css';
import { VisualShowcase } from './VisualShowcase';

const rootEl = document.getElementById('showcase-root');

if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <VisualShowcase />
    </StrictMode>,
  );
}

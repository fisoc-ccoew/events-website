import { SuitGlyph } from './SuitGlyph';
import './LoadingState.css';

interface LoadingStateProps {
  label?: string;
}

export function LoadingState({ label = 'Preparing the table...' }: LoadingStateProps) {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <div className="loading-state__emblem">
        <SuitGlyph suit="spade" size={22} />
      </div>
      <p className="loading-state__label">{label}</p>
    </div>
  );
}

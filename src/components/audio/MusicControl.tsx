import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, ChangeEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Play, Volume1, Volume2, VolumeX } from 'lucide-react';
import { LUXURY_EASE } from '../../lib/motion';
import { SuitGlyph } from '../ui/SuitGlyph';
import { useBackgroundMusic } from './backgroundMusic';
import './MusicControl.css';

function SpeakerIcon({ isMuted, volume, size }: { isMuted: boolean; volume: number; size: number }) {
  if (isMuted || volume === 0) {
    return <VolumeX size={size} strokeWidth={1.75} aria-hidden="true" />;
  }
  if (volume < 50) {
    return <Volume1 size={size} strokeWidth={1.75} aria-hidden="true" />;
  }
  return <Volume2 size={size} strokeWidth={1.75} aria-hidden="true" />;
}

export function MusicControl() {
  const {
    volume,
    isMuted,
    isPlaying,
    autoplayBlocked,
    isUnavailable,
    toggleMute,
    setVolume,
  } = useBackgroundMusic();

  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverId = useId();
  const titleId = useId();
  const prefersReducedMotion = useReducedMotion();

  const closePopover = useCallback((returnFocus = false) => {
    setIsOpen(false);
    if (returnFocus) {
      triggerRef.current?.focus({ preventScroll: true });
    }
  }, []);

  // Close on outside click or Escape key.
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        closePopover(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePopover(true);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [closePopover, isOpen]);

  const handleSliderChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setVolume(Number(event.target.value));
    },
    [setVolume],
  );

  const sliderStyle = {
    '--fi-music-fill': `${volume}%`,
  } as CSSProperties;

  const statusNote = isUnavailable
    ? 'Add licensed track to enable audio'
    : autoplayBlocked
      ? 'Tap play to begin music'
      : !isPlaying && !isMuted
        ? 'Paused — tap play to start'
        : null;

  const isPausedUnmuted = !isPlaying && !isMuted;

  const triggerLabel = isOpen
    ? 'Close background music controls'
    : isMuted
      ? 'Open background music controls (muted)'
      : isPausedUnmuted
        ? `Open background music controls (paused, ${volume}% volume)`
        : `Open background music controls (${volume}% volume)`;

  return (
    <div ref={rootRef} className="fi-music" aria-label="Background music">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={popoverId}
            className="fi-music__popover"
            role="dialog"
            aria-modal="false"
            aria-labelledby={titleId}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.97 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.14 : 0.24,
              ease: LUXURY_EASE,
            }}
          >
            <div className="fi-music__header">
              <span id={titleId} className="fi-music__label">
                <SuitGlyph suit="diamond" size={9} className="fi-music__pip" />
                <span>Lounge Audio</span>
              </span>

              <span className="fi-music__meta">
                {isMuted && <span className="fi-music__muted-tag">Muted</span>}
                <span
                  className={`fi-music__percent tabular-nums ${isMuted ? 'is-muted' : ''}`}
                  aria-live="polite"
                >
                  {volume}%
                </span>
              </span>
            </div>

            <div className="fi-music__rule" aria-hidden="true" />

            <div className="fi-music__controls">
              <button
                type="button"
                className={`fi-music__mute-btn ${isMuted ? 'is-muted' : ''}`}
                onClick={toggleMute}
                aria-label={
                  isPausedUnmuted
                    ? 'Play background music'
                    : isMuted
                      ? 'Unmute background music'
                      : 'Mute background music'
                }
                aria-pressed={isMuted}
                title={isPausedUnmuted ? 'Play' : isMuted ? 'Unmute' : 'Mute'}
              >
                {isPausedUnmuted ? (
                  <Play size={14} strokeWidth={1.85} aria-hidden="true" style={{ marginLeft: 1 }} />
                ) : (
                  <SpeakerIcon isMuted={isMuted} volume={volume} size={15} />
                )}
              </button>

              <div className="fi-music__slider-wrap">
                <input
                  type="range"
                  className={`fi-music__slider ${isMuted ? 'is-muted' : ''}`}
                  min={0}
                  max={100}
                  step={1}
                  value={volume}
                  style={sliderStyle}
                  onChange={handleSliderChange}
                  aria-label="Background music volume"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={volume}
                  aria-valuetext={isMuted ? `${volume} percent, muted` : `${volume} percent`}
                />
              </div>
            </div>

            {statusNote && (
              <p
                className="fi-music__note"
                title={
                  isUnavailable
                    ? 'Expected file path: public/assets/audio/casino-lounge.mp3'
                    : undefined
                }
              >
                {statusNote}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={triggerRef}
        type="button"
        className={`fi-music__trigger ${isOpen ? 'is-open' : ''} ${isMuted ? 'is-muted' : ''} ${isPlaying && !isMuted ? 'is-playing' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={triggerLabel}
        aria-expanded={isOpen}
        aria-controls={popoverId}
        title="Background music"
      >
        <SpeakerIcon isMuted={isMuted} volume={volume} size={18} />
      </button>
    </div>
  );
}

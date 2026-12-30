import { createContext, useContext } from 'react';

export const BACKGROUND_MUSIC_SRC = `${import.meta.env.BASE_URL}assets/audio/casino-lounge.mp3`;
export const MUSIC_STORAGE_KEY = 'fisoc_arena_music_prefs';
export const DEFAULT_MUSIC_VOLUME = 25;

export interface MusicPreferences {
  /** Selected volume level from 0 to 100. */
  volume: number;
  /** Whether output is currently muted while preserving `volume`. */
  isMuted: boolean;
  /** Last non-zero volume level restored when unmuting from 0. */
  lastNonZeroVolume: number;
}

export interface BackgroundMusicContextValue {
  /** Current volume setting (0–100). Preserved while muted via toggle. */
  volume: number;
  /** True when muted via the toggle or when volume is set to 0. */
  isMuted: boolean;
  /** True while the audio element is actively playing. */
  isPlaying: boolean;
  /** True after the visitor has attempted to start music (open/accept or control). */
  hasStarted: boolean;
  /** True if the browser blocked playback and awaits a direct user gesture. */
  autoplayBlocked: boolean;
  /** True if the audio asset could not be loaded (e.g., placeholder not replaced yet). */
  isUnavailable: boolean;
  /** Start playback with a gentle fade-in (idempotent if already playing). */
  startMusic: () => void;
  /** Toggle mute while preserving the previously selected volume. */
  toggleMute: () => void;
  /** Adjust volume (0–100) smoothly without restarting playback. */
  setVolume: (nextVolume: number) => void;
}

export function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_MUSIC_VOLUME;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function loadMusicPreferences(): MusicPreferences {
  const defaults: MusicPreferences = {
    volume: DEFAULT_MUSIC_VOLUME,
    isMuted: false,
    lastNonZeroVolume: DEFAULT_MUSIC_VOLUME,
  };

  try {
    const raw = window.localStorage.getItem(MUSIC_STORAGE_KEY);
    if (!raw) return defaults;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return defaults;

    const record = parsed as Record<string, unknown>;
    const volume =
      typeof record.volume === 'number' ? clampVolume(record.volume) : DEFAULT_MUSIC_VOLUME;
    const rawLast =
      typeof record.lastNonZeroVolume === 'number'
        ? clampVolume(record.lastNonZeroVolume)
        : volume > 0
          ? volume
          : DEFAULT_MUSIC_VOLUME;
    const lastNonZeroVolume = rawLast > 0 ? rawLast : DEFAULT_MUSIC_VOLUME;
    const isMuted = typeof record.isMuted === 'boolean' ? record.isMuted : volume === 0;

    return {
      volume,
      isMuted: volume === 0 ? true : isMuted,
      lastNonZeroVolume,
    };
  } catch {
    return defaults;
  }
}

export function saveMusicPreferences(prefs: MusicPreferences): void {
  try {
    window.localStorage.setItem(MUSIC_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage errors (e.g., private browsing or quota restrictions).
  }
}

export const BackgroundMusicContext = createContext<BackgroundMusicContextValue | null>(null);

export function useBackgroundMusic(): BackgroundMusicContextValue {
  const ctx = useContext(BackgroundMusicContext);
  if (!ctx) {
    throw new Error('useBackgroundMusic must be used within BackgroundMusicProvider');
  }
  return ctx;
}

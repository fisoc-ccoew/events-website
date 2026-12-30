import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  BACKGROUND_MUSIC_SRC,
  BackgroundMusicContext,
  clampVolume,
  DEFAULT_MUSIC_VOLUME,
  loadMusicPreferences,
  saveMusicPreferences,
} from './backgroundMusic';
import type { BackgroundMusicContextValue, MusicPreferences } from './backgroundMusic';

const INITIAL_FADE_IN_MS = 2200;
const UNMUTE_FADE_MS = 380;
const MUTE_FADE_MS = 280;
const VOLUME_ADJUST_FADE_MS = 90;

function trySetAudioVolume(audio: HTMLAudioElement, target: number): void {
  try {
    audio.volume = Math.min(1, Math.max(0, target));
  } catch {
    // Ignore read-only volume errors on platforms such as iOS Safari.
  }
}

function easeInOutSine(t: number): number {
  return 0.5 - 0.5 * Math.cos(Math.PI * t);
}

export function BackgroundMusicProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<MusicPreferences>(() => loadMusicPreferences());
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [isUnavailable, setIsUnavailable] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const warnedUnavailableRef = useRef(false);
  const unavailableRef = useRef(false);
  const startingPromiseRef = useRef<boolean>(false);

  // Latest preference snapshot for imperative callbacks & async handlers.
  const prefsRef = useRef<MusicPreferences>(prefs);
  useEffect(() => {
    prefsRef.current = prefs;
  }, [prefs]);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      window.cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const rampVolume = useCallback(
    (audio: HTMLAudioElement, to: number, durationMs: number, onComplete?: () => void) => {
      cancelFade();

      const clampedTarget = Math.min(1, Math.max(0, to));
      const from = Number.isFinite(audio.volume) ? audio.volume : 0;

      if (durationMs <= 0 || Math.abs(clampedTarget - from) < 0.004) {
        trySetAudioVolume(audio, clampedTarget);
        onComplete?.();
        return;
      }

      const startTime = performance.now();

      const step = (now: number) => {
        if (audioRef.current !== audio) {
          fadeFrameRef.current = null;
          return;
        }
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = easeInOutSine(progress);
        trySetAudioVolume(audio, from + (clampedTarget - from) * eased);

        if (progress < 1) {
          fadeFrameRef.current = window.requestAnimationFrame(step);
        } else {
          fadeFrameRef.current = null;
          onComplete?.();
        }
      };

      fadeFrameRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade],
  );

  const markUnavailable = useCallback(() => {
    unavailableRef.current = true;
    setIsUnavailable(true);
    setIsPlaying(false);
    startingPromiseRef.current = false;
    if (!warnedUnavailableRef.current) {
      warnedUnavailableRef.current = true;
      console.info(
        `[FiSOC Audio] Background track unavailable at "${BACKGROUND_MUSIC_SRC}". Add a licensed MP3 file to public/assets/audio/casino-lounge.mp3 to enable playback.`,
      );
    }
  }, []);

  const ensureAudioElement = useCallback((): HTMLAudioElement => {
    if (audioRef.current) {
      return audioRef.current;
    }

    const audio = new Audio();
    audio.src = BACKGROUND_MUSIC_SRC;
    audio.loop = true;
    audio.preload = 'none';
    trySetAudioVolume(audio, 0);

    audio.addEventListener('play', () => {
      if (audioRef.current === audio) {
        setIsPlaying(true);
        setAutoplayBlocked(false);
      }
    });

    audio.addEventListener('pause', () => {
      if (audioRef.current === audio) {
        setIsPlaying(false);
      }
    });

    audio.addEventListener('error', () => {
      if (audioRef.current === audio) {
        markUnavailable();
      }
    });

    audioRef.current = audio;
    return audio;
  }, [markUnavailable]);

  const startPlaybackWithFade = useCallback(
    (targetVolumePct: number, fadeDurationMs: number) => {
      const audio = ensureAudioElement();
      setHasStarted(true);

      if (!audio.paused) {
        audio.muted = false;
        rampVolume(audio, targetVolumePct / 100, fadeDurationMs);
        return;
      }

      if (startingPromiseRef.current) {
        return;
      }

      audio.muted = false;
      trySetAudioVolume(audio, 0);
      startingPromiseRef.current = true;

      let playResult: Promise<void> | undefined;
      try {
        playResult = audio.play();
      } catch (err) {
        startingPromiseRef.current = false;
        if (err instanceof DOMException && err.name === 'NotAllowedError') {
          setAutoplayBlocked(true);
        } else {
          markUnavailable();
        }
        return;
      }

      if (playResult !== undefined) {
        playResult
          .then(() => {
            startingPromiseRef.current = false;
            if (audioRef.current !== audio) return;
            unavailableRef.current = false;
            setIsUnavailable(false);
            setAutoplayBlocked(false);
            setIsPlaying(true);

            // Re-read latest preferences in case the visitor muted during play startup.
            const latest = prefsRef.current;
            if (latest.isMuted || latest.volume === 0) {
              cancelFade();
              trySetAudioVolume(audio, 0);
              audio.muted = true;
            } else {
              audio.muted = false;
              rampVolume(audio, latest.volume / 100, fadeDurationMs);
            }
          })
          .catch((err: unknown) => {
            startingPromiseRef.current = false;
            if (audioRef.current !== audio) return;

            if (err instanceof DOMException && err.name === 'NotAllowedError') {
              setAutoplayBlocked(true);
              setIsPlaying(false);
              return;
            }
            if (err instanceof DOMException && err.name === 'AbortError') {
              return;
            }
            markUnavailable();
          });
      } else {
        startingPromiseRef.current = false;
        rampVolume(audio, targetVolumePct / 100, fadeDurationMs);
      }
    },
    [cancelFade, ensureAudioElement, markUnavailable, rampVolume],
  );

  // Persist preference changes cleanly.
  const updatePrefs = useCallback((next: MusicPreferences) => {
    prefsRef.current = next;
    setPrefs(next);
    saveMusicPreferences(next);
  }, []);

  const startMusic = useCallback(() => {
    const current = prefsRef.current;
    setHasStarted(true);

    // Honor saved mute preference — wait for explicit unmute before playing/downloading.
    if (current.isMuted || current.volume === 0) {
      return;
    }

    const audio = audioRef.current;
    // Already playing: never restart or re-trigger fade.
    if (audio && !audio.paused) {
      return;
    }

    startPlaybackWithFade(current.volume, INITIAL_FADE_IN_MS);
  }, [startPlaybackWithFade]);

  const toggleMute = useCallback(() => {
    const current = prefsRef.current;
    const isEffectivelyMuted = current.isMuted || current.volume === 0;
    const audio = audioRef.current;
    const isCurrentlyPlaying = Boolean(audio && !audio.paused);

    // If audio is unmuted but hasn't started yet (e.g., skipped intro, refresh, or prior error),
    // start playback on this click instead of toggling into mute.
    if (!isEffectivelyMuted && !isCurrentlyPlaying) {
      unavailableRef.current = false;
      startPlaybackWithFade(current.volume, hasStarted ? UNMUTE_FADE_MS : INITIAL_FADE_IN_MS);
      return;
    }

    if (!isEffectivelyMuted) {
      // Muting: preserve previously selected volume for restoring later.
      const preservedVolume = current.volume > 0 ? current.volume : current.lastNonZeroVolume;
      updatePrefs({
        volume: preservedVolume,
        isMuted: true,
        lastNonZeroVolume: preservedVolume > 0 ? preservedVolume : DEFAULT_MUSIC_VOLUME,
      });

      if (audio && !audio.paused) {
        rampVolume(audio, 0, MUTE_FADE_MS, () => {
          if (prefsRef.current.isMuted) {
            audio.muted = true;
          }
        });
      }
      return;
    }

    // Unmuting: restore previous non-zero volume (or default 25%).
    const restoredVolume =
      current.volume > 0
        ? current.volume
        : current.lastNonZeroVolume > 0
          ? current.lastNonZeroVolume
          : DEFAULT_MUSIC_VOLUME;

    updatePrefs({
      volume: restoredVolume,
      isMuted: false,
      lastNonZeroVolume: restoredVolume,
    });

    if (audio && !audio.paused) {
      audio.muted = false;
      rampVolume(audio, restoredVolume / 100, UNMUTE_FADE_MS);
      return;
    }

    // Allow a single explicit retry on unmute in case a missing/offline track is now available.
    unavailableRef.current = false;
    startPlaybackWithFade(restoredVolume, hasStarted ? UNMUTE_FADE_MS : INITIAL_FADE_IN_MS);
  }, [hasStarted, rampVolume, startPlaybackWithFade, updatePrefs]);

  const setVolume = useCallback(
    (nextVolume: number) => {
      const clamped = clampVolume(nextVolume);
      const current = prefsRef.current;

      if (clamped === 0) {
        // Setting volume to 0 mutes audio while preserving lastNonZeroVolume.
        updatePrefs({
          volume: 0,
          isMuted: true,
          lastNonZeroVolume:
            current.lastNonZeroVolume > 0 ? current.lastNonZeroVolume : DEFAULT_MUSIC_VOLUME,
        });

        const audio = audioRef.current;
        if (audio && !audio.paused) {
          rampVolume(audio, 0, 160, () => {
            if (prefsRef.current.volume === 0 || prefsRef.current.isMuted) {
              audio.muted = true;
            }
          });
        }
        return;
      }

      // Increasing volume above 0 automatically unmutes without restarting playback.
      updatePrefs({
        volume: clamped,
        isMuted: false,
        lastNonZeroVolume: clamped,
      });

      const audio = audioRef.current;
      if (audio && !audio.paused) {
        audio.muted = false;
        rampVolume(audio, clamped / 100, VOLUME_ADJUST_FADE_MS);
        return;
      }

      // Avoid repeating failed play requests on every slider tick if the asset is unavailable.
      if (unavailableRef.current) {
        return;
      }

      // If playback has not started yet (e.g., refreshed or unmuted via slider), start gently.
      startPlaybackWithFade(clamped, hasStarted ? UNMUTE_FADE_MS : INITIAL_FADE_IN_MS);
    },
    [hasStarted, rampVolume, startPlaybackWithFade, updatePrefs],
  );

  // Release the single audio element on unmount.
  useEffect(() => {
    return () => {
      cancelFade();
      const audio = audioRef.current;
      if (audio) {
        audioRef.current = null;
        try {
          audio.pause();
        } catch {
          // Ignore pause errors during teardown.
        }
      }
    };
  }, [cancelFade]);

  const value = useMemo<BackgroundMusicContextValue>(
    () => ({
      volume: prefs.volume,
      isMuted: prefs.isMuted || prefs.volume === 0,
      isPlaying,
      hasStarted,
      autoplayBlocked,
      isUnavailable,
      startMusic,
      toggleMute,
      setVolume,
    }),
    [
      autoplayBlocked,
      hasStarted,
      isPlaying,
      isUnavailable,
      prefs.isMuted,
      prefs.volume,
      setVolume,
      startMusic,
      toggleMute,
    ],
  );

  return (
    <BackgroundMusicContext.Provider value={value}>{children}</BackgroundMusicContext.Provider>
  );
}

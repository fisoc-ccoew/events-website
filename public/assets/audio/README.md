# Background Music Asset

Place the licensed vintage casino jazz / lounge background track in this directory as:

```text
public/assets/audio/casino-lounge.mp3
```

The application loads it from `/assets/audio/casino-lounge.mp3` (prefixed with Vite's `BASE_URL`).

## Requirements & Recommendations

- **Licensing:** Use a track that is properly licensed for web hosting and public events (e.g., royalty-free commercial/non-commercial license, Creative Commons Zero / CC-BY with attribution as required, or an explicitly purchased license). Keep a record of the license/attribution alongside this file if required by the source.
- **Format:** MP3 (`.mp3`), stereo, 128–192 kbps (good warmth vs. small download size for fast fade-in).
- **Mood:** Subtle vintage casino jazz, muted brass, brushed snare, upright bass, or warm lounge piano — low dynamic spikes so it sits comfortably beneath reading and browsing at the default 25% volume.
- **Looping:** Ideally a 2–4 minute track trimmed cleanly so the loop transition is smooth (playback runs with `loop = true`).
- **Volume normalization:** Normalize around -14 to -16 LUFS so 25% volume feels calm and balanced.

## Suggested Royalty-Free Sources

- Pixabay Music (verify individual track license terms)
- Free Music Archive (filter by license, e.g., CC0 or CC-BY)
- Incompetech (Kevin MacLeod — check attribution requirements)
- Bensound / Epidemic Sound / Artlist (according to your club's license)

## Updating the Track Path

If you use a different filename or format (such as `.ogg` or `.m4a`), update `BACKGROUND_MUSIC_SRC` in `src/components/audio/backgroundMusic.ts`.

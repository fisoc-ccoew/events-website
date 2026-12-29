import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { SuitGlyph } from '../ui/SuitGlyph';
import { CornerFiligree } from '../ui/CasinoMotifs';
import './SlotMachineTransition.css';

export type SlotPhase =
  | 'entering'
  | 'pulling'
  | 'spinning'
  | 'jackpot'
  | 'exiting';

interface SlotMachineTransitionProps {
  phase: SlotPhase;
  onJackpotReached: () => void;
  onJackpotComplete: () => void;
  onSkip: () => void;
}

type SymbolKind = 'seven' | 'spade' | 'diamond' | 'bar' | 'club' | 'heart' | 'num';

interface ReelSymbolDef {
  id: string;
  kind: SymbolKind;
  label: string;
  suit?: 'spade' | 'diamond' | 'club' | 'heart';
}

const REEL_SYMBOLS: readonly ReelSymbolDef[] = [
  { id: 'seven', kind: 'seven', label: '7' },
  { id: 'spade', kind: 'spade', label: 'Spade', suit: 'spade' },
  { id: 'num-8', kind: 'num', label: '8' },
  { id: 'diamond', kind: 'diamond', label: 'Diamond', suit: 'diamond' },
  { id: 'bar', kind: 'bar', label: 'BAR' },
  { id: 'club', kind: 'club', label: 'Club', suit: 'club' },
  { id: 'num-9', kind: 'num', label: '9' },
  { id: 'heart', kind: 'heart', label: 'Heart', suit: 'heart' },
  { id: 'num-a', kind: 'num', label: 'A' },
  { id: 'num-k', kind: 'num', label: 'K' },
] as const;

const SYMBOL_COUNT = REEL_SYMBOLS.length;
const SEVEN_INDEX = 0;

/**
 * Measured in pixels relative to the active CSS --symbol-h custom property.
 * Each reel strip renders 3 identical cycles so modulo wrapping stays invisible.
 */
const CYCLE_COPIES = 3;

interface ReelTiming {
  startDelayMs: number;
  /** Exact number of symbols travelled during the Hermite deceleration phase */
  decelSymbols: number;
  /** Final negative multiple of SYMBOL_COUNT + SEVEN_INDEX (ensures exact 7 stop) */
  targetCycles: number;
  /** Starting symbol index offset so all three reels begin visually varied */
  initialIndex: number;
  /** Cruise speed in symbols per second */
  maxSpeed: number;
}

/**
 * Tuned strictly left-to-right with C1-continuous velocity matching:
 * Reel 1 stops at ~2.18s, Reel 2 at ~2.87s, Reel 3 at ~3.57s.
 */
const REEL_TIMINGS: readonly ReelTiming[] = [
  {
    startDelayMs: 90,
    decelSymbols: 6.5,
    targetCycles: 1,
    initialIndex: 3,
    maxSpeed: 17.5,
  },
  {
    startDelayMs: 130,
    decelSymbols: 6.5,
    targetCycles: 2,
    initialIndex: 6,
    maxSpeed: 18.2,
  },
  {
    startDelayMs: 170,
    decelSymbols: 8.5,
    targetCycles: 3,
    initialIndex: 1,
    maxSpeed: 17.6,
  },
];

/**
 * C1-continuous cubic Hermite deceleration curve.
 * Matches exact cruise speed at t=0 (tangent m0) and settles gently to 0 at t=1.
 * With m0 = 3.65, the reel smoothly glides past 7 by ~1.7% of decel distance
 * before pulling back onto exact center alignment like a mechanical detent.
 */
const DECEL_TANGENT = 3.65;

function easeHermiteDecel(t: number): { value: number; speedRatio: number } {
  const x = Math.max(0, Math.min(1, t));
  const x2 = x * x;
  const x3 = x2 * x;
  const value = (x3 - 2 * x2 + x) * DECEL_TANGENT + (-2 * x3 + 3 * x2);
  const deriv = (3 * x2 - 4 * x + 1) * DECEL_TANGENT + (-6 * x2 + 6 * x);
  return { value, speedRatio: Math.abs(deriv) / DECEL_TANGENT };
}

/** Smooth acceleration curve for reel takeoff */
function easeSpinUp(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

interface ParticleSpec {
  id: number;
  left: number;
  top: number;
  dx: number;
  dy: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

const JACKPOT_PARTICLES: readonly ParticleSpec[] = [
  { id: 1, left: 16, top: 44, dx: -52, dy: -82, size: 4.5, delay: 0.01, duration: 1.4, opacity: 0.92 },
  { id: 2, left: 22, top: 34, dx: -38, dy: -96, size: 3.5, delay: 0.08, duration: 1.32, opacity: 0.85 },
  { id: 3, left: 28, top: 52, dx: -30, dy: -66, size: 5, delay: 0.04, duration: 1.48, opacity: 0.88 },
  { id: 4, left: 34, top: 30, dx: -22, dy: -86, size: 3.6, delay: 0.12, duration: 1.28, opacity: 0.9 },
  { id: 5, left: 40, top: 56, dx: -16, dy: -62, size: 3.2, delay: 0.16, duration: 1.35, opacity: 0.8 },
  { id: 6, left: 46, top: 28, dx: -10, dy: -98, size: 4.8, delay: 0.03, duration: 1.42, opacity: 0.95 },
  { id: 7, left: 50, top: 48, dx: 2, dy: -84, size: 3.8, delay: 0.1, duration: 1.3, opacity: 0.88 },
  { id: 8, left: 54, top: 26, dx: 14, dy: -96, size: 5.2, delay: 0.02, duration: 1.5, opacity: 0.94 },
  { id: 9, left: 60, top: 54, dx: 20, dy: -64, size: 3.4, delay: 0.14, duration: 1.28, opacity: 0.82 },
  { id: 10, left: 66, top: 32, dx: 28, dy: -90, size: 4.2, delay: 0.06, duration: 1.4, opacity: 0.9 },
  { id: 11, left: 72, top: 48, dx: 36, dy: -74, size: 4.6, delay: 0.09, duration: 1.36, opacity: 0.86 },
  { id: 12, left: 78, top: 36, dx: 44, dy: -92, size: 3.6, delay: 0.05, duration: 1.44, opacity: 0.88 },
  { id: 13, left: 84, top: 46, dx: 54, dy: -78, size: 4.8, delay: 0.11, duration: 1.32, opacity: 0.92 },
  { id: 14, left: 26, top: 62, dx: -26, dy: -56, size: 3, delay: 0.18, duration: 1.24, opacity: 0.78 },
  { id: 15, left: 74, top: 60, dx: 30, dy: -58, size: 3.2, delay: 0.15, duration: 1.28, opacity: 0.8 },
  { id: 16, left: 38, top: 42, dx: -32, dy: -76, size: 4, delay: 0.07, duration: 1.46, opacity: 0.85 },
  { id: 17, left: 62, top: 42, dx: 32, dy: -76, size: 4, delay: 0.08, duration: 1.44, opacity: 0.85 },
  { id: 18, left: 48, top: 38, dx: -6, dy: -102, size: 3.5, delay: 0.19, duration: 1.38, opacity: 0.82 },
  { id: 19, left: 52, top: 40, dx: 8, dy: -100, size: 3.8, delay: 0.11, duration: 1.34, opacity: 0.88 },
  { id: 20, left: 20, top: 52, dx: -40, dy: -62, size: 3.6, delay: 0.17, duration: 1.3, opacity: 0.8 },
  { id: 21, left: 80, top: 50, dx: 40, dy: -66, size: 3.6, delay: 0.13, duration: 1.36, opacity: 0.82 },
  { id: 22, left: 44, top: 64, dx: -14, dy: -52, size: 3.2, delay: 0.2, duration: 1.26, opacity: 0.76 },
  { id: 23, left: 32, top: 46, dx: -46, dy: -40, size: 3.4, delay: 0.06, duration: 1.34, opacity: 0.84 },
  { id: 24, left: 68, top: 46, dx: 46, dy: -42, size: 3.4, delay: 0.06, duration: 1.34, opacity: 0.84 },
];

function ReelSymbol({
  symbol,
  isWinning,
  gradientId,
}: {
  symbol: ReelSymbolDef;
  isWinning: boolean;
  gradientId: string;
}) {
  if (symbol.kind === 'seven') {
    return (
      <span
        className={`slot-symbol slot-symbol--seven ${isWinning ? 'slot-symbol--winning' : ''}`}
      >
        <svg
          viewBox="0 0 80 90"
          className="slot-seven-svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradientId} x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#FAF3E6" />
              <stop offset="32%" stopColor="#F1E5D0" />
              <stop offset="68%" stopColor="#DFC48F" />
              <stop offset="100%" stopColor="#B08B4D" />
            </linearGradient>
          </defs>
          {/* Subtle shadow engraving behind numeral */}
          <text
            x="40"
            y="71"
            textAnchor="middle"
            className="slot-seven-glyph slot-seven-glyph--shadow"
          >
            7
          </text>
          {/* Primary sculpted antique-gold & warm-ivory numeral */}
          <text
            x="40"
            y="69"
            textAnchor="middle"
            fill={`url(#${gradientId})`}
            stroke="#8B6B38"
            strokeWidth="1.2"
            className="slot-seven-glyph"
          >
            7
          </text>
        </svg>
      </span>
    );
  }

  if (symbol.kind === 'bar') {
    return (
      <span className="slot-symbol slot-symbol--bar">
        <span className="slot-bar-plaque">
          <span className="slot-bar-text">BAR</span>
        </span>
      </span>
    );
  }

  if (symbol.suit) {
    return (
      <span className={`slot-symbol slot-symbol--suit slot-symbol--${symbol.suit}`}>
        <span className="slot-suit-medallion">
          <SuitGlyph suit={symbol.suit} size={32} />
        </span>
      </span>
    );
  }

  return (
    <span className="slot-symbol slot-symbol--num">
      <span className="slot-num-glyph">{symbol.label}</span>
    </span>
  );
}

const ARCH_JEWELS = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export function SlotMachineTransition({
  phase,
  onJackpotReached,
  onJackpotComplete,
  onSkip,
}: SlotMachineTransitionProps) {
  const uid = useId().replace(/:/g, '');
  const stripRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const rafRef = useRef<number | null>(null);
  const completeCalledRef = useRef(false);
  const onJackpotReachedRef = useRef(onJackpotReached);
  const onCompleteRef = useRef(onJackpotComplete);

  useEffect(() => {
    onJackpotReachedRef.current = onJackpotReached;
  }, [onJackpotReached]);

  useEffect(() => {
    onCompleteRef.current = onJackpotComplete;
  }, [onJackpotComplete]);

  const [leverPulled, setLeverPulled] = useState(false);
  const [lockedReels, setLockedReels] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);
  const [jackpotLit, setJackpotLit] = useState(false);
  const [cabinetThump, setCabinetThump] = useState(false);

  const stripItems = useMemo(() => {
    const items: Array<{ key: string; symbol: ReelSymbolDef }> = [];
    for (let copy = 0; copy < CYCLE_COPIES; copy += 1) {
      for (const symbol of REEL_SYMBOLS) {
        items.push({ key: `${copy}-${symbol.id}`, symbol });
      }
    }
    return items;
  }, []);

  const totalSlots = CYCLE_COPIES * SYMBOL_COUNT;

  const applyReelPosition = useCallback(
    (reelIndex: number, symbolOffset: number, blurPx: number) => {
      const strip = stripRefs.current[reelIndex];
      if (!strip) return;
      // Keep the visible symbol dead-center in the 3-symbol-tall window using strip-relative %.
      // This stays pixel-perfect across desktop, tablet, mobile, clamp(), vh/vw, and live resizes.
      const wrapped = ((symbolOffset % SYMBOL_COUNT) + SYMBOL_COUNT) % SYMBOL_COUNT;
      const centerSlot = SYMBOL_COUNT + wrapped;
      const translatePct = ((1 - centerSlot) / totalSlots) * 100;
      strip.style.transform = `translate3d(0, ${translatePct.toFixed(4)}%, 0)`;
      strip.style.filter = blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
    },
    [totalSlots],
  );

  // Set initial resting positions immediately on mount so there is never a jump.
  useEffect(() => {
    REEL_TIMINGS.forEach((timing, idx) => {
      applyReelPosition(idx, timing.initialIndex, 0);
    });
  }, [applyReelPosition]);

  // Run the synchronized mechanical lever pull + staggered 3-reel spin physics.
  // Structured cleanly for React 19 StrictMode remounts.
  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];

    // Trigger lever pull shortly after the cabinet settles in view.
    timers.push(window.setTimeout(() => setLeverPulled(true), 120));
    timers.push(window.setTimeout(() => setLeverPulled(false), 520));

    const spinOriginMs = 240;
    const lockedFlags: [boolean, boolean, boolean] = [false, false, false];
    const startWall = performance.now();

    // Compute C1-continuous deceleration target & exact duration for each reel.
    // Guaranteed strict left-to-right stopping order on exact SEVEN_INDEX (0).
    const reelStates = REEL_TIMINGS.map((timing) => {
      const spinUpDurationMs = 240;
      const decelTarget = -timing.targetCycles * SYMBOL_COUNT + SEVEN_INDEX;
      const decelDistance = timing.decelSymbols;
      const preDecelPos = decelTarget + decelDistance;
      const accelDist = (timing.maxSpeed * spinUpDurationMs) / 2000;
      const cruiseDist = Math.max(0, timing.initialIndex - preDecelPos - accelDist);
      const cruiseDurationMs = (cruiseDist / timing.maxSpeed) * 1000;
      const decelDurationMs = (DECEL_TANGENT * decelDistance * 1000) / timing.maxSpeed;
      const decelStartMs = timing.startDelayMs + spinUpDurationMs + cruiseDurationMs;
      return {
        spinUpDurationMs,
        accelDist,
        preDecelPos,
        decelTarget,
        decelStartMs,
        decelDurationMs,
        stopMs: decelStartMs + decelDurationMs,
      };
    });

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startWall - spinOriginMs;
      let allFinished = true;

      for (let i = 0; i < REEL_TIMINGS.length; i += 1) {
        const timing = REEL_TIMINGS[i];
        const state = reelStates[i];

        if (elapsed < timing.startDelayMs) {
          allFinished = false;
          // Subtle anticipatory nudge right before takeoff.
          const pre = Math.max(0, elapsed / Math.max(1, timing.startDelayMs));
          const recoil = pre > 0.65 ? Math.sin(((pre - 0.65) / 0.35) * Math.PI) * 0.08 : 0;
          applyReelPosition(i, timing.initialIndex + recoil, 0);
          continue;
        }

        const localT = elapsed - timing.startDelayMs;

        if (localT < state.spinUpDurationMs) {
          allFinished = false;
          const p = localT / state.spinUpDurationMs;
          // Integral of linear ramp from 0 to maxSpeed gives smooth acceleration.
          const dist = 0.5 * timing.maxSpeed * (localT / 1000) * p;
          const blur = easeSpinUp(p) * 1.45;
          applyReelPosition(i, timing.initialIndex - dist, blur);
          continue;
        }

        if (elapsed < state.decelStartMs) {
          allFinished = false;
          const cruiseElapsed = localT - state.spinUpDurationMs;
          const dist = state.accelDist + (timing.maxSpeed * cruiseElapsed) / 1000;
          applyReelPosition(i, timing.initialIndex - dist, 1.45);
          continue;
        }

        if (elapsed < state.stopMs) {
          allFinished = false;
          const decelT = (elapsed - state.decelStartMs) / state.decelDurationMs;
          const { value, speedRatio } = easeHermiteDecel(decelT);
          const pos = state.preDecelPos + (state.decelTarget - state.preDecelPos) * value;
          const blur = Math.min(1.45, speedRatio * 1.45);
          applyReelPosition(i, pos, blur);
          continue;
        }

        // Reel locked cleanly on 7!
        applyReelPosition(i, SEVEN_INDEX, 0);
        if (!lockedFlags[i]) {
          lockedFlags[i] = true;
          setLockedReels([lockedFlags[0], lockedFlags[1], lockedFlags[2]]);
          setCabinetThump(true);
          timers.push(window.setTimeout(() => setCabinetThump(false), 120));
        }
      }

      if (!allFinished) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        setJackpotLit(true);
        onJackpotReachedRef.current();
        timers.push(
          window.setTimeout(() => {
            if (!cancelled && !completeCalledRef.current) {
              completeCalledRef.current = true;
              onCompleteRef.current();
            }
          }, 1050),
        );
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [applyReelPosition]);

  // Allow keyboard Escape to skip immediately.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onSkip]);

  const isJackpot = jackpotLit || phase === 'jackpot' || phase === 'exiting';

  return (
    <div
      className={`slot-overlay slot-overlay--${phase} ${isJackpot ? 'slot-overlay--jackpot' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Opening FiSOC Events"
    >
      {/* Layered luxury atmospheric backdrop */}
      <div className="slot-overlay__backdrop" aria-hidden="true" />
      <div className="slot-overlay__grid" aria-hidden="true" />
      <div className="grain-overlay slot-overlay__grain" aria-hidden="true" />
      <div className="slot-overlay__halo" aria-hidden="true" />

      {/* Restrained antique-gold particles on jackpot */}
      {isJackpot && (
        <div className="slot-particles" aria-hidden="true">
          {JACKPOT_PARTICLES.map((p) => (
            <span
              key={p.id}
              className="slot-particle"
              style={
                {
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  '--dx': `${p.dx}px`,
                  '--dy': `${p.dy}px`,
                  '--p-delay': `${p.delay}s`,
                  '--p-dur': `${p.duration}s`,
                  '--p-opacity': p.opacity,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* Centered Vintage Casino Slot Machine Stage */}
      <div className="slot-stage">
        <div className={`slot-machine ${cabinetThump ? 'slot-machine--thump' : ''}`}>
          {/* Top Arch Marquee Crown */}
          <div className="slot-crown">
            <div className="slot-crown__bezel">
              <div className="slot-crown__plate">
                <div className="slot-crown__eyebrow">
                  <SuitGlyph suit="diamond" size={9} />
                  <span>FiSOC &middot; CCOEW Pune</span>
                  <SuitGlyph suit="diamond" size={9} />
                </div>
                <p className="slot-crown__title">Royale Events</p>
              </div>
              <div className="slot-crown__jewels" aria-hidden="true">
                {ARCH_JEWELS.map((idx) => (
                  <span
                    key={idx}
                    className={`slot-jewel ${isJackpot ? 'slot-jewel--lit' : ''}`}
                    style={{ transitionDelay: `${Math.abs(idx - 4) * 55}ms` }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Main Polished Dark Metallic Cabinet + Mechanical Lever */}
          <div className="slot-body-row">
            <div className="slot-cabinet">
              {/* Engraved antique-gold corner filigrees */}
              <CornerFiligree position="tl" size={24} className="slot-filigree slot-filigree--tl" />
              <CornerFiligree position="tr" size={24} className="slot-filigree slot-filigree--tr" />
              <CornerFiligree position="bl" size={24} className="slot-filigree slot-filigree--bl" />
              <CornerFiligree position="br" size={24} className="slot-filigree slot-filigree--br" />

              {/* Specular brass flank molding */}
              <span className="slot-cabinet__rail slot-cabinet__rail--left" aria-hidden="true" />
              <span className="slot-cabinet__rail slot-cabinet__rail--right" aria-hidden="true" />

              {/* Recessed Reel Window Bay */}
              <div className="slot-bay">
                <div className="slot-bay__brass-rim">
                  <div className="slot-viewport">
                    {/* Center Payline Guides */}
                    <div className="slot-payline" aria-hidden="true">
                      <span className="slot-payline__marker slot-payline__marker--left" />
                      <span className="slot-payline__line" />
                      <span className="slot-payline__marker slot-payline__marker--right" />
                    </div>

                    {/* Three Vertical Cylindrical Reels */}
                    <div className="slot-reels">
                      {[0, 1, 2].map((reelIdx) => {
                        const isLocked = lockedReels[reelIdx];
                        return (
                          <div
                            key={reelIdx}
                            className={`slot-reel ${isLocked ? 'slot-reel--locked' : ''} ${
                              isJackpot ? 'slot-reel--jackpot' : ''
                            }`}
                          >
                            <div
                              className="slot-reel__strip"
                              ref={(el) => {
                                stripRefs.current[reelIdx] = el;
                              }}
                            >
                              {stripItems.map((item) => (
                                <div key={item.key} className="slot-reel__cell">
                                  <ReelSymbol
                                    symbol={item.symbol}
                                    isWinning={isJackpot && item.symbol.kind === 'seven'}
                                    gradientId={`${uid}-s7-${reelIdx}-${item.key}`}
                                  />
                                </div>
                              ))}
                            </div>
                            {/* Cylindrical drum lighting & top/bottom shadow curvature */}
                            <div className="slot-reel__drum-shade" aria-hidden="true" />
                            <div className="slot-reel__side-shade" aria-hidden="true" />
                          </div>
                        );
                      })}
                    </div>

                    {/* Thin glass reflection sweeping over the recessed window */}
                    <div className="slot-viewport__glass" aria-hidden="true" />
                    {/* Subtle jackpot warm aura across center row */}
                    <div className="slot-viewport__glow" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Lower Engraved Brass Plaque / Jackpot Reveal */}
              <div className={`slot-plaque ${isJackpot ? 'slot-plaque--jackpot' : ''}`}>
                <div className="slot-plaque__inner" aria-live="polite">
                  {isJackpot ? (
                    <div className="slot-jackpot-reveal">
                      <span className="slot-jackpot-code tabular-nums">
                        <SuitGlyph suit="spade" size={11} />
                        <span>7 7 7</span>
                        <SuitGlyph suit="spade" size={11} />
                      </span>
                      <p className="slot-jackpot-title">JACKPOT!</p>
                      <span className="slot-jackpot-sub">Entering FiSOC Events</span>
                    </div>
                  ) : (
                    <div className="slot-status-idle">
                      <span className="slot-status-label">Drawing Flagship Tables</span>
                      <div className="slot-status-pips" aria-hidden="true">
                        {[0, 1, 2].map((idx) => (
                          <span
                            key={idx}
                            className={`slot-status-pip ${
                              lockedReels[idx] ? 'slot-status-pip--locked' : ''
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Weighted Brass Coin Tray Base */}
              <div className="slot-tray" aria-hidden="true">
                <div className="slot-tray__lip" />
                <div className="slot-tray__well" />
              </div>
            </div>

            {/* Traditional Vintage Mechanical Lever on Right */}
            <div
              className={`slot-lever ${leverPulled ? 'slot-lever--pulled' : ''}`}
              aria-hidden="true"
            >
              <div className="slot-lever__mount">
                <div className="slot-lever__collar" />
              </div>
              <div className="slot-lever__shaft-wrap">
                <div className="slot-lever__shaft" />
                <div className="slot-lever__knob" />
              </div>
            </div>
          </div>

          {/* Grounded ambient contact shadow beneath the cabinet */}
          <div className="slot-machine__shadow" aria-hidden="true" />
        </div>

        <button
          type="button"
          className="slot-skip"
          onClick={onSkip}
        >
          Skip to Events
        </button>
      </div>
    </div>
  );
}

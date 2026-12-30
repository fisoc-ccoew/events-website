import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Check, RotateCcw, X } from 'lucide-react';
import { LUXURY_EASE } from '../../lib/motion';
import { CornerFiligree, GuillocheRing, LedgerDivider } from '../ui/CasinoMotifs';
import { SuitGlyph } from '../ui/SuitGlyph';
import './InvitationEnvelope.css';

export type InvitationStage =
  | 'sealed'
  | 'breaking'
  | 'opening'
  | 'revealed'
  | 'accepting'
  | 'skipping'
  | 'accepted';

export interface InvitationEnvelopeProps {
  /** Whether the invitation overlay is visible. */
  isOpen?: boolean;
  /** Automatically play the cinematic exit and dismiss after accepting. */
  autoDismissOnAccept?: boolean;
  /** Callback invoked when the visitor opens the sealed invitation envelope. */
  onOpen?: () => void;
  /** Isolated callback invoked when the visitor clicks "ACCEPT INVITATION". */
  onAccept?: () => void;
  /** Callback invoked when the visitor skips the intro (button or Escape key). */
  onSkip?: () => void;
  /** Callback invoked after the exit transition finishes (or fail-safe fires). */
  onDismiss?: () => void;
  /** Show a subtle replay action when autoDismissOnAccept is false. */
  showReplay?: boolean;
  /** Optional custom button label when autoDismissOnAccept is false. */
  dismissLabel?: string;
}

const SEAL_OUTLINE_PATH =
  'M50 3.2C56.8 2.8 63.1 6.4 69.2 7.8C75.5 9.2 82.8 9.9 86.8 14.8C91.1 20.1 91.2 27.6 93.4 33.8C95.6 40.1 98.4 46.2 97.1 52.8C95.8 59.3 91.4 64.9 89.2 71.1C86.9 77.6 85.4 85.4 79.8 89.1C74.2 92.8 66.8 91.2 60.4 93.6C53.9 96 47.4 98.8 40.8 96.8C34.2 94.8 29.1 89.6 22.8 86.8C16.2 83.9 9.1 81.4 6.6 74.8C4.2 68.4 7.6 61.1 5.8 54.4C4.1 48.1 1.6 41.6 3.9 35.1C6.2 28.5 11.8 23.7 15.1 17.6C18.5 11.3 21.8 5.9 28.8 4.4C35.8 2.9 43.1 3.6 50 3.2Z';

const AMBIENT_MOTES = [
  { id: 'm1', left: '14%', top: '24%', size: 3, delay: 0, duration: 7.5 },
  { id: 'm2', left: '26%', top: '68%', size: 2.5, delay: 1.4, duration: 9.2 },
  { id: 'm3', left: '78%', top: '22%', size: 3, delay: 0.8, duration: 8.4 },
  { id: 'm4', left: '84%', top: '64%', size: 2.5, delay: 2.1, duration: 10.1 },
  { id: 'm5', left: '42%', top: '14%', size: 2, delay: 3.0, duration: 8.8 },
  { id: 'm6', left: '62%', top: '82%', size: 2.5, delay: 1.8, duration: 9.6 },
  { id: 'm7', left: '8%', top: '48%', size: 2, delay: 2.6, duration: 7.9 },
  { id: 'm8', left: '91%', top: '42%', size: 2, delay: 0.5, duration: 10.4 },
] as const;

/**
 * Custom embossed FiSOC wax seal with organic poured-wax edges, recessed signet
 * ring, and split-half fracture animation when broken.
 */
function FiSOCWaxSeal({
  stage,
  prefersReducedMotion,
}: {
  stage: InvitationStage;
  prefersReducedMotion: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const outerGradId = `${uid}-outer`;
  const innerGradId = `${uid}-inner`;
  const rimGradId = `${uid}-rim`;
  const topArcId = `${uid}-top-arc`;
  const bottomArcId = `${uid}-bottom-arc`;

  const isBreaking = stage === 'breaking';
  const isGone = stage === 'opening' || stage === 'revealed' || stage === 'accepted';

  const sealGraphic = (
    <svg viewBox="0 0 100 100" className="fi-inv__seal-svg" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={outerGradId} cx="32%" cy="24%" r="78%">
          <stop offset="0%" stopColor="#94262c" />
          <stop offset="50%" stopColor="#520b0f" />
          <stop offset="100%" stopColor="#260305" />
        </radialGradient>

        <radialGradient id={innerGradId} cx="68%" cy="72%" r="76%">
          <stop offset="0%" stopColor="#741a1e" />
          <stop offset="100%" stopColor="#2d0507" />
        </radialGradient>

        <linearGradient id={rimGradId} x1="16%" y1="10%" x2="84%" y2="90%">
          <stop offset="0%" stopColor="rgba(255, 244, 214, 0.42)" />
          <stop offset="48%" stopColor="rgba(223, 196, 143, 0.08)" />
          <stop offset="100%" stopColor="rgba(0, 0, 0, 0.56)" />
        </linearGradient>

        {/* Top arc runs clockwise from 9 o'clock over 12 o'clock to 3 o'clock (upright). */}
        <path id={topArcId} d="M 18 50 A 32 32 0 1 1 82 50" />
        {/* Bottom arc runs counter-clockwise from 9 o'clock under 6 o'clock to 3 o'clock (upright). */}
        <path id={bottomArcId} d="M 18 50 A 32 32 0 0 0 82 50" />
      </defs>

      {/* Melted wax silhouette */}
      <path
        d={SEAL_OUTLINE_PATH}
        fill={`url(#${outerGradId})`}
        stroke={`url(#${rimGradId})`}
        strokeWidth="1.25"
      />

      {/* Raised outer wax collar */}
      <circle
        cx="50"
        cy="50"
        r="39.5"
        fill="none"
        stroke={`url(#${rimGradId})`}
        strokeWidth="3.2"
        opacity="0.72"
      />

      {/* Recessed signet well */}
      <circle
        cx="50"
        cy="50"
        r="36"
        fill={`url(#${innerGradId})`}
        stroke="rgba(223, 196, 143, 0.62)"
        strokeWidth="0.95"
      />

      {/* Milled inner ring */}
      <circle
        cx="50"
        cy="50"
        r="26"
        fill="none"
        stroke="rgba(223, 196, 143, 0.48)"
        strokeWidth="0.8"
        strokeDasharray="1.8 2.5"
      />

      {/* Upright upper & lower ring inscriptions */}
      <text className="fi-inv__seal-ring-text" fill="rgba(223, 196, 143, 0.88)">
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          PRIVATE &bull; ACCESS
        </textPath>
      </text>
      <text className="fi-inv__seal-ring-text" fill="rgba(223, 196, 143, 0.78)">
        <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
          ARENA &bull; EDITION
        </textPath>
      </text>

      {/* Debossed spade crest above wordmark */}
      <g transform="translate(43.5, 29.5)" style={{ color: '#dfc48f' }} opacity="0.92">
        <svg width="13" height="13" viewBox="0 0 24 24">
          <SuitGlyph suit="spade" size={24} />
        </svg>
      </g>

      {/* Embossed FiSOC wordmark */}
      <text
        x="50"
        y="55.2"
        textAnchor="middle"
        dominantBaseline="central"
        className="fi-inv__seal-wordmark"
        fill="rgba(16, 4, 5, 0.78)"
      >
        FiSOC
      </text>
      <text
        x="50"
        y="54"
        textAnchor="middle"
        dominantBaseline="central"
        className="fi-inv__seal-wordmark"
        fill="#f0d8a8"
      >
        FiSOC
      </text>

      {/* Fine bottom diamond accent */}
      <path d="M50 64.5 L53 67.5 L50 70.5 L47 67.5 Z" fill="#c6a56a" opacity="0.9" />
    </svg>
  );

  if (isGone) {
    return null;
  }

  return (
    <div className={`fi-inv__seal-anchor ${isBreaking ? 'is-breaking' : ''}`} aria-hidden="true">
      <div className="fi-inv__seal-halo" />

      {/* Split halves let the seal convincingly crack apart on click */}
      {isBreaking && !prefersReducedMotion ? (
        <div className="fi-inv__seal-split">
          <motion.div
            className="fi-inv__seal-half fi-inv__seal-half--left"
            initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            animate={{ x: -24, y: 18, rotate: -18, opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.56, ease: LUXURY_EASE }}
          >
            {sealGraphic}
          </motion.div>
          <motion.div
            className="fi-inv__seal-half fi-inv__seal-half--right"
            initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            animate={{ x: 26, y: 24, rotate: 22, opacity: 0, scale: 0.86 }}
            transition={{ duration: 0.56, ease: LUXURY_EASE }}
          >
            {sealGraphic}
          </motion.div>
          <motion.span
            className="fi-inv__seal-flash"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1.9, opacity: [0, 0.9, 0] }}
            transition={{ duration: 0.48, ease: 'easeOut' }}
          />
          <motion.span
            className="fi-inv__seal-crack"
            initial={{ opacity: 0, scaleY: 0.2 }}
            animate={{ opacity: [0, 1, 0], scaleY: 1.05 }}
            transition={{ duration: 0.34, ease: 'easeOut' }}
          />
        </div>
      ) : (
        <motion.div
          className="fi-inv__seal-whole"
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{
            scale: isBreaking ? 0.92 : 1,
            opacity: isBreaking ? 0 : 1,
          }}
          transition={{ duration: isBreaking ? 0.22 : 0.65, ease: LUXURY_EASE }}
        >
          {sealGraphic}
          <span className="fi-inv__seal-sheen" />
        </motion.div>
      )}
    </div>
  );
}

export function InvitationEnvelope({
  isOpen = true,
  autoDismissOnAccept = true,
  onOpen,
  onAccept,
  onSkip,
  onDismiss,
  showReplay = true,
  dismissLabel = 'Continue to Website',
}: InvitationEnvelopeProps) {
  const [stage, setStage] = useState<InvitationStage>('sealed');
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  const [entranceKey, setEntranceKey] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Reset stage and replay entrance cleanly during render when reopened.
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (isOpen) {
      setStage('sealed');
      setEntranceKey((k) => k + 1);
    }
  }

  const overlayRef = useRef<HTMLDivElement>(null);
  const acceptBtnRef = useRef<HTMLButtonElement>(null);
  const dismissBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const dismissedRef = useRef(false);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const triggerDismissOnce = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    clearTimers();
    onDismiss?.();
  }, [clearTimers, onDismiss]);

  // Reset dismiss guard when reopened.
  useEffect(() => {
    if (isOpen) {
      dismissedRef.current = false;
    }
  }, [isOpen]);

  // Track user's reduced-motion preference dynamically.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Clear any in-flight animation timers when closed.
  useEffect(() => {
    if (!isOpen) {
      clearTimers();
    }
  }, [isOpen, clearTimers]);

  // Cleanup timers on unmount.
  useEffect(() => clearTimers, [clearTimers]);

  // Lock page scroll while actively blocking, and unlock as soon as exiting/closed.
  const isExiting = stage === 'accepting' || stage === 'skipping';

  useEffect(() => {
    if (!isOpen || isExiting) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      previousFocusRef.current?.focus({ preventScroll: true });
    };
  }, [isExiting, isOpen]);

  const handleSkip = useCallback(() => {
    if (isExiting) return;
    clearTimers();
    if (stage !== 'accepted') {
      onSkip?.();
    }
    setStage('skipping');
    // Fail-safe ensures the overlay always clears even if animations fail.
    timersRef.current.push(
      window.setTimeout(
        () => {
          triggerDismissOnce();
        },
        prefersReducedMotion ? 180 : 380,
      ),
    );
  }, [clearTimers, isExiting, onSkip, prefersReducedMotion, stage, triggerDismissOnce]);

  // Keyboard interactions: Escape to skip/dismiss, Tab trapped cleanly inside overlay.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleSkip();
        return;
      }

      if (event.key !== 'Tab' || !overlayRef.current) return;

      const focusable = Array.from(
        overlayRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !overlayRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !overlayRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSkip, isOpen]);

  // Focus the primary action once the card settles or enters accepted state.
  useEffect(() => {
    if (stage === 'revealed') {
      const id = window.setTimeout(() => {
        acceptBtnRef.current?.focus({ preventScroll: true });
      }, prefersReducedMotion ? 40 : 420);
      return () => window.clearTimeout(id);
    }
    if (stage === 'accepted') {
      const id = window.setTimeout(() => {
        dismissBtnRef.current?.focus({ preventScroll: true });
      }, 120);
      return () => window.clearTimeout(id);
    }
  }, [stage, prefersReducedMotion]);

  const handleOpenEnvelope = useCallback(() => {
    if (stage !== 'sealed') return;
    clearTimers();
    onOpen?.();

    if (prefersReducedMotion) {
      setStage('revealed');
      return;
    }

    setStage('breaking');

    timersRef.current.push(
      window.setTimeout(() => {
        setStage('opening');
      }, 420),
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setStage('revealed');
      }, 1180),
    );
  }, [clearTimers, onOpen, prefersReducedMotion, stage]);

  const handleAcceptInvitation = useCallback(() => {
    if (stage !== 'revealed') return;
    clearTimers();
    onAccept?.();

    if (!autoDismissOnAccept) {
      setStage('accepted');
      return;
    }

    setStage('accepting');
    // Fail-safe ensures the homepage always becomes interactive even if animations fail.
    timersRef.current.push(
      window.setTimeout(
        () => {
          triggerDismissOnce();
        },
        prefersReducedMotion ? 240 : 1180,
      ),
    );
  }, [autoDismissOnAccept, clearTimers, onAccept, prefersReducedMotion, stage, triggerDismissOnce]);

  const handleReplay = useCallback(() => {
    clearTimers();
    dismissedRef.current = false;
    setStage('sealed');
    setEntranceKey((k) => k + 1);
  }, [clearTimers]);

  const isSealed = stage === 'sealed';
  const isAccepting = stage === 'accepting';
  const isFlapOpen =
    stage === 'opening' || stage === 'revealed' || stage === 'accepted' || isAccepting;
  const isCardEmerging = stage === 'opening';
  const isCardRevealed = stage === 'revealed' || stage === 'accepted' || isAccepting;

  const statusAnnouncement =
    stage === 'sealed'
      ? 'An exclusive FiSOC invitation envelope is ready to open.'
      : stage === 'breaking' || stage === 'opening'
        ? 'Opening your FiSOC invitation.'
        : stage === 'revealed'
          ? 'Invitation revealed: The tables are set. The house awaits. Welcome to the FiSOC Arena.'
          : stage === 'accepting' || stage === 'accepted'
            ? 'Invitation accepted. Entering the FiSOC Arena.'
            : 'Skipping invitation intro.';

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={overlayRef}
            className={`fi-inv ${isExiting ? 'is-exiting' : ''}`}
            role="dialog"
            aria-modal={!isExiting}
            aria-labelledby="fi-inv-title"
            data-stage={stage}
            initial={{ opacity: 0 }}
            animate={{
              opacity: isExiting ? 0 : 1,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion
                ? 0.2
                : stage === 'accepting'
                  ? 0.88
                  : stage === 'skipping'
                    ? 0.32
                    : 0.28,
              delay: stage === 'accepting' && !prefersReducedMotion ? 0.22 : 0,
              ease: LUXURY_EASE,
            }}
          >
            {/* Screen-reader live region for stage updates */}
            <span className="sr-only" aria-live="polite">
              {statusAnnouncement}
            </span>

            {/* Atmospheric layers */}
            <div className="fi-inv__backdrop" aria-hidden="true" />
            <div className="fi-inv__lattice" aria-hidden="true" />
            <div className="fi-inv__spotlight" aria-hidden="true" />
            <div className="fi-inv__grain" aria-hidden="true" />

            {/* Soft spreading antique-gold light veil during acceptance transition */}
            {isAccepting && !prefersReducedMotion && (
              <motion.div
                className="fi-inv__gold-wash"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.58 }}
                animate={{
                  opacity: [0, 0.52, 0],
                  scale: [0.58, 1.15, 1.42],
                }}
                transition={{
                  duration: 1.02,
                  times: [0, 0.42, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            )}

            {/* Subtle rotating guilloche rosette behind the envelope */}
            <div className="fi-inv__rosette" aria-hidden="true">
              <GuillocheRing size={620} tone="gold" />
            </div>

            {/* Drifting antique-gold dust motes (hidden under reduced motion) */}
            {!prefersReducedMotion && (
              <div className="fi-inv__motes" aria-hidden="true">
                {AMBIENT_MOTES.map((mote) => (
                  <motion.span
                    key={mote.id}
                    className="fi-inv__mote"
                    style={{
                      left: mote.left,
                      top: mote.top,
                      width: mote.size,
                      height: mote.size,
                    }}
                    animate={{
                      y: [0, -18, 0],
                      opacity: [0.12, 0.55, 0.12],
                    }}
                    transition={{
                      duration: mote.duration,
                      delay: mote.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
            )}

            {/* Refined outer vignette border & corner brackets */}
            <div className="fi-inv__frame" aria-hidden="true">
              <CornerFiligree position="tl" size={34} tone="gold" className="fi-inv__frame-corner fi-inv__frame-corner--tl" />
              <CornerFiligree position="tr" size={34} tone="gold" className="fi-inv__frame-corner fi-inv__frame-corner--tr" />
              <CornerFiligree position="bl" size={34} tone="gold" className="fi-inv__frame-corner fi-inv__frame-corner--bl" />
              <CornerFiligree position="br" size={34} tone="gold" className="fi-inv__frame-corner fi-inv__frame-corner--br" />
            </div>

            {/* Top utility bar — gently appears over the empty table before the slide */}
            <motion.header
              className="fi-inv__topbar"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.52,
                delay: prefersReducedMotion ? 0 : 0.25,
                ease: LUXURY_EASE,
              }}
            >
              <div className="fi-inv__brand" aria-hidden="true">
                <SuitGlyph suit="spade" size={14} className="fi-inv__brand-suit" />
                <span>FiSOC</span>
                <span className="fi-inv__brand-dot" />
                <span className="fi-inv__brand-sub">Arena</span>
              </div>

              <button
                type="button"
                className="fi-inv__skip"
                onClick={handleSkip}
                aria-label="Skip invitation intro"
              >
                <span>Skip Intro</span>
                <X size={14} aria-hidden="true" />
              </button>
            </motion.header>

            {/* Center theatrical stage */}
            <div className="fi-inv__content" key={entranceKey}>
              {/* Pre-open editorial heading — reveals after the envelope settles */}
              <motion.div
                className="fi-inv__intro"
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
                animate={{
                  opacity: isSealed ? 1 : 0,
                  y: isSealed ? 0 : -14,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.2 : isSealed ? 0.9 : 0.38,
                  delay: prefersReducedMotion ? 0 : isSealed ? 3.25 : 0,
                  ease: LUXURY_EASE,
                }}
                aria-hidden={!isSealed}
              >
                <p className="fi-inv__eyebrow">
                  <span className="fi-inv__eyebrow-line" aria-hidden="true" />
                  <span>AN EXCLUSIVE INVITATION</span>
                  <span className="fi-inv__eyebrow-line" aria-hidden="true" />
                </p>
                <h1 id="fi-inv-title" className="fi-inv__headline">
                  You are cordially invited to enter the{' '}
                  <em>FiSOC Arena.</em>
                </h1>
              </motion.div>

              {/* 3D Interactive Envelope Stage — slides from far off-screen across the table */}
              <motion.div
                className="fi-inv__stage"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 1,
                        x: '-115vw',
                        y: '7vh',
                        rotate: -17,
                        scale: 0.9,
                      }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }
                    : stage === 'sealed'
                      ? {
                          opacity: 1,
                          x: ['-115vw', '1.8vw', '-0.3vw', '0vw'],
                          y: ['7vh', '-0.7vh', '0.12vh', '0vh'],
                          rotate: [-17, 1.8, -1.4, -1.1],
                          scale: [0.9, 1.01, 1, 1],
                        }
                      : {
                          opacity: isAccepting ? 0 : 1,
                          x: '0vw',
                          y: isAccepting
                            ? 118
                            : isCardRevealed
                              ? 102
                              : isCardEmerging
                                ? 48
                                : 0,
                          rotate: 0,
                          scale: isAccepting ? 0.985 : 1,
                        }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.2, ease: LUXURY_EASE }
                    : stage === 'sealed'
                      ? {
                          duration: 2.8,
                          delay: 0.65,
                          times: [0, 0.68, 0.88, 1],
                          ease: [0.25, 0.85, 0.32, 1],
                        }
                      : {
                          duration: isAccepting ? 0.72 : 0.72,
                          ease: LUXURY_EASE,
                        }
                }
              >
                {/* Warm candlelight glow under the envelope */}
                <div className="fi-inv__envelope-glow" aria-hidden="true" />

                {/* Subtle trailing light swipe right behind the slid envelope */}
                {!prefersReducedMotion && isSealed && (
                  <motion.div
                    className="fi-inv__swipe-trail"
                    aria-hidden="true"
                    initial={{ opacity: 0, x: '-26%', scaleX: 1.35 }}
                    animate={{
                      opacity: [0, 0.5, 0],
                      x: ['-26%', '6%', '22%'],
                      scaleX: [1.45, 0.95, 0.6],
                    }}
                    transition={{
                      duration: 2.45,
                      delay: 0.72,
                      times: [0, 0.48, 1],
                      ease: [0.25, 0.85, 0.32, 1],
                    }}
                  />
                )}

                <div
                  className={`fi-inv__envelope ${isSealed ? 'is-interactive' : ''} ${isFlapOpen ? 'is-open' : ''}`}
                  role={isSealed ? 'button' : undefined}
                  tabIndex={isSealed ? 0 : -1}
                  aria-label={isSealed ? 'Open your FiSOC invitation envelope' : undefined}
                  onClick={isSealed ? handleOpenEnvelope : undefined}
                  onKeyDown={
                    isSealed
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleOpenEnvelope();
                          }
                        }
                      : undefined
                  }
                >
                  {/* 1. Envelope interior back panel */}
                  <div className="fi-inv__env-back" aria-hidden="true">
                    <div className="fi-inv__env-back-pattern" />
                  </div>

                  {/* 2. Emerging ivory invitation card */}
                  <motion.article
                    className={`fi-inv__card ${isCardRevealed ? 'is-revealed' : ''}`}
                    aria-label="FiSOC Arena Invitation Card"
                    aria-hidden={!isCardRevealed}
                    initial={false}
                    animate={
                      isAccepting
                        ? {
                            y: '-53%',
                            scale: 1.05,
                            opacity: 0,
                          }
                        : isCardRevealed
                          ? {
                              y: '-46%',
                              scale: 1.03,
                              opacity: 1,
                            }
                          : isCardEmerging
                            ? {
                                y: '-38%',
                                scale: 0.97,
                                opacity: 1,
                              }
                            : {
                                y: '4%',
                                scale: 0.94,
                                opacity: 0.98,
                              }
                    }
                    transition={{
                      duration: prefersReducedMotion
                        ? 0.18
                        : isAccepting
                          ? 0.58
                          : isCardRevealed
                            ? 0.78
                            : 0.72,
                      delay: isCardEmerging ? 0.28 : 0,
                      ease: LUXURY_EASE,
                    }}
                  >
                    <div className="fi-inv__card-border" aria-hidden="true">
                      <CornerFiligree position="tl" size={20} tone="oxblood" className="fi-inv__card-corner fi-inv__card-corner--tl" />
                      <CornerFiligree position="tr" size={20} tone="oxblood" className="fi-inv__card-corner fi-inv__card-corner--tr" />
                      <CornerFiligree position="bl" size={20} tone="oxblood" className="fi-inv__card-corner fi-inv__card-corner--bl" />
                      <CornerFiligree position="br" size={20} tone="oxblood" className="fi-inv__card-corner fi-inv__card-corner--br" />
                    </div>

                    <div className="fi-inv__card-grain" aria-hidden="true" />

                    <AnimatePresence mode="wait">
                      {stage !== 'accepted' ? (
                        <motion.div
                          key="invitation-copy"
                          className="fi-inv__card-body"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{
                            opacity: isCardRevealed ? 1 : 0,
                            y: isCardRevealed ? 0 : 8,
                          }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{
                            duration: prefersReducedMotion ? 0.15 : 0.55,
                            delay: isCardRevealed ? 0.18 : 0,
                            ease: LUXURY_EASE,
                          }}
                        >
                          <div className="fi-inv__card-crest" aria-hidden="true">
                            <SuitGlyph suit="spade" size={14} />
                            <span>FiSOC &bull; PRIVATE ADMISSION</span>
                            <SuitGlyph suit="diamond" size={11} />
                          </div>

                          <p className="fi-inv__card-heading">
                            THE TABLES ARE SET.
                            <br />
                            THE HOUSE AWAITS.
                          </p>

                          <LedgerDivider suit="diamond" tone="oxblood" compact className="fi-inv__card-divider" />

                          <p className="fi-inv__card-welcome">
                            Welcome to the <em>FiSOC Arena.</em>
                          </p>

                          <button
                            ref={acceptBtnRef}
                            type="button"
                            className="fi-inv__accept-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAcceptInvitation();
                            }}
                            tabIndex={isCardRevealed ? 0 : -1}
                          >
                            <span>ACCEPT INVITATION</span>
                          </button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="accepted-state"
                          className="fi-inv__card-body fi-inv__card-body--accepted"
                          initial={{ opacity: 0, scale: 0.96, y: 8 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: prefersReducedMotion ? 0.15 : 0.48, ease: LUXURY_EASE }}
                        >
                          <span className="fi-inv__accepted-badge" aria-hidden="true">
                            <Check size={20} strokeWidth={2.4} />
                          </span>

                          <p className="fi-inv__accepted-eyebrow">INVITATION ACCEPTED</p>
                          <p className="fi-inv__card-heading fi-inv__card-heading--sm">
                            Your seat at the table is reserved.
                          </p>

                          <LedgerDivider suit="spade" tone="oxblood" compact className="fi-inv__card-divider" />

                          <p className="fi-inv__accepted-note">
                            Welcome to the FiSOC Arena.
                          </p>

                          <div className="fi-inv__accepted-actions">
                            <button
                              ref={dismissBtnRef}
                              type="button"
                              className="fi-inv__accept-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                triggerDismissOnce();
                              }}
                            >
                              <span>{dismissLabel}</span>
                            </button>

                            {showReplay && (
                              <button
                                type="button"
                                className="fi-inv__replay-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleReplay();
                                }}
                              >
                                <RotateCcw size={13} aria-hidden="true" />
                                <span>Replay</span>
                              </button>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>

                  {/* 3. Envelope front pocket folds */}
                  <div className="fi-inv__env-front" aria-hidden="true">
                    <div className="fi-inv__fold fi-inv__fold--left" />
                    <div className="fi-inv__fold fi-inv__fold--right" />
                    <div className="fi-inv__fold fi-inv__fold--bottom" />

                    {/* Razor-thin antique-gold inner pocket seam SVG */}
                    <svg
                      className="fi-inv__pocket-trim"
                      viewBox="0 0 100 64"
                      preserveAspectRatio="none"
                    >
                      <line x1="0" y1="0" x2="50" y2="35" stroke="url(#fi-pocket-gold)" strokeWidth="0.45" />
                      <line x1="100" y1="0" x2="50" y2="35" stroke="url(#fi-pocket-gold)" strokeWidth="0.45" />
                      <line x1="0" y1="64" x2="48" y2="33" stroke="rgba(198,165,106,0.28)" strokeWidth="0.3" />
                      <line x1="100" y1="64" x2="52" y2="33" stroke="rgba(198,165,106,0.28)" strokeWidth="0.3" />
                      <defs>
                        <linearGradient id="fi-pocket-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="rgba(198,165,106,0.28)" />
                          <stop offset="50%" stopColor="rgba(223,196,143,0.72)" />
                          <stop offset="100%" stopColor="rgba(198,165,106,0.28)" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <div className="fi-inv__pocket-monogram">
                      <span>FiSOC</span>
                      <span className="fi-inv__pocket-sep">&bull;</span>
                      <span>CCOEW</span>
                    </div>
                  </div>

                  {/* 4. Top hinged 3D envelope flap */}
                  <div className="fi-inv__flap-wrap" aria-hidden="true">
                    <motion.div
                      className="fi-inv__flap"
                      initial={false}
                      animate={{
                        rotateX: isFlapOpen ? -178 : 0,
                      }}
                      transition={{
                        duration: prefersReducedMotion ? 0.15 : 0.78,
                        ease: LUXURY_EASE,
                      }}
                    >
                      {/* Outer matte-charcoal flap face */}
                      <div className="fi-inv__flap-face fi-inv__flap-face--outer">
                        <svg
                          className="fi-inv__flap-trim"
                          viewBox="0 0 100 58"
                          preserveAspectRatio="none"
                        >
                          <path
                            d="M 1.5 1 L 50 56 L 98.5 1"
                            fill="none"
                            stroke="url(#fi-flap-gold)"
                            strokeWidth="0.7"
                          />
                          <path
                            d="M 5 1 L 50 51.5 L 95 1"
                            fill="none"
                            stroke="rgba(198,165,106,0.22)"
                            strokeWidth="0.35"
                            strokeDasharray="1.4 1.4"
                          />
                          <defs>
                            <linearGradient id="fi-flap-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="rgba(198,165,106,0.3)" />
                              <stop offset="50%" stopColor="rgba(223,196,143,0.9)" />
                              <stop offset="100%" stopColor="rgba(198,165,106,0.3)" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>

                      {/* Inner deep-oxblood velvet flap lining revealed on open */}
                      <div className="fi-inv__flap-face fi-inv__flap-face--inner">
                        <div className="fi-inv__flap-liner-pattern" />
                      </div>
                    </motion.div>
                  </div>

                  {/* 5. Center embossed FiSOC wax seal */}
                  <FiSOCWaxSeal stage={stage} prefersReducedMotion={prefersReducedMotion} />
                </div>
              </motion.div>

              {/* Interactive CTA beneath envelope — reveals after the heading */}
              <motion.div
                className="fi-inv__cta-wrap"
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
                animate={{
                  opacity: isSealed ? 1 : 0,
                  y: isSealed ? 0 : 12,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.2 : isSealed ? 0.8 : 0.28,
                  delay: prefersReducedMotion ? 0 : isSealed ? 3.65 : 0,
                  ease: LUXURY_EASE,
                }}
                aria-hidden={!isSealed}
              >
                <button
                  type="button"
                  className="fi-inv__cta"
                  onClick={handleOpenEnvelope}
                  tabIndex={isSealed ? 0 : -1}
                  disabled={!isSealed}
                >
                  <SuitGlyph suit="diamond" size={10} className="fi-inv__cta-pip" />
                  <span>OPEN YOUR INVITATION</span>
                  <SuitGlyph suit="diamond" size={10} className="fi-inv__cta-pip" />
                </button>
                <p className="fi-inv__hint">Click the wax seal or press Enter</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default InvitationEnvelope;

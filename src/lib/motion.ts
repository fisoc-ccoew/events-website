/**
 * Shared Motion configuration and subtle luxury easing curves.
 * Keep durations restrained so the experience feels calm, weighted, and editorial.
 */

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const FADE_UP_INITIAL = { opacity: 0, y: 20 };
export const FADE_UP_ANIMATE = { opacity: 1, y: 0 };

export const VIEWPORT_ONCE = { once: true, amount: 0.15 } as const;

export const heroStagger = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.09,
        delayChildren: 0.06,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.62, ease: LUXURY_EASE },
    },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const revealItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.56, ease: LUXURY_EASE },
  },
};

export const cardFadeUp = {
  hidden: { opacity: 0, y: 22, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.52, ease: LUXURY_EASE },
  },
};

export const modalBackdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.24, ease: LUXURY_EASE } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: LUXURY_EASE } },
};

export const modalPanel = {
  hidden: { opacity: 0, scale: 0.95, y: 14 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.32, ease: LUXURY_EASE },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 10,
    transition: { duration: 0.2, ease: LUXURY_EASE },
  },
};

export const drawerPanel = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { duration: 0.34, ease: LUXURY_EASE },
  },
  exit: {
    x: '100%',
    transition: { duration: 0.24, ease: LUXURY_EASE },
  },
};

export const cardHoverTransition = {
  duration: 0.32,
  ease: LUXURY_EASE,
};

/**
 * Shared Motion configuration and subtle luxury easing curves.
 * Keep durations restrained so the experience feels calm, weighted, and editorial.
 */

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const FADE_UP_INITIAL = { opacity: 0, y: 20 };
export const FADE_UP_ANIMATE = { opacity: 1, y: 0 };

export const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;

export const heroStagger = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.08,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: LUXURY_EASE },
    },
  },
};

export const cardHoverTransition = {
  duration: 0.32,
  ease: LUXURY_EASE,
};

/** Shared motion tokens (mirrors majn35.ir): micro 150ms, UI 300-450ms, hero 700-1200ms. */
export const EASE_ENTER = [0.16, 1, 0.3, 1] as const;
export const EASE_EXIT = [0.7, 0, 0.84, 1] as const;

export const DURATION = {
  micro: 0.15,
  ui: 0.36,
  uiLong: 0.45,
  hero: 0.8,
} as const;

export const TRANSITION_ENTER = { duration: DURATION.ui, ease: EASE_ENTER } as const;
export const TRANSITION_EXIT = { duration: DURATION.micro, ease: EASE_EXIT } as const;

/** Route/page transition: quick exit, soft rise-in. */
export const pageVariants = {
  initial: { opacity: 0, y: 14, scale: 0.995 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: DURATION.uiLong, ease: EASE_ENTER } },
  exit: { opacity: 0, y: -6, transition: TRANSITION_EXIT },
} as const;

/** Staggered list/card reveal helpers. */
export const staggerContainer = (stagger = 0.06, delayChildren = 0.04) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});
export const staggerItem = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.ui, ease: EASE_ENTER } },
} as const;

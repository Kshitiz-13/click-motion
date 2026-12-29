import type { Easing } from "motion";

/**
 * The one motion scale. Effects name a token and never write a number, so the
 * whole set can be retimed here. Values are in seconds, as Motion expects.
 */
export const DURATION = {
  /** Small things people click often: menu, copy, close. */
  fast: 0.25,
  /** A single there-and-back move. */
  medium: 0.35,
  slow: 0.4,
  /** The longest a plain response may take. */
  verySlow: 0.5,
  /** Several swings, or a full turn. */
  gesture: 0.6,
  /** Pieces that fly, fall or go all the way round. */
  flight: 0.8,
} as const;

/** Delay between neighbours. Delays are counted in these steps. */
export const STAGGER = 0.04;

export const EASE = {
  /** The default: answers the click at once, then settles. */
  smoothOut: [0.22, 1, 0.36, 1],
  /** Something already on screen going to a new place. */
  inOut: [0.77, 0, 0.175, 1],
  /** Between two poses of a swing. Rests at each end, as a pendulum does. */
  swing: [0.37, 0, 0.63, 1],
  /** Fades, and paths that already carry their own physics. */
  linear: "linear",
} satisfies Record<string, Easing>;

/** How small a piece starts when it pops in. Never 0: nothing appears from nowhere. */
export const POP_FROM = 0.25;

export type DurationName = keyof typeof DURATION;
export type EaseName = keyof typeof EASE;

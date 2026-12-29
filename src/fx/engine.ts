import { animate } from "motion/mini";
import { DURATION, EASE, STAGGER, type DurationName, type EaseName } from "./tokens";

export type Keyframes = Record<string, (string | number)[]>;

export interface Timing {
  duration: DurationName;
  /** One curve for every step between keyframes, or one curve per step. */
  ease?: EaseName | EaseName[];
  /** Wait before starting, in STAGGER steps. */
  delay?: number;
  /** Position of each keyframe, from 0 to 1. Even when left out. */
  times?: number[];
}

/** Playback speed. 1 is real time, 0.1 is for inspecting an effect. */
export const settings = { speed: 1 };

export const seconds = (value: number) => value / settings.speed;

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Animate a node and leave it on its last keyframe. */
export function run(node: Element, keyframes: Keyframes, { duration, ease = "smoothOut", delay = 0, times }: Timing) {
  const steps = typeof ease === "string" ? [ease] : ease;
  return animate(node, keyframes, {
    duration: seconds(DURATION[duration]),
    delay: seconds(delay * STAGGER),
    ease: steps.map((name) => EASE[name]) as never, // Motion types reject readonly curves.
    ...(times && { times }),
  });
}

/** Animate a throwaway node, then remove it, or the wrapper it sits in. */
export function runOnce(node: Element, keyframes: Keyframes, timing: Timing, wrapper = node) {
  run(node, keyframes, timing).finished.then(() => wrapper.remove());
}

type Styled = HTMLElement | SVGElement;
const moving = new WeakMap<Styled, ReturnType<typeof animate>>();

/** The same keyframes, but leaving from where the node is on screen right now. */
function fromCurrentPose(node: Styled, keyframes: Keyframes): Keyframes {
  const now = getComputedStyle(node);
  return Object.fromEntries(
    Object.entries(keyframes).map(([property, [, ...rest]]) => [property, [now[property as "transform"], ...rest]]),
  );
}

/**
 * Animate a node that stays on the page: the control, its icon, or part of it.
 *
 * Clicked again part-way, a swing carries on from its current pose. A one-way
 * move, such as a full turn, has no pose to return to, so it is left to finish.
 */
export function move(node: Styled, keyframes: Keyframes, timing: Timing) {
  const previous = moving.get(node);
  if (previous) {
    if (Object.values(keyframes).some((frames) => frames.length < 3)) return;
    keyframes = fromCurrentPose(node, keyframes);
    previous.cancel();
  }

  const current = run(node, keyframes, previous ? { ...timing, delay: 0 } : timing);
  moving.set(node, current);
  current.finished.then(() => {
    if (moving.get(node) !== current) return;
    moving.delete(node);
    // Hand the styles back to the stylesheet, so :active and :hover keep working.
    for (const property of Object.keys(keyframes)) node.style[property as "transform"] = "";
  });
}

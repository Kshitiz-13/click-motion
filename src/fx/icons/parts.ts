import type { Keyframes, Timing } from "../engine";
import { POP_FROM, type DurationName, type EaseName } from "../tokens";

/**
 * A small vocabulary for moving the parts of one icon.
 *
 * Coordinates are the icon's own 24 x 24 grid. `on` lists path positions in the
 * svg, in source order.
 */
export interface Part {
  on: number[] | "all";
  keyframes: Keyframes;
  timing: Timing;
  origin: string;
  /** Extra delay from one path in `on` to the next, in STAGGER steps. */
  stagger: number;
}

type Target = Part["on"];
type Pair = [x: number, y: number];
type Options = Partial<Omit<Timing, "duration">> & { origin?: string; stagger?: number };

const CENTRE = "12px 12px";

/** The first pose is struck at once. The rest swing from one to the next. */
const struck = (poses: number): EaseName[] => ["smoothOut", ...Array<EaseName>(Math.max(poses - 2, 0)).fill("swing")];

function part(on: Target, keyframes: Keyframes, duration: DurationName, options: Options = {}): Part {
  const { origin = CENTRE, stagger = 0, ...timing } = options;
  const poses = Object.values(keyframes)[0].length;
  return { on, keyframes, origin, stagger, timing: { duration, ease: struck(poses), ...timing } };
}

/** Step through full CSS transforms, for moves the helpers below cannot say. */
export const pose = (on: Target, transform: string[], duration: DurationName, options?: Options) =>
  part(on, { transform }, duration, options);

export const turn = (on: Target, degrees: number[], duration: DurationName, options?: Options) =>
  pose(
    on,
    degrees.map((d) => `rotate(${d}deg)`),
    duration,
    options,
  );

export const shift = (on: Target, path: Pair[], duration: DurationName, options?: Options) =>
  pose(
    on,
    path.map(([x, y]) => `translate(${x}px,${y}px)`),
    duration,
    options,
  );

export const scale = (on: Target, sizes: (number | Pair)[], duration: DurationName, options?: Options) =>
  pose(
    on,
    sizes.map((size) => `scale(${[size].flat().join()})`),
    duration,
    options,
  );

export const fade = (on: Target, opacity: number[], duration: DurationName, options?: Options) =>
  part(on, { opacity }, duration, { ease: "linear", ...options });

/** Stroke the path on, as if by pen. */
export const draw = (on: Target, duration: DurationName, options?: Options) =>
  part(on, { strokeDasharray: ["0 1", "1 1"] }, duration, options);

/** Appear with a small overshoot, turning into place from `from` degrees. */
export const pop = (on: Target, duration: DurationName, { from = 0, ...options }: Options & { from?: number } = {}) =>
  part(
    on,
    {
      transform: [`scale(${POP_FROM}) rotate(${from}deg)`, "scale(1.25) rotate(0deg)", "scale(1) rotate(0deg)"],
      opacity: [0, 1, 1],
    },
    duration,
    options,
  );

/** Fade in while sliding into place from an offset. */
export const enter = (on: Target, [x, y]: Pair, duration: DurationName, options?: Options) =>
  part(on, { transform: [`translate(${x}px,${y}px)`, "translate(0px,0px)"], opacity: [0, 1] }, duration, options);

/** Leave in one direction and come back from the other. */
export const passThrough = (on: Target, [x, y]: Pair, duration: DurationName) =>
  part(
    on,
    {
      transform: ["translate(0px,0px)", `translate(${x}px,${y}px)`, `translate(${-x}px,${-y}px)`, "translate(0px,0px)"],
      opacity: [1, 0, 0, 1],
    },
    duration,
    { times: [0, 0.4, 0.41, 1], ease: ["smoothOut", "linear", "smoothOut"] },
  );

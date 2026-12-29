import { EASE_IN_OUT, EASE_OUT, move, type Keyframes, type Timing } from "./engine";

/**
 * Animations for the inside of Tabler icons (MIT). Each one moves named parts
 * of a single icon, so it must sit on that icon.
 *
 * Coordinates are the icon's own 24 x 24 grid. Parts are path positions in the
 * svg, in source order. A path may appear in one part only.
 */
interface Part {
  on: number[] | "all";
  keyframes: Keyframes;
  timing: Timing;
  origin?: string;
  /** Seconds between one path in `on` and the next. */
  stagger?: number;
}
type Pair = [x: number, y: number];
type Options = Partial<Timing> & { stagger?: number };

const CENTRE = "12px 12px";

const part = (
  on: Part["on"], keyframes: Keyframes, duration: number, origin: string, { stagger, ...timing }: Options = {},
): Part => ({ on, keyframes, origin, stagger, timing: { duration, ease: "easeInOut", ...timing } });

const turn = (on: Part["on"], degrees: number[], duration: number, origin = CENTRE, o?: Options) =>
  part(on, { transform: degrees.map((d) => `rotate(${d}deg)`) }, duration, origin, o);

const shift = (on: Part["on"], path: Pair[], duration: number, o?: Options) =>
  part(on, { transform: path.map(([x, y]) => `translate(${x}px,${y}px)`) }, duration, CENTRE, o);

const scale = (on: Part["on"], sizes: (number | Pair)[], duration: number, origin = CENTRE, o?: Options) =>
  part(on, { transform: sizes.map((s) => `scale(${s})`) }, duration, origin, o);

const pose = (on: Part["on"], transforms: string[], duration: number, origin = CENTRE, o?: Options) =>
  part(on, { transform: transforms }, duration, origin, o);

const blink = (on: Part["on"], opacity: number[], duration: number, o?: Options) =>
  part(on, { opacity }, duration, CENTRE, { ease: "linear", ...o });

/** Stroke the path on, as if by pen. */
const draw = (on: Part["on"], duration: number, o?: Options) =>
  part(on, { strokeDasharray: ["0 1", "1 1"] }, duration, CENTRE, { ease: EASE_OUT, ...o });

/** Leave in one direction and come back from the other. */
const passThrough = (on: Part["on"], x: number, y: number, duration = 0.5): Part =>
  part(on, {
    transform: [`translate(0px,0px)`, `translate(${x}px,${y}px)`, `translate(${-x}px,${-y}px)`, `translate(0px,0px)`],
    opacity: [1, 0, 0, 1],
  }, duration, CENTRE, { times: [0, 0.45, 0.46, 1], ease: ["easeIn", "linear", EASE_OUT] });

const iconParts = {
  /* Everyday actions */
  bell: [turn([0], [0, 14, -12, 8, -5, 0], 0.7, "12px 3px"), turn([1], [0, -18, 20, -12, 7, 0], 0.7, "12px 5px")],
  trash: [
    pose([0, 4], ["translateY(0px) rotate(0deg)", "translateY(-2px) rotate(16deg)", "translateY(-2px) rotate(16deg)", "translateY(0px) rotate(0deg)"], 0.6, "20px 7px", { times: [0, 0.35, 0.6, 1] }),
    scale([1, 2], [1, [1, 0.5], 1], 0.6, "12px 17px"),
  ],
  copy: [shift([0], [[0, 0], [1.5, 1.5], [0, 0]], 0.4), shift([1], [[0, 0], [-1.5, -1.5], [0, 0]], 0.4)],
  search: [shift("all", [[0, 0], [2, -2], [4, 1], [1, 3], [0, 0]], 0.7)],
  settings: [turn([0], [0, 90], 0.6, CENTRE, { ease: EASE_IN_OUT }), scale([1], [1, 0.7, 1], 0.6)],
  refresh: [turn("all", [0, 360], 0.65, CENTRE, { ease: EASE_IN_OUT })],
  tick: [draw([0], 0.35)],
  plus: [turn("all", [0, 90], 0.35, CENTRE, { ease: EASE_OUT })],
  close: [turn("all", [0, 90], 0.35, CENTRE, { ease: EASE_OUT })],
  menu: [scale("all", [1, [0.4, 1], 1], 0.4, "4px 12px", { stagger: 0.06 })],
  pencil: [pose("all", ["translate(0px,0px) rotate(0deg)", "translate(1px,0px) rotate(-10deg)", "translate(2px,0px) rotate(6deg)", "translate(3px,0px) rotate(-8deg)", "translate(0px,0px) rotate(0deg)"], 0.7, "4px 20px")],
  scissors: [turn([0, 2], [0, -20, 0, -20, 0], 0.55), turn([1, 3], [0, 20, 0, 20, 0], 0.55)],
  paperclip: [draw([0], 0.7, { ease: EASE_IN_OUT })],
  printer: [
    shift([0, 1], [[0, 0], [0, 0.7], [0, 0], [0, 0.7], [0, 0]], 0.6),
    scale([2], [[1, 0], [1, 0.5], [1, 0.5], 1], 0.6, "12px 13px", { times: [0, 0.35, 0.5, 1] }),
  ],
  filter: [scale([0], [1, [0.75, 1.08], [1.06, 0.96], 1], 0.45)],
  sliders: [
    scale([0, 1, 2], [1, [-1, 1], 1], 0.8),
    scale([3, 4, 5], [1, [-1, 1], 1], 0.8, CENTRE, { delay: 0.07 }),
    scale([6, 7, 8], [1, [-1, 1], 1], 0.8, CENTRE, { delay: 0.14 }),
  ],

  /* Moving things in and out */
  download: [shift([1, 2], [[0, 0], [0, -2], [0, 3], [0, 0]], 0.5), shift([0], [[0, 0], [0, 0], [0, 1.2], [0, 0]], 0.5)],
  upload: [passThrough([1, 2], 0, -7)],
  "cloud-upload": [passThrough([1, 2], 0, -6), shift([0], [[0, 0], [0, -1], [0, 0]], 0.5)],
  send: [passThrough("all", 12, -12, 0.6)],
  external: [passThrough([1, 2], 5, -5, 0.45)],
  login: [shift([1, 2], [[0, 0], [4, 0], [-1.5, 0], [0, 0]], 0.5)],
  logout: [shift([1, 2], [[0, 0], [-3, 0], [2.5, 0], [0, 0]], 0.5)],
  mail: [scale([1], [1, [1, -0.6], [1, -0.6], 1], 0.65, "12px 7px", { times: [0, 0.35, 0.6, 1] })],
  archive: [shift([0], [[0, 0], [0, -2.5], [0, 0]], 0.45), scale([2], [1, [0.3, 1], 1], 0.45)],
  share: [draw([3, 4], 0.35), scale([1, 2], [0, 0, 1.15, 1], 0.6, "18px 12px", { times: [0, 0.35, 0.75, 1] }), scale([0], [1, 1.2, 1], 0.3, "6px 12px")],
  link: [shift([1], [[0, 0], [2, -2], [0, 0]], 0.45), shift([2], [[0, 0], [-2, 2], [0, 0]], 0.45), scale([0], [1, 0.4, 1], 0.45)],
  cart: [pose("all", ["translateX(0px) rotate(0deg)", "translateX(-2px) rotate(-6deg)", "translateX(4px) rotate(4deg)", "translateX(0px) rotate(0deg)"], 0.55, "12px 20px")],
  card: [shift("all", [[0, 0], [0, -2.5], [0, 2], [0, 0]], 0.5, { stagger: 0.02 })],
  gift: [
    pose([0, 3], ["translateY(0px) rotate(0deg)", "translateY(-3px) rotate(-10deg)", "translateY(-2px) rotate(6deg)", "translateY(0px) rotate(0deg)"], 0.6),
    scale([1, 2], [1, [1.04, 0.92], 1], 0.6, "12px 21px"),
  ],

  /* Likes and places */
  heart: [scale([0], [1, 0.8, 1.2, 0.95, 1], 0.5)],
  star: [pose([0], ["rotate(0deg) scale(1)", "rotate(36deg) scale(0.75)", "rotate(72deg) scale(1)"], 0.55, "12px 12.5px")],
  bookmark: [pose([0], ["translateY(0px) scaleY(1)", "translateY(-3px) scaleY(1.05)", "translateY(1px) scaleY(0.94)", "translateY(0px) scaleY(1)"], 0.45)],
  like: [turn([0], [0, -20, 5, 0], 0.5, "5px 20px")],
  trophy: [pose("all", ["translateY(0px) rotate(0deg)", "translateY(-3px) rotate(-8deg)", "translateY(-3px) rotate(8deg)", "translateY(0px) rotate(0deg)"], 0.6, "12px 21px")],
  flag: [pose([0], ["skewY(0deg)", "skewY(10deg)", "skewY(-8deg)", "skewY(5deg)", "skewY(0deg)"], 0.8, "5px 10px")],
  "map-pin": [pose("all", ["translateY(0px) scale(1,1)", "translateY(-5px) scale(0.96,1.04)", "translateY(0px) scale(1.08,0.9)", "translateY(0px) scale(1,1)"], 0.55, "12px 21px")],
  home: [shift([0], [[0, 0], [0, -2.5], [0, 0]], 0.45), draw([2], 0.5)],
  world: [scale([3, 4], [1, [-1, 1]], 0.7, CENTRE, { ease: EASE_IN_OUT })],
  compass: [turn([0], [0, 220, 160, 180], 0.9, CENTRE, { times: [0, 0.5, 0.75, 1] })],
  rocket: [
    shift([0, 2], [[0, 0], [-1.5, 1.5], [4, -4], [0, 0]], 0.7),
    pose([1], ["translate(0px,0px) scale(1)", "translate(-1.5px,1.5px) scale(0.7)", "translate(3px,-3px) scale(1.35)", "translate(0px,0px) scale(1)"], 0.7, "8px 16px"),
  ],

  /* People and messages */
  phone: [turn([0], [0, -14, 12, -12, 10, 0], 0.6)],
  message: [pose([0], ["scale(1) rotate(0deg)", "scale(0.85) rotate(-6deg)", "scale(1.06) rotate(3deg)", "scale(1) rotate(0deg)"], 0.45, "4px 20px")],
  "user-plus": [pose([1, 2], ["rotate(0deg) scale(1)", "rotate(90deg) scale(1.25)", "rotate(180deg) scale(1)"], 0.5, "19px 19px"), shift([0, 3], [[0, 0], [-1, 0], [0, 0]], 0.5)],
  users: [part([2, 3], { transform: ["translateX(-4px)", "translateX(0px)"], opacity: [0, 1] }, 0.45, CENTRE, { ease: EASE_OUT, stagger: 0.05 })],

  /* Time, light and weather */
  clock: [turn([1], [0, 360], 0.75, CENTRE, { ease: EASE_IN_OUT })],
  calendar: [shift([1, 2], [[0, 0], [0, -2], [0, 0]], 0.4, { stagger: 0.07 }), draw([3], 0.45)],
  hourglass: [turn("all", [0, 180], 0.65, CENTRE, { ease: EASE_IN_OUT })],
  sun: [turn([1], [0, 90], 0.7, CENTRE, { ease: EASE_IN_OUT }), scale([0], [1, 0.75, 1], 0.7)],
  moon: [turn([0], [0, -24, 10, 0], 0.65)],
  bulb: [part([0], { opacity: [0, 1], transform: ["scale(0.75)", "scale(1)"] }, 0.45, CENTRE, { ease: EASE_OUT }), blink([1], [1, 0.4, 1], 0.3)],
  bolt: [blink([0], [1, 0.15, 1, 0.3, 1], 0.45)],
  flame: [pose([0], ["scale(1,1) skewX(0deg)", "scale(0.92,1.1) skewX(5deg)", "scale(1.05,0.93) skewX(-5deg)", "scale(0.97,1.05) skewX(2deg)", "scale(1,1) skewX(0deg)"], 0.7, "12px 21px")],
  coffee: [part([1, 2], { transform: ["translateY(3px)", "translateY(0px)", "translateY(-3px)", "translateY(0px)"], opacity: [0, 1, 0, 1] }, 1, CENTRE, { stagger: 0.12, times: [0, 0.35, 0.7, 1] })],

  /* Sound, pictures and play */
  play: [shift([0], [[0, 0], [-1.5, 0], [3, 0], [0, 0]], 0.4)],
  pause: [scale([0], [1, [1, 0.6], 1], 0.4), scale([1], [1, [1, 0.6], 1], 0.4, CENTRE, { delay: 0.08 })],
  volume: [part([0, 1], { opacity: [0, 1], transform: ["translateX(-3px)", "translateX(0px)"] }, 0.35, CENTRE, { ease: EASE_OUT, stagger: 0.12 }), scale([2], [1, 0.9, 1], 0.35, "8px 12px")],
  microphone: [scale([0], [1, [1.12, 0.92], [0.94, 1.06], 1], 0.5, "12px 13px"), draw([1], 0.5)],
  headphones: [shift([0, 1], [[0, 0], [0, 2], [0, 0], [0, 2], [0, 0]], 0.6), scale([2], [1, [1, 0.92], 1, [1, 0.92], 1], 0.6, "12px 15px")],
  camera: [scale([1], [1, 0.4, 1.15, 1], 0.5, "12px 13px"), scale([0], [1, 0.95, 1], 0.5)],
  eye: [scale([1], [1, [1, 0.08], 1], 0.35), scale([0], [1, [1, 0], 1], 0.35)],
  palette: [scale([1], [0, 1.3, 1], 0.4, "8.5px 10.5px"), scale([2], [0, 1.3, 1], 0.4, "12.5px 7.5px", { delay: 0.08 }), scale([3], [0, 1.3, 1], 0.4, "16.5px 10.5px", { delay: 0.16 })],
  wand: [
    turn([0, 1], [0, -12, 8, 0], 0.55, "5px 19px"),
    pose([2], ["scale(0) rotate(-90deg)", "scale(1.3) rotate(0deg)", "scale(1) rotate(0deg)"], 0.55, "9px 5px"),
    pose([3], ["scale(0) rotate(-90deg)", "scale(1.3) rotate(0deg)", "scale(1) rotate(0deg)"], 0.55, "19px 15px", { delay: 0.12 }),
  ],
  dice: [pose("all", ["translateY(0px) rotate(0deg)", "translateY(-4px) rotate(180deg)", "translateY(0px) rotate(360deg)"], 0.65)],

  /* Building software */
  code: [shift([0], [[0, 0], [-2, 0], [0, 0]], 0.45), shift([1], [[0, 0], [2, 0], [0, 0]], 0.45), turn([2], [0, 18, 0], 0.45)],
  terminal: [shift([0], [[0, 0], [2, 0], [0, 0]], 0.35), blink([1], [1, 0, 0, 1, 1, 0, 0, 1], 0.8, { times: [0, 0.01, 0.25, 0.26, 0.5, 0.51, 0.75, 0.76] })],
  branch: [draw([4, 5], 0.45, { stagger: 0.2 }), scale([2], [0, 0, 1.2, 1], 0.7, "17px 6px", { times: [0, 0.5, 0.8, 1] })],
  github: [turn([0], [0, -10, 9, -5, 0], 0.55, "12px 21px")],
  bug: [turn([2, 4, 5, 7], [0, 10, -10, 10, 0], 0.4, CENTRE), turn([3, 6, 8], [0, -10, 10, -10, 0], 0.4, CENTRE), shift([0, 1], [[0, 0], [0, -1], [0, 1], [0, 0]], 0.4)],
  database: [shift([0], [[0, 0], [0, -2.5], [0, 0]], 0.45), shift([1], [[0, 0], [0, -1.2], [0, 0]], 0.45, { delay: 0.05 })],
  chart: [scale([0, 2, 1], [[1, 0], [1, 1.08], 1], 0.5, "12px 20px", { stagger: 0.08 })],
  wifi: [blink("all", [0, 1], 0.25, { stagger: 0.11 })],
  battery: [blink([1, 2], [0, 1], 0.25, { stagger: 0.16 })],
  lock: [shift([2], [[0, 0], [0, -2.5], [0, -2.5], [0, 0]], 0.5, { times: [0, 0.35, 0.55, 1] }), scale([1], [1, 0.4, 1], 0.5, "12px 16px")],
  key: [turn("all", [0, -28, 10, 0], 0.55, "17px 7px")],
  fingerprint: [draw("all", 0.6, { stagger: 0.07 })],
  sidebar: [shift([1], [[0, 0], [5, 0], [0, 0]], 0.5)],
  maximize: [
    shift([0], [[0, 0], [2, 2], [-1.2, -1.2], [0, 0]], 0.45),
    shift([1], [[0, 0], [2, -2], [-1.2, 1.2], [0, 0]], 0.45),
    shift([2], [[0, 0], [-2, 2], [1.2, -1.2], [0, 0]], 0.45),
    shift([3], [[0, 0], [-2, -2], [1.2, 1.2], [0, 0]], 0.45),
  ],
} satisfies Record<string, Part[]>;

export type IconFxName = keyof typeof iconParts;
export const iconFxNames = Object.keys(iconParts) as IconFxName[];

export function playIcon(name: IconFxName, svg: SVGElement) {
  const paths = [...svg.querySelectorAll<SVGPathElement>("path")];
  // Parts may travel past the 24 x 24 box.
  svg.style.overflow = "visible";
  for (const { on, keyframes, timing, origin, stagger = 0 } of iconParts[name] as Part[]) {
    const targets = on === "all" ? paths : on.map((i) => paths[i]).filter(Boolean);
    targets.forEach((path, i) => {
      path.style.transformBox = "view-box";
      path.style.transformOrigin = origin ?? CENTRE;
      if ("strokeDasharray" in keyframes) path.setAttribute("pathLength", "1");
      move(path, keyframes, { ...timing, delay: (timing.delay ?? 0) + i * stagger });
    });
  }
}

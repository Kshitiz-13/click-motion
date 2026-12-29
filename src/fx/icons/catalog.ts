import { draw, enter, fade, passThrough, pop, pose, scale, shift, turn, type Part } from "./parts";

/**
 * One entry per icon, keyed by its data-fx name. Every path may appear in one
 * part only, and every part ends in the pose the icon rests in.
 */
export const iconParts = {
  /* Everyday actions. Clicked often, so mostly "fast". */
  bell: [
    turn([0], [0, 14, -12, 8, -5, 0], "gesture", { origin: "12px 3px" }),
    turn([1], [0, -18, 20, -12, 7, 0], "gesture", { origin: "12px 5px" }),
  ],
  trash: [
    pose(
      [0, 4],
      [
        "translateY(0px) rotate(0deg)",
        "translateY(-2px) rotate(16deg)",
        "translateY(-2px) rotate(16deg)",
        "translateY(0px) rotate(0deg)",
      ],
      "verySlow",
      { origin: "20px 7px", times: [0, 0.35, 0.55, 1] },
    ),
    scale([1, 2], [1, [1, 0.5], 1], "verySlow", { origin: "12px 17px" }),
  ],
  copy: [
    shift(
      [0],
      [
        [0, 0],
        [1.5, 1.5],
        [0, 0],
      ],
      "fast",
    ),
    shift(
      [1],
      [
        [0, 0],
        [-1.5, -1.5],
        [0, 0],
      ],
      "fast",
    ),
  ],
  search: [
    shift(
      "all",
      [
        [0, 0],
        [2, -2],
        [4, 1],
        [1, 3],
        [0, 0],
      ],
      "verySlow",
    ),
  ],
  settings: [turn([0], [0, 90], "verySlow", { ease: "inOut" }), scale([1], [1, 0.7, 1], "verySlow")],
  refresh: [turn("all", [0, 360], "verySlow", { ease: "inOut" })],
  tick: [draw([0], "fast")],
  plus: [turn("all", [0, 90], "fast")],
  close: [turn("all", [0, 90], "fast")],
  menu: [scale("all", [1, [0.4, 1], 1], "fast", { origin: "4px 12px", stagger: 1 })],
  pencil: [
    pose(
      "all",
      [
        "translate(0px,0px) rotate(0deg)",
        "translate(1px,0px) rotate(-10deg)",
        "translate(2px,0px) rotate(6deg)",
        "translate(3px,0px) rotate(-8deg)",
        "translate(0px,0px) rotate(0deg)",
      ],
      "gesture",
      { origin: "4px 20px" },
    ),
  ],
  scissors: [turn([0, 2], [0, -20, 0, -20, 0], "verySlow"), turn([1, 3], [0, 20, 0, 20, 0], "verySlow")],
  paperclip: [draw([0], "verySlow", { ease: "inOut" })],
  printer: [
    shift(
      [0, 1],
      [
        [0, 0],
        [0, 0.7],
        [0, 0],
        [0, 0.7],
        [0, 0],
      ],
      "gesture",
    ),
    // Paper really does grow out of a slot, so this one may start at 0.
    scale([2], [[1, 0], [1, 0.5], [1, 0.5], 1], "gesture", { origin: "12px 13px", times: [0, 0.35, 0.5, 1] }),
  ],
  filter: [scale([0], [1, [0.75, 1.08], [1.06, 0.96], 1], "slow")],
  sliders: [
    scale([0, 1, 2], [1, [-1, 1], 1], "gesture"),
    scale([3, 4, 5], [1, [-1, 1], 1], "gesture", { delay: 2 }),
    scale([6, 7, 8], [1, [-1, 1], 1], "gesture", { delay: 4 }),
  ],

  /* Moving things in and out */
  download: [
    shift(
      [1, 2],
      [
        [0, 0],
        [0, -2],
        [0, 3],
        [0, 0],
      ],
      "slow",
    ),
    shift(
      [0],
      [
        [0, 0],
        [0, 0],
        [0, 1.2],
        [0, 0],
      ],
      "slow",
    ),
  ],
  upload: [passThrough([1, 2], [0, -7], "slow")],
  "cloud-upload": [
    passThrough([1, 2], [0, -6], "slow"),
    shift(
      [0],
      [
        [0, 0],
        [0, -1],
        [0, 0],
      ],
      "slow",
    ),
  ],
  send: [passThrough("all", [12, -12], "verySlow")],
  external: [passThrough([1, 2], [5, -5], "slow")],
  login: [
    shift(
      [1, 2],
      [
        [0, 0],
        [4, 0],
        [-1.5, 0],
        [0, 0],
      ],
      "slow",
    ),
  ],
  logout: [
    shift(
      [1, 2],
      [
        [0, 0],
        [-3, 0],
        [2.5, 0],
        [0, 0],
      ],
      "slow",
    ),
  ],
  mail: [scale([1], [1, [1, -0.6], [1, -0.6], 1], "gesture", { origin: "12px 7px", times: [0, 0.35, 0.55, 1] })],
  archive: [
    shift(
      [0],
      [
        [0, 0],
        [0, -2.5],
        [0, 0],
      ],
      "medium",
    ),
    scale([2], [1, [0.3, 1], 1], "medium"),
  ],
  share: [
    scale([0], [1, 1.2, 1], "medium", { origin: "6px 12px" }),
    draw([3, 4], "medium"),
    pop([1], "medium", { origin: "18px 6px", delay: 3 }),
    pop([2], "medium", { origin: "18px 18px", delay: 4 }),
  ],
  link: [
    shift(
      [1],
      [
        [0, 0],
        [2, -2],
        [0, 0],
      ],
      "medium",
    ),
    shift(
      [2],
      [
        [0, 0],
        [-2, 2],
        [0, 0],
      ],
      "medium",
    ),
    scale([0], [1, 0.4, 1], "medium"),
  ],
  cart: [
    pose(
      "all",
      [
        "translateX(0px) rotate(0deg)",
        "translateX(-2px) rotate(-6deg)",
        "translateX(4px) rotate(4deg)",
        "translateX(0px) rotate(0deg)",
      ],
      "verySlow",
      { origin: "12px 20px" },
    ),
  ],
  card: [
    shift(
      "all",
      [
        [0, 0],
        [0, -2.5],
        [0, 2],
        [0, 0],
      ],
      "slow",
    ),
  ],
  gift: [
    pose(
      [0, 3],
      [
        "translateY(0px) rotate(0deg)",
        "translateY(-3px) rotate(-10deg)",
        "translateY(-2px) rotate(6deg)",
        "translateY(0px) rotate(0deg)",
      ],
      "gesture",
    ),
    scale([1, 2], [1, [1.04, 0.92], 1], "gesture", { origin: "12px 21px" }),
  ],

  /* Likes and places */
  heart: [scale([0], [1, 0.8, 1.2, 0.95, 1], "slow")],
  star: [
    pose([0], ["rotate(0deg) scale(1)", "rotate(36deg) scale(0.75)", "rotate(72deg) scale(1)"], "verySlow", {
      origin: "12px 12.5px",
    }),
  ],
  bookmark: [
    pose(
      [0],
      [
        "translateY(0px) scaleY(1)",
        "translateY(-3px) scaleY(1.05)",
        "translateY(1px) scaleY(0.94)",
        "translateY(0px) scaleY(1)",
      ],
      "slow",
    ),
  ],
  like: [turn([0], [0, -20, 5, 0], "slow", { origin: "5px 20px" })],
  trophy: [
    pose(
      "all",
      [
        "translateY(0px) rotate(0deg)",
        "translateY(-3px) rotate(-8deg)",
        "translateY(-3px) rotate(8deg)",
        "translateY(0px) rotate(0deg)",
      ],
      "gesture",
      { origin: "12px 21px" },
    ),
  ],
  flag: [
    pose(
      [0],
      [0, 10, -8, 5, 0].map((d) => `skewY(${d}deg)`),
      "gesture",
      { origin: "5px 10px" },
    ),
  ],
  "map-pin": [
    pose(
      "all",
      [
        "translateY(0px) scale(1,1)",
        "translateY(-5px) scale(0.96,1.04)",
        "translateY(0px) scale(1.08,0.9)",
        "translateY(0px) scale(1,1)",
      ],
      "verySlow",
      { origin: "12px 21px" },
    ),
  ],
  home: [
    shift(
      [0],
      [
        [0, 0],
        [0, -2.5],
        [0, 0],
      ],
      "slow",
    ),
    draw([2], "slow"),
  ],
  world: [scale([3, 4], [1, [-1, 1]], "gesture", { ease: "inOut" })],
  compass: [turn([0], [0, 220, 160, 180], "flight", { times: [0, 0.5, 0.75, 1] })],
  rocket: [
    shift(
      [0, 2],
      [
        [0, 0],
        [-1.5, 1.5],
        [4, -4],
        [0, 0],
      ],
      "gesture",
    ),
    pose(
      [1],
      [
        "translate(0px,0px) scale(1)",
        "translate(-1.5px,1.5px) scale(0.7)",
        "translate(3px,-3px) scale(1.35)",
        "translate(0px,0px) scale(1)",
      ],
      "gesture",
      { origin: "8px 16px" },
    ),
  ],

  /* People and messages */
  phone: [turn([0], [0, -14, 12, -12, 10, 0], "gesture")],
  message: [
    pose(
      [0],
      ["scale(1) rotate(0deg)", "scale(0.85) rotate(-6deg)", "scale(1.06) rotate(3deg)", "scale(1) rotate(0deg)"],
      "slow",
      { origin: "4px 20px" },
    ),
  ],
  "user-plus": [
    pose([1, 2], ["rotate(0deg) scale(1)", "rotate(90deg) scale(1.25)", "rotate(180deg) scale(1)"], "slow", {
      origin: "19px 19px",
    }),
    shift(
      [0, 3],
      [
        [0, 0],
        [-1, 0],
        [0, 0],
      ],
      "slow",
    ),
  ],
  users: [enter([2, 3], [-4, 0], "medium", { stagger: 1 })],

  /* Time, light and weather */
  clock: [turn([1], [0, 360], "gesture", { ease: "inOut" })],
  calendar: [
    shift(
      [1, 2],
      [
        [0, 0],
        [0, -2],
        [0, 0],
      ],
      "medium",
      { stagger: 2 },
    ),
    draw([3], "medium"),
  ],
  hourglass: [turn("all", [0, 180], "gesture", { ease: "inOut" })],
  sun: [turn([1], [0, 90], "gesture", { ease: "inOut" }), scale([0], [1, 0.75, 1], "gesture")],
  moon: [turn([0], [0, -24, 10, 0], "gesture")],
  bulb: [pose([0], ["scale(1)", "scale(0.75)", "scale(1.08)", "scale(1)"], "slow"), fade([1], [1, 0.4, 1], "medium")],
  bolt: [fade([0], [1, 0.15, 1, 0.3, 1], "slow")],
  flame: [
    pose(
      [0],
      [
        "scale(1,1) skewX(0deg)",
        "scale(0.92,1.1) skewX(5deg)",
        "scale(1.05,0.93) skewX(-5deg)",
        "scale(0.97,1.05) skewX(2deg)",
        "scale(1,1) skewX(0deg)",
      ],
      "gesture",
      { origin: "12px 21px" },
    ),
  ],
  coffee: [enter([1, 2], [0, 3], "flight", { stagger: 3 })],

  /* Sound, pictures and play */
  play: [
    shift(
      [0],
      [
        [0, 0],
        [2.5, 0],
        [0, 0],
      ],
      "fast",
    ),
  ],
  pause: [scale([0], [1, [1, 0.6], 1], "fast"), scale([1], [1, [1, 0.6], 1], "fast", { delay: 1 })],
  volume: [enter([0, 1], [-3, 0], "medium", { stagger: 2 }), scale([2], [1, 0.9, 1], "medium", { origin: "8px 12px" })],
  microphone: [scale([0], [1, [1.12, 0.92], [0.94, 1.06], 1], "slow", { origin: "12px 13px" }), draw([1], "slow")],
  headphones: [
    shift(
      [0, 1],
      [
        [0, 0],
        [0, 2],
        [0, 0],
        [0, 2],
        [0, 0],
      ],
      "gesture",
    ),
    scale([2], [1, [1, 0.92], 1, [1, 0.92], 1], "gesture", { origin: "12px 15px" }),
  ],
  camera: [scale([1], [1, 0.4, 1.15, 1], "slow", { origin: "12px 13px" }), scale([0], [1, 0.95, 1], "slow")],
  eye: [scale("all", [1, [1, 0.08], 1], "fast")],
  palette: [
    pop([1], "medium", { origin: "8.5px 10.5px" }),
    pop([2], "medium", { origin: "12.5px 7.5px", delay: 2 }),
    pop([3], "medium", { origin: "16.5px 10.5px", delay: 4 }),
  ],
  wand: [
    turn([0, 1], [0, -12, 8, 0], "verySlow", { origin: "5px 19px" }),
    pop([2], "slow", { origin: "9px 5px", from: -90, delay: 1 }),
    pop([3], "slow", { origin: "19px 15px", from: -90, delay: 4 }),
  ],
  dice: [
    pose(
      "all",
      ["translateY(0px) rotate(0deg)", "translateY(-4px) rotate(180deg)", "translateY(0px) rotate(360deg)"],
      "gesture",
    ),
  ],

  /* Building software */
  code: [
    shift(
      [0],
      [
        [0, 0],
        [-2, 0],
        [0, 0],
      ],
      "medium",
    ),
    shift(
      [1],
      [
        [0, 0],
        [2, 0],
        [0, 0],
      ],
      "medium",
    ),
    turn([2], [0, 18, 0], "medium"),
  ],
  terminal: [
    shift(
      [0],
      [
        [0, 0],
        [2, 0],
        [0, 0],
      ],
      "medium",
    ),
    fade([1], [1, 0, 0, 1, 1, 0, 0, 1, 1], "flight", { times: [0, 0.01, 0.25, 0.26, 0.5, 0.51, 0.75, 0.76, 1] }),
  ],
  branch: [draw([4, 5], "slow", { stagger: 3 }), pop([2], "medium", { origin: "17px 6px", delay: 7 })],
  github: [turn([0], [0, -10, 9, -5, 0], "verySlow", { origin: "12px 21px" })],
  bug: [
    turn([2, 4, 5, 7], [0, 10, -10, 10, 0], "slow"),
    turn([3, 6, 8], [0, -10, 10, -10, 0], "slow"),
    shift(
      [0, 1],
      [
        [0, 0],
        [0, -1],
        [0, 1],
        [0, 0],
      ],
      "slow",
    ),
  ],
  database: [
    shift(
      [0],
      [
        [0, 0],
        [0, -2.5],
        [0, 0],
      ],
      "medium",
    ),
    shift(
      [1],
      [
        [0, 0],
        [0, -1.2],
        [0, 0],
      ],
      "medium",
      { delay: 1 },
    ),
  ],
  // Bars grow from the baseline, so 0 is their true start.
  chart: [scale([0, 2, 1], [[1, 0], [1, 1.08], 1], "slow", { origin: "12px 20px", stagger: 2 })],
  wifi: [fade("all", [0, 1], "fast", { stagger: 2 })],
  battery: [fade([1, 2], [0, 1], "fast", { stagger: 3 })],
  lock: [
    shift(
      [2],
      [
        [0, 0],
        [0, -2.5],
        [0, -2.5],
        [0, 0],
      ],
      "slow",
      { times: [0, 0.35, 0.55, 1] },
    ),
    scale([1], [1, 0.4, 1], "slow", { origin: "12px 16px" }),
  ],
  key: [turn("all", [0, -28, 10, 0], "verySlow", { origin: "17px 7px" })],
  fingerprint: [draw("all", "verySlow", { stagger: 1 })],
  sidebar: [
    shift(
      [1],
      [
        [0, 0],
        [5, 0],
        [0, 0],
      ],
      "medium",
    ),
  ],
  maximize: [
    shift(
      [0],
      [
        [0, 0],
        [2, 2],
        [-1.2, -1.2],
        [0, 0],
      ],
      "slow",
    ),
    shift(
      [1],
      [
        [0, 0],
        [2, -2],
        [-1.2, 1.2],
        [0, 0],
      ],
      "slow",
    ),
    shift(
      [2],
      [
        [0, 0],
        [-2, 2],
        [1.2, -1.2],
        [0, 0],
      ],
      "slow",
    ),
    shift(
      [3],
      [
        [0, 0],
        [-2, -2],
        [1.2, 1.2],
        [0, 0],
      ],
      "slow",
    ),
  ],
} satisfies Record<string, Part[]>;

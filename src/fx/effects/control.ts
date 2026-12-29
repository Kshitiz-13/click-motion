import type { Effect, FxContext } from "../context";
import { move, run, runOnce } from "../engine";
import { repeat } from "../math";
import { box, part, spawn } from "../overlay";
import { POP_FROM } from "../tokens";

/* Effects on the whole control. Nothing leaves it. */

/** A sheet exactly over the control, clipped to its rounded corners. */
function cover({ el, rect }: FxContext) {
  const { borderRadius } = getComputedStyle(el);
  return spawn({ ...box(rect.left, rect.top, rect.width, rect.height), borderRadius, overflow: "hidden" });
}

/** What every effect becomes under reduced motion: a brief tint, no travel. */
export const tint: Effect = (c) => {
  const node = cover(c);
  node.style.background = c.ink;
  runOnce(node, { opacity: [0.16, 0] }, { duration: "fast", ease: "linear" });
};

export const ripple: Effect = (c) => {
  const { rect, x, y, ink } = c;
  const sheet = cover(c);
  // Wide enough to reach the corner furthest from the click.
  const radius = Math.hypot(Math.max(x - rect.left, rect.right - x), Math.max(y - rect.top, rect.bottom - y));
  const node = spawn(
    {
      ...box(x - rect.left - radius, y - rect.top - radius, radius * 2, radius * 2),
      borderRadius: "50%",
      background: ink,
    },
    "",
    sheet,
  );
  run(node, { transform: [`scale(${POP_FROM})`, "scale(1)"] }, { duration: "verySlow" });
  runOnce(node, { opacity: [0.22, 0] }, { duration: "verySlow", ease: "linear" }, sheet);
};

export const trace: Effect = ({ el, rect, color }) => {
  const gap = 3;
  const stroke = 1.5;
  const width = rect.width + gap * 2;
  const height = rect.height + gap * 2;
  const corner = Math.min((parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0) + gap, height / 2);
  const node = spawn(
    { ...box(rect.left - gap, rect.top - gap, width, height), color },
    `<svg width="${width}" height="${height}" fill="none" style="display:block;overflow:visible"><rect x="${stroke / 2}" y="${stroke / 2}" width="${width - stroke}" height="${height - stroke}" rx="${corner}" pathLength="100" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="28 100"/></svg>`,
  );
  runOnce(part(node, "rect"), { strokeDashoffset: ["28", "-100"] }, { duration: "flight", ease: "inOut" }, node);
};

export const glint: Effect = (c) => {
  const sheet = cover(c);
  const node = spawn(
    { inset: "-20% auto -20% 0", width: "28px", background: c.ink, opacity: "0.18", filter: "blur(5px)" },
    "",
    sheet,
  );
  const pose = (x: number) => `translateX(${x}px) skewX(-18deg)`;
  runOnce(node, { transform: [pose(-48), pose(c.rect.width + 48)] }, { duration: "gesture", ease: "swing" }, sheet);
};

export const orbit: Effect = ({ rect, color }) => {
  const centre = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  const radius = { x: rect.width / 2 + 10, y: rect.height / 2 + 9 };
  const transform = repeat(33, (k) => {
    const angle = (k / 32) * Math.PI * 2 - Math.PI / 2;
    return `translate(-50%,-50%) translate(${Math.cos(angle) * radius.x}px,${Math.sin(angle) * radius.y}px)`;
  });
  // One bright dot and a tail of three smaller, fainter ones.
  repeat(4, (i) => {
    const size = 5 - i;
    const opacity = 1 - i * 0.2;
    const node = spawn({ ...box(centre.x, centre.y, size, size), borderRadius: "50%", background: color });
    run(node, { transform }, { duration: "flight", delay: i, ease: "linear" });
    runOnce(
      node,
      { opacity: [0, opacity, opacity, 0] },
      { duration: "flight", delay: i, times: [0, 0.12, 0.75, 1], ease: "linear" },
    );
  });
};

export const jelly: Effect = ({ el }) =>
  move(
    el,
    { transform: ["scale(1,1)", "scale(1.06,0.9)", "scale(0.97,1.05)", "scale(1.015,0.985)", "scale(1,1)"] },
    { duration: "slow", ease: ["smoothOut", "swing", "swing", "swing"] },
  );

export const shake: Effect = ({ el }) =>
  move(el, { transform: [0, -6, 5, -3, 2, 0].map((x) => `translateX(${x}px)`) }, { duration: "slow", ease: "swing" });

export const tilt: Effect = ({ el, rect, x, y }) => {
  const max = 24;
  const fromCentre = { x: (x - rect.left) / rect.width - 0.5, y: (y - rect.top) / rect.height - 0.5 };
  // A dead-centre click still needs somewhere to lean.
  const isCentred = Math.abs(fromCentre.x) + Math.abs(fromCentre.y) < 0.08;
  const lean = isCentred ? { x: max / 2, y: 0 } : { x: -fromCentre.y * max, y: fromCentre.x * max };
  const pose = (amount: number) => `perspective(400px) rotateX(${lean.x * amount}deg) rotateY(${lean.y * amount}deg)`;
  move(
    el,
    { transform: [pose(0), pose(1), pose(0)] },
    { duration: "slow", times: [0, 0.35, 1], ease: ["smoothOut", "swing"] },
  );
};

export const underline: Effect = ({ rect, color }) => {
  const node = spawn(
    { ...box(rect.left, rect.bottom - 3, rect.width, 8), color },
    `<svg viewBox="0 0 100 8" preserveAspectRatio="none" width="100%" height="8" fill="none" style="display:block;overflow:visible"><path d="M1 5C18 1.5 34 2 50 4s34 2.5 49-1" stroke="currentColor" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`,
  );
  const clip = (right: string, left: string) => `inset(-4px ${right} -4px ${left})`;
  runOnce(
    node,
    { clipPath: [clip("100%", "0%"), clip("0%", "0%"), clip("0%", "0%"), clip("0%", "100%")] },
    { duration: "flight", times: [0, 0.4, 0.7, 1] },
  );
};

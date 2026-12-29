import type { Effect, FxContext } from "../context";
import { run, runOnce } from "../engine";
import { between, pick, polar, repeat, spread } from "../math";
import { spawn, type Style } from "../overlay";
import { POP_FROM, type DurationName } from "../tokens";

/* Effects that leave the exact point of the click. */

const STAR = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" style="display:block"><path d="M12 0c1.1 7.6 4.4 10.9 12 12-7.6 1.1-10.9 4.4-12 12-1.1-7.6-4.4-10.9-12-12 7.6-1.1 10.9-4.4 12-12Z"/></svg>`;
const HEART = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" style="display:block"><path d="M12 21C5 15.4 2 12 2 8a5.4 5.4 0 0 1 10-2.8A5.4 5.4 0 0 1 22 8c0 4-3 7.4-10 13Z"/></svg>`;

const MONO = "var(--font-mono, ui-monospace, monospace)";
const SANS = "var(--font-sans, system-ui, sans-serif)";

/** A node at the click, in the accent colour. */
const piece = ({ x, y, color }: FxContext, style: Style, markup?: string) =>
  spawn({ left: `${x}px`, top: `${y}px`, color, ...style }, markup);

const square = (size: number) => ({ width: `${size}px`, height: `${size}px` });

/** Centre a piece on a point, given as an offset from the click. */
const at = (x: number, y: number, rest = "") => `translate(-50%,-50%) translate(${x}px,${y}px) ${rest}`;

/** Stay visible while travelling, then fade and leave the page. */
const fadeOut = (node: Element, duration: DurationName, delay = 0, opacity = 1) =>
  runOnce(node, { opacity: [opacity, opacity, 0] }, { duration, delay, times: [0, 0.45, 1], ease: "linear" });

export const sparkle: Effect = (c) =>
  spread(6).forEach((angle, i) => {
    const [x, y] = polar(angle, between(20, 38));
    const node = piece(c, square(between(7, 15)), STAR);
    runOnce(
      node,
      {
        transform: [
          at(x * 0.3, y * 0.3, `scale(${POP_FROM}) rotate(-45deg)`),
          at(x, y, "scale(1) rotate(0deg)"),
          at(x * 1.15, y * 1.15, `scale(${POP_FROM}) rotate(45deg)`),
        ],
        opacity: [0, 1, 0],
      },
      { duration: "gesture", delay: i * 0.5, times: [0, 0.4, 1], ease: ["smoothOut", "swing"] },
    );
  });

export const spokes: Effect = (c) =>
  repeat(8, (i) => {
    const node = piece(c, { width: "10px", height: "2px", borderRadius: "1px", background: "currentColor" });
    const pose = (radius: number, length: number) =>
      `translate(-50%,-50%) rotate(${i * 45}deg) translateX(${radius}px) scaleX(${length})`;
    runOnce(
      node,
      { transform: [pose(8, POP_FROM), pose(18, 1), pose(28, POP_FROM)], opacity: [0, 1, 0] },
      { duration: "slow", times: [0, 0.4, 1] },
    );
  });

export const confetti: Effect = (c) => {
  const colors = [c.color, "oklch(0.78 0.15 80)", "oklch(0.68 0.17 25)", "oklch(0.72 0.14 160)"];
  const gravity = 340;
  repeat(16, (i) => {
    const node = piece(c, {
      width: `${between(4, 6)}px`,
      height: `${between(6, 9)}px`,
      borderRadius: "1px",
      background: colors[i % colors.length],
    });
    const velocity = { x: between(-120, 120), y: between(-290, -170), spin: between(-540, 540) };
    // Sample the fall into keyframes, so the compositor plays it.
    const transform = repeat(11, (k) => {
      const t = (k / 10) * 0.85;
      return at(
        velocity.x * t,
        velocity.y * t + gravity * t * t,
        `rotate(${velocity.spin * t}deg) rotateX(${velocity.spin * 1.4 * t}deg)`,
      );
    });
    run(node, { transform }, { duration: "flight", ease: "linear" });
    fadeOut(node, "flight");
  });
};

export const dust: Effect = (c) =>
  spread(12, 0.6).forEach((angle) => {
    const node = piece(c, { ...square(between(2, 4.5)), borderRadius: "50%", background: "currentColor" });
    run(node, { transform: [at(0, 0), at(...polar(angle, between(14, 40)), "scale(0.4)")] }, { duration: "gesture" });
    fadeOut(node, "gesture");
  });

export const ring: Effect = (c) =>
  repeat(2, (i) => {
    const node = piece(c, { ...square(56), borderRadius: "50%", border: "1.5px solid currentColor" });
    const delay = i * 2;
    run(node, { transform: [at(0, 0, `scale(${POP_FROM})`), at(0, 0, "scale(1)")] }, { duration: "verySlow", delay });
    // The second ring stays hidden until its turn.
    runOnce(
      node,
      { opacity: [0, 0.8, 0.8, 0] },
      { duration: "verySlow", delay, times: [0, 0.1, 0.45, 1], ease: "linear" },
    );
  });

export const hearts: Effect = (c) =>
  repeat(5, (i) => {
    const x = (i - 2) * 9 + between(-4, 4);
    const rise = between(34, 58);
    const sway = pick([-5, 5]);
    const node = piece(c, { ...square(between(9, 15)), color: "oklch(0.65 0.2 15)" }, HEART);
    runOnce(
      node,
      {
        transform: [
          at(x * 0.3, 0, `scale(${POP_FROM})`),
          at(x + sway, -rise * 0.6, `scale(1) rotate(${sway * 2}deg)`),
          at(x - sway, -rise, `scale(0.8) rotate(${-sway * 2}deg)`),
        ],
        opacity: [0, 1, 0],
      },
      { duration: "flight", delay: i, times: [0, 0.4, 1], ease: ["smoothOut", "swing"] },
    );
  });

export const plusOne: Effect = (c) => {
  const node = piece(c, { font: `600 14px/1 ${SANS}` }, "+1");
  runOnce(
    node,
    {
      transform: [at(0, -8, "scale(0.6)"), at(0, -26, "scale(1)"), at(0, -40, "scale(1)")],
      opacity: [0, 1, 0],
    },
    { duration: "gesture", times: [0, 0.4, 1], ease: ["smoothOut", "swing"] },
  );
};

export const glyphs: Effect = (c) => {
  const symbols = ["{", "}", "<", "/>", ";", "=>", "( )"];
  spread(symbols.length).forEach((angle, i) => {
    const node = piece(c, { font: `500 12px/1 ${MONO}`, whiteSpace: "nowrap" });
    node.textContent = symbols[i];
    run(
      node,
      {
        transform: [at(0, 0, "scale(0.5)"), at(...polar(angle, between(26, 44)), `rotate(${between(-25, 25)}deg)`)],
      },
      { duration: "gesture" },
    );
    fadeOut(node, "gesture");
  });
};

export const pixels: Effect = (c) => {
  const cell = 5;
  const snap = (value: number) => Math.round(value / cell) * cell;
  repeat(18, () => {
    const x = snap(between(-34, 34));
    const y = snap(between(-26, 26));
    const node = piece(c, { ...square(pick([3, 4, 5])), background: "currentColor" });
    // Further out starts later, so the burst opens like a wave.
    runOnce(
      node,
      { transform: [at(x * 0.5, y * 0.5), at(x, y), at(x, y)], opacity: [0, 1, 0] },
      { duration: "slow", delay: Math.hypot(x, y) / 10, times: [0, 0.3, 1] },
    );
  });
};

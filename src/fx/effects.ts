import {
  EASE_IN_OUT, EASE_OUT, between, cover, fly, icon, move, pick, settings, spawn, spread, times,
  type FxContext,
} from "./engine";

type Effect = (c: FxContext) => void;

const at = (x: number, y: number, rest = "") => `translate(-50%,-50%) translate(${x}px,${y}px) ${rest}`;
const polar = (angle: number, r: number) => [Math.cos(angle) * r, Math.sin(angle) * r] as const;
const point = (c: FxContext, css: string, html = "") => spawn(`left:${c.x}px;top:${c.y}px;${css}`, html);

const STAR = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" style="display:block"><path d="M12 0c1.1 7.6 4.4 10.9 12 12-7.6 1.1-10.9 4.4-12 12-1.1-7.6-4.4-10.9-12-12 7.6-1.1 10.9-4.4 12-12Z"/></svg>`;
const HEART = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" style="display:block"><path d="M12 21C5 15.4 2 12 2 8a5.4 5.4 0 0 1 10-2.8A5.4 5.4 0 0 1 22 8c0 4-3 7.4-10 13Z"/></svg>`;

/** Stay visible while travelling, then fade. Linear, so it never inherits the travel curve. */
const fade = (node: Element, from: number, duration: number, delay = 0) =>
  fly(node, { opacity: [from, from, 0] }, { duration, delay, times: [0, 0.45, 1], ease: "linear" });

/* From the pointer ------------------------------------------------------- */

const sparkle: Effect = (c) =>
  spread(6).forEach((angle, i) => {
    const size = between(7, 15);
    const [x, y] = polar(angle, between(20, 38));
    const node = point(c, `width:${size}px;height:${size}px;color:${c.color}`, STAR);
    fly(node, {
      transform: [
        at(x * 0.3, y * 0.3, "scale(0) rotate(-45deg)"),
        at(x, y, "scale(1) rotate(0deg)"),
        at(x * 1.15, y * 1.15, "scale(0) rotate(45deg)"),
      ],
    }, { duration: 0.6, delay: i * 0.025, times: [0, 0.4, 1], ease: [EASE_OUT, "easeIn"] });
  });

const spokes: Effect = (c) =>
  times(8, (i) => {
    const turn = i * 45;
    const node = point(c, `width:10px;height:2px;border-radius:1px;background:${c.color}`);
    const pose = (r: number, s: number) => `translate(-50%,-50%) rotate(${turn}deg) translateX(${r}px) scaleX(${s})`;
    fly(node, { transform: [pose(8, 0), pose(18, 1), pose(28, 0)] },
      { duration: 0.4, times: [0, 0.4, 1], ease: "easeOut" });
  });

const confetti: Effect = (c) => {
  const colors = [c.color, "oklch(0.78 0.15 80)", "oklch(0.68 0.17 25)", "oklch(0.72 0.14 160)"];
  times(16, (i) => {
    const node = point(c, `width:${between(4, 6)}px;height:${between(6, 9)}px;border-radius:1px;background:${colors[i % 4]}`);
    const vx = between(-120, 120);
    const vy = between(-290, -170);
    const spin = between(-540, 540);
    // Gravity, sampled into keyframes so the compositor plays it.
    const path = times(11, (k) => {
      const t = (k / 10) * 0.85;
      return at(vx * t, vy * t + 340 * t * t, `rotate(${spin * t}deg) rotateX(${spin * 1.4 * t}deg)`);
    });
    fly(node, { transform: path }, { duration: 0.85, ease: "linear" }, null);
    fly(node, { opacity: [1, 1, 0] }, { duration: 0.85, times: [0, 0.65, 1], ease: "linear" });
  });
};

const dust: Effect = (c) =>
  spread(12, 0.6).forEach((angle) => {
    const size = between(2, 4.5);
    const [x, y] = polar(angle, between(14, 40));
    const node = point(c, `width:${size}px;height:${size}px;border-radius:50%;background:${c.color}`);
    const duration = between(0.45, 0.7);
    fly(node, { transform: [at(0, 0), at(x, y, "scale(0.4)")] }, { duration, ease: EASE_OUT }, null);
    fade(node, 0.9, duration);
  });

const ring: Effect = (c) =>
  times(2, (i) => {
    const node = point(c, `width:56px;height:56px;border-radius:50%;border:1.5px solid ${c.color}`);
    fly(node, { transform: [at(0, 0, "scale(0)"), at(0, 0, "scale(1)")] },
      { duration: 0.55, delay: i * 0.1, ease: EASE_OUT }, null);
    fade(node, 0.8, 0.55, i * 0.1);
  });

const hearts: Effect = (c) =>
  times(5, (i) => {
    const size = between(9, 15);
    const x = (i - 2) * 9 + between(-4, 4);
    const rise = between(34, 58);
    const sway = pick([-5, 5]);
    const node = point(c, `width:${size}px;height:${size}px;color:oklch(0.65 0.2 15)`, HEART);
    fly(node, {
      transform: [
        at(x * 0.3, 0, "scale(0)"),
        at(x + sway, -rise * 0.5, `scale(1) rotate(${sway * 2}deg)`),
        at(x - sway, -rise, `scale(0.8) rotate(${-sway * 2}deg)`),
      ],
      opacity: [1, 1, 0],
    }, { duration: 0.8, delay: i * 0.04, ease: "easeOut" });
  });

const plusOne: Effect = (c) => {
  const node = point(c, `font:600 14px/1 var(--font-sans,system-ui);font-variant-numeric:tabular-nums;color:${c.color}`, "+1");
  fly(node, {
    transform: [at(0, -8, "scale(0.6)"), at(0, -26, "scale(1)"), at(0, -40, "scale(1)")],
    opacity: [0, 1, 0],
  }, { duration: 0.7, times: [0, 0.35, 1], ease: "easeOut" });
};

const glyphs: Effect = (c) => {
  const set = ["{", "}", "<", "/>", ";", "=>", "( )", "[ ]"];
  spread(7).forEach((angle, i) => {
    const [x, y] = polar(angle, between(26, 44));
    const node = point(c, `font:500 12px/1 var(--font-mono,ui-monospace,monospace);white-space:nowrap;color:${c.color}`);
    node.textContent = set[(i + Math.floor(Math.random() * 2)) % set.length];
    fly(node, { transform: [at(0, 0, "scale(0.5)"), at(x, y, `rotate(${between(-25, 25)}deg)`)] },
      { duration: 0.7, ease: EASE_OUT }, null);
    fade(node, 1, 0.7);
  });
};

const pixels: Effect = (c) =>
  times(18, () => {
    const size = pick([3, 4, 5]);
    // Snap to a 5px grid so it reads as pixels and not as dust.
    const x = Math.round(between(-34, 34) / 5) * 5;
    const y = Math.round(between(-26, 26) / 5) * 5;
    const node = point(c, `width:${size}px;height:${size}px;background:${c.color};opacity:0`);
    fly(node, { transform: [at(x * 0.5, y * 0.5), at(x, y)], opacity: [1, 0] },
      { duration: 0.4, delay: Math.hypot(x, y) * 0.004, ease: "easeOut" });
  });

/* On the control --------------------------------------------------------- */

const ripple: Effect = (c) => {
  const box = cover(c);
  const dx = Math.max(c.x - c.rect.left, c.rect.right - c.x);
  const dy = Math.max(c.y - c.rect.top, c.rect.bottom - c.y);
  const d = Math.hypot(dx, dy) * 2;
  const node = spawn(
    `left:${c.x - c.rect.left}px;top:${c.y - c.rect.top}px;width:${d}px;height:${d}px;border-radius:50%;background:${c.ink}`,
    "", box,
  );
  fly(node, { transform: [at(0, 0, "scale(0)"), at(0, 0, "scale(1)")] }, { duration: 0.5, ease: EASE_OUT }, null);
  fly(node, { opacity: [0.22, 0] }, { duration: 0.6, ease: "easeOut" }, box);
};

const trace: Effect = (c) => {
  const gap = 3;
  const w = c.rect.width + gap * 2;
  const h = c.rect.height + gap * 2;
  const radius = Math.min((parseFloat(getComputedStyle(c.el).borderTopLeftRadius) || 0) + gap, h / 2);
  const box = spawn(
    `left:${c.rect.left - gap}px;top:${c.rect.top - gap}px;width:${w}px;height:${h}px`,
    `<svg width="${w}" height="${h}" fill="none" style="display:block;overflow:visible"><rect x="0.75" y="0.75" width="${w - 1.5}" height="${h - 1.5}" rx="${radius}" pathLength="100" stroke="${c.color}" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="28 100"/></svg>`,
  );
  const line = box.querySelector("rect")!;
  fly(line, { strokeDashoffset: ["28", "-100"] }, { duration: 0.75, ease: EASE_IN_OUT }, box);
};

const glint: Effect = (c) => {
  const box = cover(c);
  const node = spawn(`inset:-20% auto -20% 0;width:28px;background:${c.ink};opacity:0.18;filter:blur(5px)`, "", box);
  fly(node, { transform: ["translateX(-48px) skewX(-18deg)", `translateX(${c.rect.width + 48}px) skewX(-18deg)`] },
    { duration: 0.55, ease: "easeInOut" }, box);
};

const orbit: Effect = (c) => {
  const rx = c.rect.width / 2 + 10;
  const ry = c.rect.height / 2 + 9;
  const cx = c.rect.left + c.rect.width / 2;
  const cy = c.rect.top + c.rect.height / 2;
  times(4, (i) => {
    const size = 5 - i;
    const node = spawn(`left:${cx}px;top:${cy}px;width:${size}px;height:${size}px;border-radius:50%;background:${c.color};opacity:0`);
    const path = times(33, (k) => {
      const a = (k / 32) * Math.PI * 2 - Math.PI / 2;
      return at(Math.cos(a) * rx, Math.sin(a) * ry);
    });
    fly(node, { transform: path }, { duration: 0.8, delay: i * 0.035, ease: "linear" }, null);
    fly(node, { opacity: [0, 1 - i * 0.2, 1 - i * 0.2, 0] },
      { duration: 0.8, delay: i * 0.035, times: [0, 0.12, 0.75, 1], ease: "linear" });
  });
};

const jelly: Effect = (c) =>
  move(c.el, {
    transform: ["scale(1,1)", "scale(1.06,0.9)", "scale(0.97,1.05)", "scale(1.015,0.985)", "scale(1,1)"],
  }, { duration: 0.45, times: [0, 0.25, 0.5, 0.75, 1], ease: "easeInOut" });

const shake: Effect = (c) =>
  move(c.el, {
    transform: [0, -6, 5, -3, 2, 0].map((x) => `translateX(${x}px)`),
  }, { duration: 0.36, ease: "easeInOut" });

const tilt: Effect = (c) => {
  const nx = (c.x - c.rect.left) / c.rect.width - 0.5;
  const ny = (c.y - c.rect.top) / c.rect.height - 0.5;
  // A dead-centre click still needs somewhere to lean.
  const ry = nx * 24;
  const rx = Math.abs(nx) + Math.abs(ny) < 0.08 ? 12 : -ny * 24;
  const pose = (k: number) => `perspective(400px) rotateX(${rx * k}deg) rotateY(${ry * k}deg)`;
  move(c.el, { transform: [pose(0), pose(1), pose(0)] },
    { duration: 0.45, times: [0, 0.3, 1], ease: ["easeOut", EASE_OUT] });
};

const underline: Effect = (c) => {
  const w = c.rect.width;
  const box = spawn(
    `left:${c.rect.left}px;top:${c.rect.bottom - 3}px;width:${w}px;height:8px;color:${c.color}`,
    `<svg viewBox="0 0 100 8" preserveAspectRatio="none" width="100%" height="8" fill="none" style="display:block;overflow:visible"><path d="M1 5C18 1.5 34 2 50 4s34 2.5 49-1" pathLength="100" stroke="currentColor" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`,
  );
  // Revealed with a clip, because dashes and non-scaling strokes disagree on length.
  fly(box, { clipPath: ["inset(-4px 100% -4px 0)", "inset(-4px 0% -4px 0)", "inset(-4px 0% -4px 0)", "inset(-4px 0% -4px 100%)"] },
    { duration: 0.9, times: [0, 0.35, 0.65, 1], ease: [EASE_OUT, "linear", "easeIn"] });
};

/* On the icon ------------------------------------------------------------ */

const checkTimers = new WeakMap<Element, () => void>();

const check: Effect = (c) => {
  const target = icon(c.el);
  if (!target) return;
  checkTimers.get(target)?.();
  const still = prefersReducedMotion();
  const r = target.getBoundingClientRect();
  // Lives inside the control so it stays put if the page scrolls.
  const host = c.el.getBoundingClientRect();
  if (getComputedStyle(c.el).position === "static") c.el.style.position = "relative";
  const mark = spawn(
    `left:${r.left - host.left - c.el.clientLeft}px;top:${r.top - host.top - c.el.clientTop}px;width:${r.width}px;height:${r.height}px;pointer-events:none`,
    `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display:block"><path d="M4.5 12.5 10 18 20 7" pathLength="100" stroke-dasharray="100 200"/></svg>`,
    c.el,
  );
  mark.setAttribute("aria-hidden", "true");
  target.style.opacity = "0";
  if (!still) fly(mark.querySelector("path")!, { strokeDashoffset: ["100", "0"] }, { duration: 0.28, ease: EASE_OUT }, null);

  const restore = () => {
    clearTimeout(timer);
    checkTimers.delete(target);
    mark.remove();
    target.style.removeProperty("opacity");
  };
  const timer = window.setTimeout(() => {
    restore();
    move(target, still ? { opacity: [0, 1] } : { opacity: [0, 1], transform: ["scale(0.6)", "scale(1)"] },
      { duration: 0.2, ease: "easeOut" });
  }, 1300 / settings.speed);
  checkTimers.set(target, restore);
};

const launch: Effect = (c) => {
  const target = icon(c.el);
  if (!target) return;
  move(target, {
    transform: ["translate(0,0)", "translate(9px,-9px)", "translate(-9px,9px)", "translate(0,0)"],
    opacity: [1, 0, 0, 1],
  }, { duration: 0.42, times: [0, 0.42, 0.43, 1], ease: ["easeIn", "linear", EASE_OUT] });
};

const spin: Effect = (c) => {
  const target = icon(c.el);
  if (!target) return;
  move(target, { transform: ["rotate(0deg)", "rotate(360deg)"] }, { duration: 0.6, ease: EASE_IN_OUT });
};

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** What every effect becomes under reduced motion: a brief tint, no travel. */
export const quiet: Effect = (c) => {
  const node = cover(c, `background:${c.ink}`);
  fly(node, { opacity: [0.16, 0] }, { duration: 0.25, ease: "easeOut" });
};

export const effects = {
  sparkle, spokes, confetti, dust, ring, hearts, "plus-one": plusOne, glyphs, pixels,
  ripple, trace, glint, orbit, jelly, shake, tilt, underline,
  check, launch, spin,
} satisfies Record<string, Effect>;

export type FxName = keyof typeof effects;

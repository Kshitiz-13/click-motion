import { findIcon, type Effect } from "../context";
import { move, prefersReducedMotion, run, seconds } from "../engine";
import { part, spawn } from "../overlay";

/* Effects on the control's icon, whichever icon it is. */

const TICK = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display:block"><path d="M4.5 12.5 10 18 20 7" pathLength="1"/></svg>`;
const TICK_VISIBLE_FOR = 1.3;

/** Puts back an icon that is showing a tick, keyed by the icon. */
const restoreIcon = new WeakMap<Element, () => void>();

/**
 * Swap the icon for a tick, then swap it back. This is feedback and not
 * decoration, so it still happens under reduced motion, without the movement.
 */
export const check: Effect = ({ el, rect }) => {
  const icon = findIcon(el);
  if (!icon) return;
  restoreIcon.get(icon)?.();

  // The tick sits inside the control, so it stays put if the page scrolls.
  const inlinePosition = el.style.position;
  if (getComputedStyle(el).position === "static") el.style.position = "relative";
  const at = icon.getBoundingClientRect();
  const tick = spawn(
    {
      left: `${at.left - rect.left - el.clientLeft}px`,
      top: `${at.top - rect.top - el.clientTop}px`,
      width: `${at.width}px`,
      height: `${at.height}px`,
      pointerEvents: "none",
    },
    TICK,
    el,
  );
  tick.setAttribute("aria-hidden", "true");
  icon.style.opacity = "0";

  const still = prefersReducedMotion();
  if (!still) run(part(tick, "path"), { strokeDasharray: ["0 1", "1 1"] }, { duration: "fast" });

  const restore = () => {
    clearTimeout(timer);
    restoreIcon.delete(icon);
    tick.remove();
    el.style.position = inlinePosition;
    icon.style.opacity = "";
  };
  const timer = window.setTimeout(
    () => {
      restore();
      move(icon, { opacity: [0, 1], ...(!still && { transform: ["scale(0.6)", "scale(1)"] }) }, { duration: "fast" });
    },
    seconds(TICK_VISIBLE_FOR) * 1000,
  );
  restoreIcon.set(icon, restore);
};

export const launch: Effect = ({ el }) => {
  const icon = findIcon(el);
  if (!icon) return;
  move(
    icon,
    {
      transform: ["translate(0px,0px)", "translate(9px,-9px)", "translate(-9px,9px)", "translate(0px,0px)"],
      opacity: [1, 0, 0, 1],
    },
    { duration: "slow", times: [0, 0.4, 0.41, 1], ease: ["smoothOut", "linear", "smoothOut"] },
  );
};

export const spin: Effect = ({ el }) => {
  const icon = findIcon(el);
  if (icon) move(icon, { transform: ["rotate(0deg)", "rotate(360deg)"] }, { duration: "gesture", ease: "inOut" });
};

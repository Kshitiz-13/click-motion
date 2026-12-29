import { effects, prefersReducedMotion, quiet, type FxName } from "./effects";
import { layerIsFull } from "./engine";

export { settings } from "./engine";
export type { FxName } from "./effects";
export const fxNames = Object.keys(effects) as FxName[];

/** Play an effect from code, e.g. after a request succeeds. */
export function play(name: FxName, el: HTMLElement, at?: { x: number; y: number }) {
  const rect = el.getBoundingClientRect();
  if (!rect.width || layerIsFull()) return;
  const style = getComputedStyle(el);
  const ink = style.color;
  const context = {
    el, rect, ink,
    x: at?.x ?? rect.left + rect.width / 2,
    y: at?.y ?? rect.top + rect.height / 2,
    color: el.dataset.fxColor || style.getPropertyValue("--highlight").trim() || ink,
  };
  // The check is feedback, not decoration, so it handles reduced motion itself.
  if (prefersReducedMotion() && name !== "check") quiet(context);
  else effects[name](context);
}

/** Listen for clicks on any [data-fx] element. Returns the cleanup function. */
export function bindClickFx(root: Document | HTMLElement = document) {
  const onClick = (event: Event) => {
    const e = event as MouseEvent;
    const el = (e.target as Element | null)?.closest<HTMLElement>("[data-fx]");
    const name = el?.dataset.fx;
    if (!el || !name || !Object.hasOwn(effects, name)) return;
    if (el.matches(":disabled, [aria-disabled='true']")) return;
    // Enter and Space report detail 0 and no useful point: use the centre.
    play(name as FxName, el, e.detail === 0 ? undefined : { x: e.clientX, y: e.clientY });
  };
  // Capture, so a stopPropagation() in the app does not silence the effect.
  root.addEventListener("click", onClick, true);
  return () => root.removeEventListener("click", onClick, true);
}

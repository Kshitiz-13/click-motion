import { effects, prefersReducedMotion, quiet, type FxName as EffectName } from "./effects";
import { icon, layerIsFull } from "./engine";
import { iconFxNames, playIcon, type IconFxName } from "./icons";

export { settings } from "./engine";
export { iconFxNames, type IconFxName } from "./icons";
export type FxName = EffectName | IconFxName;

const isEffect = (name: string): name is EffectName => Object.hasOwn(effects, name);
const isIconFx = (name: string): name is IconFxName => (iconFxNames as string[]).includes(name);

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
  else if (isEffect(name)) effects[name](context);
  else {
    const svg = icon(el);
    if (svg instanceof SVGElement) playIcon(name, svg);
  }
}

/** Listen for clicks on any [data-fx] element. Returns the cleanup function. */
export function bindClickFx(root: Document | HTMLElement = document) {
  const onClick = (event: Event) => {
    const e = event as MouseEvent;
    const el = (e.target as Element | null)?.closest<HTMLElement>("[data-fx]");
    if (!el) return;
    if (el.matches(":disabled, [aria-disabled='true']")) return;
    // Enter and Space report detail 0 and no useful point: use the centre.
    const at = e.detail === 0 ? undefined : { x: e.clientX, y: e.clientY };
    // Names can be combined: data-fx="bell ring".
    const names = el.dataset.fx!.split(/\s+/).filter((n) => isEffect(n) || isIconFx(n)) as FxName[];
    for (const name of prefersReducedMotion() ? names.slice(0, 1) : names) play(name, el, at);
  };
  // Capture, so a stopPropagation() in the app does not silence the effect.
  root.addEventListener("click", onClick, true);
  return () => root.removeEventListener("click", onClick, true);
}

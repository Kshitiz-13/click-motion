import { createContext, findIcon, type Point } from "./context";
import { effects, tint, type EffectName } from "./effects";
import { prefersReducedMotion } from "./engine";
import { iconFxNames, playIcon, type IconFxName } from "./icons";
import { isOverlayFull } from "./overlay";

export { settings } from "./engine";
export { iconFxNames, type IconFxName };
export type FxName = EffectName | IconFxName;

export const fxNames = [...Object.keys(effects), ...iconFxNames] as FxName[];

const knownNames = new Set<string>(fxNames);
const isFxName = (name: string): name is FxName => knownNames.has(name);
const isEffect = (name: FxName): name is EffectName => Object.hasOwn(effects, name);

/** Play one effect, or several together: play(["bell", "ring"], button). */
export function play(names: FxName | FxName[], el: HTMLElement, at?: Point) {
  const context = createContext(el, at);
  if (!context.rect.width || isOverlayFull()) return;

  const list = [names].flat();
  if (prefersReducedMotion()) {
    // The check is the one effect that says something, so it stays.
    if (list.includes("check")) effects.check(context);
    else if (list.length) tint(context);
    return;
  }
  for (const name of list) {
    if (isEffect(name)) {
      effects[name](context);
    } else {
      const icon = findIcon(el);
      if (icon instanceof SVGElement) playIcon(name, icon);
    }
  }
}

/** Play the data-fx of any control clicked inside `root`. Returns the cleanup function. */
export function bindClickFx(root: Document | HTMLElement = document) {
  const onClick = (event: Event) => {
    if (!(event instanceof MouseEvent) || !(event.target instanceof Element)) return;
    const el = event.target.closest<HTMLElement>("[data-fx]");
    if (!el || el.matches(":disabled, [aria-disabled='true']")) return;

    const names = (el.dataset.fx ?? "").split(/\s+/).filter(isFxName);
    // Enter and Space report detail 0 and no useful point.
    const isKeyboard = event.detail === 0;
    play(names, el, isKeyboard ? undefined : { x: event.clientX, y: event.clientY });
  };
  // Capture, so a stopPropagation() in the app does not silence the effect.
  root.addEventListener("click", onClick, true);
  return () => root.removeEventListener("click", onClick, true);
}

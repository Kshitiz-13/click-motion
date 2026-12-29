import { animate } from "motion/mini";

/** Everything an effect needs to know about one click. */
export interface FxContext {
  el: HTMLElement;
  /** Viewport point of the click, or the control's centre for keyboard clicks. */
  x: number;
  y: number;
  rect: DOMRect;
  /** Accent used by particles: data-fx-color, then --highlight, then text colour. */
  color: string;
  /** The control's own text colour, for effects drawn on top of it. */
  ink: string;
}

export type Keyframes = Record<string, (string | number)[]>;
type Ease = "linear" | "easeOut" | "easeIn" | "easeInOut" | [number, number, number, number];
export interface Timing {
  duration: number;
  delay?: number;
  ease?: Ease | Ease[];
  times?: number[];
}

export const EASE_OUT: Ease = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT: Ease = [0.77, 0, 0.175, 1];

/** Playback speed. 1 is real time, 0.1 is for inspecting an effect. */
export const settings = { speed: 1 };

const MAX_NODES = 160;
let layer: HTMLElement | null = null;

function getLayer() {
  if (!layer?.isConnected) {
    layer = document.createElement("div");
    layer.setAttribute("aria-hidden", "true");
    layer.dataset.fxLayer = "";
    layer.style.cssText =
      "position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:2147483000;contain:strict";
    document.body.append(layer);
  }
  return layer;
}

export const layerIsFull = () => getLayer().childElementCount > MAX_NODES;

function timing(t: Timing) {
  return { ...t, duration: t.duration / settings.speed, delay: (t.delay ?? 0) / settings.speed };
}

/** Add a throwaway node to the overlay. */
export function spawn(css: string, html = "", parent: Element = getLayer()) {
  const node = document.createElement("div");
  node.style.cssText = `position:absolute;${css}`;
  node.innerHTML = html;
  parent.append(node);
  return node;
}

/** A node pinned exactly over the control, clipped to its rounded corners. */
export function cover({ el, rect }: FxContext, css = "") {
  return spawn(
    `left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px;` +
      `border-radius:${getComputedStyle(el).borderRadius};overflow:hidden;${css}`,
  );
}

/** Animate an overlay node, then remove it (or `remove`, when it sits in a wrapper). */
export function fly(node: Element, keyframes: Keyframes, t: Timing, remove: Element | null = node) {
  const a = animate(node, keyframes as never, timing(t) as never);
  if (remove) a.finished.then(() => remove.remove(), () => remove.remove());
  return a;
}

const running = new WeakMap<Element, ReturnType<typeof animate>>();

/**
 * Animate the real control or its icon. A second click restarts it, and the
 * inline styles are cleared at the end so :active and :hover keep working.
 */
export function move(node: HTMLElement | SVGElement, keyframes: Keyframes, t: Timing) {
  running.get(node)?.cancel();
  const a = animate(node, keyframes as never, timing(t) as never);
  running.set(node, a);
  a.finished.then(
    () => {
      if (running.get(node) !== a) return;
      running.delete(node);
      for (const key of Object.keys(keyframes)) node.style[key as "transform"] = "";
    },
    () => {},
  );
}

export const icon = (el: HTMLElement) =>
  el.querySelector<HTMLElement | SVGElement>("[data-fx-icon]") ?? el.querySelector("svg");

export const between = (min: number, max: number) => min + Math.random() * (max - min);
export const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];
export const times = <T,>(n: number, fn: (i: number) => T) => Array.from({ length: n }, (_, i) => fn(i));

/** `n` angles spread evenly round a circle, each nudged so it never looks stamped. */
export const spread = (n: number, jitter = 0.35) => {
  const start = Math.random() * Math.PI * 2;
  const step = (Math.PI * 2) / n;
  return times(n, (i) => start + step * (i + between(-jitter, jitter)));
};

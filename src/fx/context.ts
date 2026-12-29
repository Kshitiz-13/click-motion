export interface Point {
  x: number;
  y: number;
}

/** Everything an effect needs to know about one click. */
export interface FxContext extends Point {
  el: HTMLElement;
  rect: DOMRect;
  /** Accent for particles: data-fx-color, then --highlight, then the text colour. */
  color: string;
  /** The control's own text colour, for effects drawn on top of it. */
  ink: string;
}

export type Effect = (context: FxContext) => void;

/** Without a point, as for a keyboard click, effects start from the centre. */
export function createContext(el: HTMLElement, at?: Point): FxContext {
  const rect = el.getBoundingClientRect();
  const style = getComputedStyle(el);
  return {
    el,
    rect,
    x: at?.x ?? rect.left + rect.width / 2,
    y: at?.y ?? rect.top + rect.height / 2,
    color: el.dataset.fxColor || style.getPropertyValue("--highlight").trim() || style.color,
    ink: style.color,
  };
}

/** The control's icon: the element marked data-fx-icon, or its first svg. */
export const findIcon = (el: HTMLElement) =>
  el.querySelector<HTMLElement | SVGElement>("[data-fx-icon]") ?? el.querySelector("svg");

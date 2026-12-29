/** Particles kept alive at once. Clicks beyond this play nothing. */
const MAX_NODES = 160;

export type Style = Partial<Record<Extract<keyof CSSStyleDeclaration, string>, string>>;
let overlay: HTMLElement | null = null;

/** One fixed layer above the page, so effects never move the layout or catch a click. */
function getOverlay() {
  if (!overlay?.isConnected) {
    overlay = document.createElement("div");
    overlay.setAttribute("aria-hidden", "true");
    overlay.dataset.fxLayer = "";
    Object.assign(overlay.style, {
      position: "fixed",
      inset: "0",
      overflow: "hidden",
      pointerEvents: "none",
      zIndex: "2147483000",
      contain: "strict",
    } satisfies Style);
    document.body.append(overlay);
  }
  return overlay;
}

export const isOverlayFull = () => (overlay?.childElementCount ?? 0) > MAX_NODES;

/**
 * Add an absolutely placed node, to the overlay unless told otherwise.
 * `markup` is parsed as HTML: pass constants and numbers only.
 */
export function spawn(style: Style, markup = "", parent: Element = getOverlay()) {
  const node = document.createElement("div");
  Object.assign(node.style, { position: "absolute" }, style);
  node.innerHTML = markup;
  parent.append(node);
  return node;
}

/** Find a node inside markup that we wrote ourselves, so a miss is a bug. */
export function part(node: Element, selector: string) {
  const found = node.querySelector(selector);
  if (!found) throw new Error(`No "${selector}" in the markup`);
  return found;
}

/** Inline style for a box in the overlay, given in viewport pixels. */
export const box = (left: number, top: number, width: number, height: number): Style => ({
  left: `${left}px`,
  top: `${top}px`,
  width: `${width}px`,
  height: `${height}px`,
});

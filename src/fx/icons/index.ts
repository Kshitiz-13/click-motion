import { move } from "../engine";
import { iconParts } from "./catalog";
import type { Part } from "./parts";

export type IconFxName = keyof typeof iconParts;

export const iconFxNames = Object.keys(iconParts) as IconFxName[];

/** Animate the parts of a Tabler icon. The svg must be the icon the name was made for. */
export function playIcon(name: IconFxName, svg: SVGElement) {
  const paths = [...svg.querySelectorAll("path")];
  svg.style.overflow = "visible"; // Parts may travel past the 24 x 24 box.

  const parts: Part[] = iconParts[name];
  for (const { on, keyframes, timing, origin, stagger } of parts) {
    const targets = on === "all" ? paths : on.map((i) => paths[i]).filter(Boolean);
    targets.forEach((path, i) => {
      path.style.transformBox = "view-box";
      path.style.transformOrigin = origin;
      if ("strokeDasharray" in keyframes) path.setAttribute("pathLength", "1");
      move(path, keyframes, { ...timing, delay: (timing.delay ?? 0) + i * stagger });
    });
  }
}

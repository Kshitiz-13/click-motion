import type { Effect } from "../context";
import { glint, jelly, orbit, ripple, shake, tilt, trace, underline } from "./control";
import { check, launch, spin } from "./icon";
import { confetti, dust, glyphs, hearts, pixels, plusOne, ring, sparkle, spokes } from "./pointer";

export { tint } from "./control";

/** Effects that work on any control. Each key is a data-fx name. */
export const effects = {
  sparkle,
  spokes,
  confetti,
  dust,
  ring,
  hearts,
  "plus-one": plusOne,
  glyphs,
  pixels,
  ripple,
  trace,
  glint,
  orbit,
  jelly,
  shake,
  tilt,
  underline,
  check,
  launch,
  spin,
} satisfies Record<string, Effect>;

export type EffectName = keyof typeof effects;

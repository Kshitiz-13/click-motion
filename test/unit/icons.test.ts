import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { effectGroups } from "../../src/demo/effect-catalog";
import { iconGroups } from "../../src/demo/icon-catalog";
import { fxNames, iconFxNames } from "../../src/fx";
import { iconParts } from "../../src/fx/icons/catalog";

const items = iconGroups.flatMap((group) => group.items);

describe("demo", () => {
  it("shows every effect once", () => {
    const shown = [...effectGroups.flatMap((group) => group.items), ...items].map((item) => item.fx);
    expect(shown.toSorted()).toEqual(fxNames.toSorted());
  });
});

describe.each(items)("$fx", ({ fx, icon }) => {
  const parts = iconParts[fx];
  const paths = [...renderToStaticMarkup(createElement(icon)).matchAll(/<path d="([^"]+)"/g)].map(([, d]) => d);
  const pathCount = paths.length;
  const moved = parts.flatMap(({ on }) => (on === "all" ? Array.from({ length: pathCount }, (_, i) => i) : on));

  // Animations address paths by position. If this fails after a Tabler update,
  // look at the icon in the demo before accepting the new snapshot.
  it("was made for the paths this icon still has", () => {
    expect(paths).toMatchSnapshot();
  });

  it("moves paths its icon has, each in one part", () => {
    expect(Math.max(...moved)).toBeLessThan(pathCount);
    expect(new Set(moved).size).toBe(moved.length);
  });

  it("has a time and a curve for every keyframe", () => {
    for (const { keyframes, timing } of parts) {
      const [first, ...others] = Object.values(keyframes).map((frames) => frames.length);
      for (const count of others) expect(count).toBe(first);
      if (timing.times) expect([timing.times.length, timing.times.at(-1)]).toEqual([first, 1]);
      if (Array.isArray(timing.ease)) expect(timing.ease).toHaveLength(first - 1);
    }
  });
});

it("gives icon animations and effects different names", () => {
  expect(new Set(fxNames).size).toBe(fxNames.length);
  expect(iconFxNames.length).toBeGreaterThan(0);
});

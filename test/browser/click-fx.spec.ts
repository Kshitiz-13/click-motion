import { expect, test, type Page } from "@playwright/test";

const button = (page: Page, fx: string) => page.locator(`.cell [data-fx="${fx}"]`);
const overlayNodes = (page: Page) => page.locator("[data-fx-layer] > *");

/** Click every control on the page at once and list those that did not animate. */
const clickAll = (page: Page) =>
  page.evaluate(() => {
    const idle: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>(".cell [data-fx]")) {
      const before = document.getAnimations().length;
      el.click();
      if (document.getAnimations().length <= before) idle.push(el.dataset.fx ?? "");
    }
    return idle;
  });

const showEffects = (page: Page) => page.getByRole("button", { name: "Click effects" }).click();

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(button(page, "bell")).toBeVisible();
});

test("every icon animation plays and returns to rest", async ({ page }) => {
  expect(await clickAll(page)).toEqual([]);
  await expect
    .poll(() =>
      page.evaluate(() =>
        [...document.querySelectorAll<SVGPathElement>(".cell path")]
          .filter(({ style }) => style.transform || style.opacity || style.strokeDasharray)
          .concat([...document.querySelectorAll<SVGPathElement>(".cell path")].filter((p) => p.getAnimations().length))
          .map((path) => path.closest<HTMLElement>("[data-fx]")?.dataset.fx),
      ),
    )
    .toEqual([]);
});

test("every effect plays and leaves nothing behind", async ({ page }) => {
  await showEffects(page);
  const names = await page
    .locator(".cell [data-fx]")
    .evaluateAll((all) => all.map((el) => (el as HTMLElement).dataset.fx ?? ""));
  for (const name of names) {
    const animates = await button(page, name).evaluate((el: HTMLElement) => {
      document.getAnimations().forEach((animation) => {
        animation.finish();
      });
      el.click();
      return document.getAnimations().some((animation) => animation.playState === "running");
    });
    expect(animates, name).toBe(true);
  }
  await expect(overlayNodes(page)).toHaveCount(0);
  await expect(page.locator(".cell [data-fx] > div")).toHaveCount(0);
  await expect(button(page, "check")).toHaveAttribute("style", "");
});

test("a second click continues from the current pose", async ({ page }) => {
  const [before, after] = await button(page, "phone").evaluate((el: HTMLElement) => {
    const path = el.querySelector("path");
    if (!path) throw new Error("The button has no icon");
    const angle = () => {
      const { a, b } = new DOMMatrix(getComputedStyle(path).transform);
      return (Math.atan2(b, a) * 180) / Math.PI;
    };
    el.click();
    // Hold the swing part-way, so the test does not depend on timing.
    const [swing] = path.getAnimations();
    swing.pause();
    swing.currentTime = 150;
    const first = angle();
    el.click();
    return [first, angle()];
  });
  expect(Math.abs(before)).toBeGreaterThan(1);
  expect(after).toBeCloseTo(before, 0);
});

test("a keyboard press starts from the centre of the control", async ({ page }) => {
  await showEffects(page);
  await button(page, "ring").focus();
  await page.keyboard.press("Enter");
  const box = await button(page, "ring").boundingBox();
  if (!box) throw new Error("The button is not visible");
  const left = await overlayNodes(page)
    .first()
    .evaluate((el: HTMLElement) => parseFloat(el.style.left));
  expect(left).toBeCloseTo(box.x + box.width / 2, 0);
});

test("a disabled control stays still", async ({ page }) => {
  const count = await button(page, "bell").evaluate((el: HTMLElement) => {
    el.setAttribute("aria-disabled", "true");
    el.click();
    return el.getAnimations({ subtree: true }).filter((a) => !(a instanceof CSSTransition)).length;
  });
  expect(count).toBe(0);
});

test("reduced motion replaces movement with a tint", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const result = await button(page, "rocket").evaluate((el: HTMLElement) => {
    el.click();
    return {
      moving: [...el.querySelectorAll("path")].flatMap((path) => path.getAnimations()).length,
      tints: document.querySelector("[data-fx-layer]")?.childElementCount,
    };
  });
  expect(result).toEqual({ moving: 0, tints: 1 });
});

test("names can be combined and unknown ones are ignored", async ({ page }) => {
  const result = await button(page, "bell").evaluate((el: HTMLElement) => {
    el.dataset.fx = "bell nonsense ring";
    el.click();
    return {
      icon: el.querySelector("path")?.getAnimations().length,
      rings: document.querySelector("[data-fx-layer]")?.childElementCount,
    };
  });
  expect(result).toEqual({ icon: 1, rings: 2 });
});

test("data-fx-color cannot add markup to the page", async ({ page }) => {
  await showEffects(page);
  await button(page, "trace").evaluate((el: HTMLElement) => {
    el.dataset.fxColor = `"><img src=x>`;
    el.click();
  });
  await expect(page.locator("img")).toHaveCount(0);
});

test("the demo fits a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
});

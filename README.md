# Click motion

Click animations for buttons and links, built on `motion/mini`: twenty effects that work
on anything, and a set of icon animations made for [Tabler Icons](https://tabler.io/icons) (MIT).

```bash
npm install
npm run dev   # opens the demo at http://127.0.0.1:4321
```

## Use it in an app

Copy `src/fx` into the project. It needs `motion`, and `react` only for `react.tsx`.
Mount `<ClickFx />` once near the root, then name an effect on any control:

```tsx
<button data-fx="sparkle">Say hello</button>
<button data-fx="ring" data-fx-color="tomato">Notify me</button>
```

Icon animations move the parts of one specific Tabler icon, so pair the name with its icon.
Names can be combined:

```tsx
import { IconBell } from "@tabler/icons-react";

<button data-fx="bell ring">
  <IconBell size={18} /> Notify me
</button>;
```

Play one from code when it should wait for a result:

```ts
import { play } from "./fx";
if (sent) play("confetti", button);
play(["bell", "ring"], button);
```

## Behaviour

- Particles are drawn in a fixed overlay, so they never move the layout or catch a click.
- The colour is `data-fx-color`, then the `--highlight` variable, then the control's text colour.
- Icon effects use the first `svg` in the control, or the element marked `data-fx-icon`.
- A keyboard press plays the effect from the centre of the control. Disabled controls stay still.
- With reduced motion on, every effect becomes a short tint. Check still shows its tick.

- Clicked again part-way, a swing carries on from its current pose and a full turn finishes.

## Timing

`src/fx/tokens.ts` is the only place with durations and curves. Effects name a token, such as
`"fast"` or `"smoothOut"`, and TypeScript rejects a raw number. Delays are counted in steps of
`STAGGER`.

## Add an effect

- **For any control:** write a function in `src/fx/effects/` and add it to `effects/index.ts`.
- **For one Tabler icon:** add an entry to `src/fx/icons/catalog.ts`, listing the paths to move.

The key is the `data-fx` name. Show it in the demo with a row in `src/demo/effect-catalog.ts` or
`src/demo/icon-catalog.ts`, then run `npm run check`.

## Checks

```bash
npm run check         # everything below
npm run lint          # ESLint and Prettier
npm test              # icon animations against the paths of their icons
npm run test:browser  # behaviour in Chromium, Firefox and WebKit
```

The browser tests need `npx playwright install` once. `@tabler/icons-react` is pinned to an exact
version, because icon animations address paths by position. A snapshot of those paths fails if an
update changes them.

## Licence

MIT. Tabler Icons are MIT too, and belong to their authors.

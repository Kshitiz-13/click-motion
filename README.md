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

<button data-fx="bell ring"><IconBell size={18} /> Notify me</button>
```

Play one from code when it should wait for a result:

```ts
import { play } from "./fx";
if (sent) play("confetti", button);
```

## Behaviour

- Particles are drawn in a fixed overlay, so they never move the layout or catch a click.
- The colour is `data-fx-color`, then the `--highlight` variable, then the control's text colour.
- Icon effects use the first `svg` in the control, or the element marked `data-fx-icon`.
- A keyboard press plays the effect from the centre of the control. Disabled controls stay still.
- With reduced motion on, every effect becomes a short tint. Check still shows its tick.

## Add an effect

Write a function in `src/fx/effects.ts` and add it to `effects`. Its key is the `data-fx` name.
Icon animations live in `src/fx/icons.ts`; add an entry with the paths to move.
Show it in the demo by adding a row to `src/demo/catalog.tsx`.

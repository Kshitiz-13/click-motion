import { useState } from "react";
import { play, settings, type FxName } from "../fx";
import { ClickFx } from "../fx/react";
import { EffectCell, IconCell } from "./cells";
import { effectGroups } from "./effect-catalog";
import { iconGroups } from "./icon-catalog";

const SLOW_SPEED = 0.2;
const views = {
  icons: { label: "Icon buttons", intro: "Icon buttons where the icon does its own job when you click it." },
  effects: { label: "Click effects", intro: "Effects for any button or link, with or without an icon." },
};
type View = keyof typeof views;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.theme = isDark ? "dark" : "light";
}

export function App() {
  const [view, setView] = useState<View>("icons");
  const [isSlow, setIsSlow] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  function toggleSpeed() {
    settings.speed = isSlow ? 1 : SLOW_SPEED;
    setIsSlow(!isSlow);
  }

  async function playAll() {
    setIsPlaying(true);
    for (const el of document.querySelectorAll<HTMLElement>(".cell [data-fx]")) {
      el.scrollIntoView({ block: "nearest" });
      play(el.dataset.fx as FxName, el);
      await wait(550 / settings.speed);
    }
    setIsPlaying(false);
  }

  return (
    <main>
      <ClickFx />
      <header>
        <div>
          <h1>Click motion</h1>
          <p>{views[view].intro}</p>
        </div>
        <div className="tools">
          <button type="button" className="btn plain" onClick={() => void playAll()} disabled={isPlaying}>
            Play all
          </button>
          <button type="button" className="btn plain" aria-pressed={isSlow} onClick={toggleSpeed}>
            Slow motion
          </button>
          <button type="button" className="btn plain" onClick={toggleTheme}>
            Switch theme
          </button>
        </div>
      </header>

      <nav aria-label="Collection">
        {(Object.keys(views) as View[]).map((id) => (
          <button
            key={id}
            type="button"
            className="btn plain"
            aria-pressed={view === id}
            disabled={isPlaying}
            onClick={() => setView(id)}
          >
            {views[id].label}
          </button>
        ))}
      </nav>

      {view === "icons" &&
        iconGroups.map(({ title, items }) => (
          <section key={title}>
            <h2>{title}</h2>
            <ul className="dense">
              {items.map((item) => (
                <IconCell key={item.fx} item={item} />
              ))}
            </ul>
          </section>
        ))}

      {view === "effects" &&
        effectGroups.map(({ title, note, items }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{note}</p>
            <ul>
              {items.map((item) => (
                <EffectCell key={item.fx} item={item} />
              ))}
            </ul>
          </section>
        ))}
    </main>
  );
}

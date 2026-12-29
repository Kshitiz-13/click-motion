import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { play, settings, type FxName } from "../fx";
import { ClickFx } from "../fx/react";
import { groups, iconGroups, type IconItem, type Item } from "./catalog";
import "./demo.css";

function Row({ item }: { item: Item }) {
  const Icon = item.icon;
  return (
    <li className="cell">
      <div className="stage">
        <button type="button" className={`btn ${item.kind ?? "plain"}`} data-fx={item.fx}>
          {Icon && item.fx !== "launch" && <Icon size={18} stroke={1.75} aria-hidden />}
          {item.label}
          {Icon && item.fx === "launch" && <Icon size={18} stroke={1.75} aria-hidden />}
        </button>
      </div>
      <h3>{item.name}</h3>
      <p>{item.use}</p>
      <code>data-fx="{item.fx}"</code>
    </li>
  );
}

function IconCell({ item: { fx, icon: Icon, label } }: { item: IconItem }) {
  return (
    <li className="cell small">
      <div className="stage">
        <button type="button" className="btn plain" data-fx={fx}>
          <Icon size={18} stroke={1.75} aria-hidden />
          {label}
        </button>
      </div>
      <code>data-fx="{fx}"</code>
    </li>
  );
}

function App() {
  const [view, setView] = useState<"icons" | "effects">("icons");
  const [slow, setSlow] = useState(false);
  const [playing, setPlaying] = useState(false);

  async function playAll() {
    setPlaying(true);
    for (const el of document.querySelectorAll<HTMLElement>(".cell [data-fx]")) {
      el.scrollIntoView({ block: "nearest" });
      play(el.dataset.fx as FxName, el);
      await new Promise((r) => setTimeout(r, 550 / settings.speed));
    }
    setPlaying(false);
  }

  return (
    <main>
      <ClickFx />
      <header>
        <div>
          <h1>Click motion</h1>
          <p>
            {view === "icons"
              ? "Icon buttons where the icon does its own job when you click it."
              : "Effects for any button or link, with or without an icon."}
          </p>
        </div>
        <div className="tools">
          <button type="button" className="btn plain" onClick={playAll} disabled={playing}>
            Play all
          </button>
          <button
            type="button"
            className="btn plain"
            aria-pressed={slow}
            onClick={() => {
              settings.speed = slow ? 1 : 0.2;
              setSlow(!slow);
            }}
          >
            Slow motion
          </button>
          <button
            type="button"
            className="btn plain"
            onClick={() => {
              const dark = document.documentElement.classList.toggle("dark");
              localStorage.theme = dark ? "dark" : "light";
            }}
          >
            Switch theme
          </button>
        </div>
      </header>
      <nav aria-label="Collection">
        <button type="button" className="btn plain" aria-pressed={view === "icons"} disabled={playing} onClick={() => setView("icons")}>
          Icon buttons
        </button>
        <button type="button" className="btn plain" aria-pressed={view === "effects"} disabled={playing} onClick={() => setView("effects")}>
          Click effects
        </button>
      </nav>
      {view === "icons" && iconGroups.map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          <ul className="dense">
            {group.items.map((item) => (
              <IconCell key={item.fx} item={item} />
            ))}
          </ul>
        </section>
      ))}
      {view === "effects" && groups.map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          <p>{group.note}</p>
          <ul>
            {group.items.map((item) => (
              <Row key={item.fx} item={item} />
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

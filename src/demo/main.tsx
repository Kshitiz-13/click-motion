import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { play, settings } from "../fx";
import { ClickFx } from "../fx/react";
import { groups, type Item } from "./catalog";
import "./demo.css";

function Row({ item }: { item: Item }) {
  const Icon = item.icon;
  return (
    <li className="cell">
      <div className="stage">
        <button type="button" className={`btn ${item.kind ?? "plain"}`} data-fx={item.fx}>
          {Icon && item.fx !== "launch" && <Icon size={15} aria-hidden />}
          {item.label}
          {Icon && item.fx === "launch" && <Icon size={15} aria-hidden />}
        </button>
      </div>
      <h3>{item.name}</h3>
      <p>{item.use}</p>
      <code>data-fx="{item.fx}"</code>
    </li>
  );
}

function App() {
  const [slow, setSlow] = useState(false);
  const [playing, setPlaying] = useState(false);

  async function playAll() {
    setPlaying(true);
    for (const el of document.querySelectorAll<HTMLElement>(".cell [data-fx]")) {
      el.scrollIntoView({ block: "nearest" });
      play(el.dataset.fx as Item["fx"], el);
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
          <p>Twenty small click effects for the portfolio. Click a button to see its effect.</p>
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
      {groups.map((group) => (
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

import { useState } from "react";
import { prompts } from "./prompts";

// The colours used for the mystery boxes (from your design).
// The boxes cycle through these colours.
const BOX_COLORS = [
  "#7E4FC4", // purple
  "#46A92B", // green
  "#39A7E1", // blue
  "#E5392B", // red
  "#2BB5A6", // teal
  "#2E74D6", // deeper blue
  "#EC7A1C", // orange
  "#FFC21C", // gold
];

// The screens (pages) the game can show.
type Screen = "home" | "how" | "boxes" | "task" | "done";

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [current, setCurrent] = useState(0); // which box was opened
  const [opened, setOpened] = useState<number[]>([]); // boxes already played

  // Open a box: remember it, then show its speaking task.
  function openBox(index: number) {
    if (!opened.includes(index)) setOpened([...opened, index]);
    setCurrent(index);
    setScreen("task");
  }

  // Start a fresh game.
  function playAgain() {
    setOpened([]);
    setCurrent(0);
    setScreen("home");
  }

  return (
    <div className="app">
      {/* ---------- HOME SCREEN ---------- */}
      {screen === "home" && (
        <div className="screen center">
          <div className="gift-big">🎁</div>
          <h1 className="title">Mystery Speaking Box</h1>
          <p className="subtitle">A fun speaking game</p>
          <button className="btn" onClick={() => setScreen("how")}>
            Let&apos;s Play! ▶
          </button>
        </div>
      )}

      {/* ---------- HOW TO PLAY SCREEN ---------- */}
      {screen === "how" && (
        <div className="screen">
          <h2 className="heading">How to Play</h2>
          <ol className="steps">
            <li>
              <span className="step-num">1</span>
              I pick a mystery box — anyone can choose!
            </li>
            <li>
              <span className="step-num">2</span>
              The box opens and shows a speaking task.
            </li>
            <li>
              <span className="step-num">3</span>
              Speak about it — give it your best try!
            </li>
            <li>
              <span className="step-num">4</span>
              Go back and pick another box. Keep playing!
            </li>
          </ol>
          <button className="btn" onClick={() => setScreen("boxes")}>
            Start the Game ▶
          </button>
        </div>
      )}

      {/* ---------- PICK A BOX SCREEN ---------- */}
      {screen === "boxes" && (
        <div className="screen">
          <button className="home-btn" onClick={() => setScreen("home")}>
            ⌂
          </button>
          <h2 className="heading">Pick a box!</h2>
          {opened.length > 0 && opened.length < prompts.length && (
            <p className="well-done">Well done! 🎉</p>
          )}

          <div className="grid">
            {prompts.map((_, index) => (
              <button
                key={index}
                className={"box" + (opened.includes(index) ? " box-opened" : "")}
                style={{ background: BOX_COLORS[index % BOX_COLORS.length] }}
                onClick={() => openBox(index)}
              >
                <span className="ribbon-v" />
                <span className="ribbon-h" />
                <span className="box-num">{index + 1}</span>
                {opened.includes(index) && <span className="check">✓</span>}
              </button>
            ))}
          </div>

          {opened.length === prompts.length && (
            <button className="btn" onClick={() => setScreen("done")}>
              Finish ▶
            </button>
          )}
        </div>
      )}

      {/* ---------- SPEAKING TASK SCREEN ---------- */}
      {screen === "task" && (
        <div className="screen center">
          <button className="home-btn" onClick={() => setScreen("home")}>
            ⌂
          </button>
          <div
            className="task-card"
            style={{ borderColor: BOX_COLORS[current % BOX_COLORS.length] }}
          >
            <div
              className="task-num"
              style={{ color: BOX_COLORS[current % BOX_COLORS.length] }}
            >
              {String(current + 1).padStart(2, "0")}
            </div>
            <div className="task-label">YOUR SPEAKING TASK</div>
            <p className="task-text">{prompts[current]}</p>
          </div>
          <button className="btn-back" onClick={() => setScreen("boxes")}>
            ← Back to the boxes
          </button>
        </div>
      )}

      {/* ---------- WELL DONE SCREEN ---------- */}
      {screen === "done" && (
        <div className="screen center">
          <div className="gift-big">🎁</div>
          <h1 className="title">Well Done!</h1>
          <p className="subtitle">Great speaking, everyone! 🌟</p>
          <button className="btn" onClick={playAgain}>
            Play Again ↺
          </button>
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
import "./index.css";

const App = () => {
  const [counter, setCounter] = useState(0);
  const [running, setRunning] = useState(false);

  // 🔥 Auto Counter Logic
  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setCounter((prev) => prev + 1);
    }, 1000);

    // cleanup
    return () => clearInterval(timer);
  }, [running]);

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">⏱️ Auto Counter</h2>

        <div className="count-box">
          <span className="count">{counter}</span>
        </div>

        <div className="buttons">
          <button className="btn dec" onClick={() => setCounter(counter - 1)}>
            −
          </button>

          <button className="btn inc" onClick={() => setCounter(counter + 1)}>
            +
          </button>
        </div>

        <button
          className={`play-btn ${running ? "pause" : "play"}`}
          onClick={() => setRunning(!running)}
        >
          {running ? "⏸ Pause" : "▶ Start"}
        </button>
      </div>
    </div>
  );
};

export default App;


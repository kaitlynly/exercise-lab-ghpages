import { useEffect, useMemo, useState } from "react";

function formatMs(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const centis = Math.floor((ms % 1000) / 10);
  return `${minutes}:${String(seconds).padStart(2, "0")}.${String(centis).padStart(2, "0")}`;
}

export default function RunningExercise() {
  const [startMs, setStartMs] = useState(() => Date.now());
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [laps, setLaps] = useState([]);

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 100);
    return () => clearInterval(id);
  }, []);

  const elapsedMs = useMemo(() => nowMs - startMs, [nowMs, startMs]);

  function recordLap() {
    setLaps((prev) => [...prev, elapsedMs]);
  }

  function resetRun() {
    setStartMs(Date.now());
    setNowMs(Date.now());
    setLaps([]);
  }

  return (
    <div style={{ border: "1px solid #333", borderRadius: 12, padding: 16, marginTop: 16 }}>
      <h2 style={{ marginTop: 0 }}>Running</h2>

      <div style={{ fontSize: 28, fontVariantNumeric: "tabular-nums" }}>
        {formatMs(elapsedMs)}
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
        <button onClick={recordLap}>Record Lap</button>
        <button onClick={resetRun}>Reset</button>
      </div>

      <h3 style={{ marginBottom: 8, marginTop: 18 }}>Laps</h3>

      {laps.length === 0 ? (
        <p style={{ marginTop: 0, opacity: 0.8 }}>No laps yet. Click “Record Lap”.</p>
      ) : (
        <ol style={{ marginTop: 0 }}>
          {laps.map((lapMs, index) => (
            <li key={`${lapMs}-${index}`} style={{ fontVariantNumeric: "tabular-nums" }}>
              Lap {index + 1}: {formatMs(lapMs)}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

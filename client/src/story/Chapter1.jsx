// client/src/chapters/Chapter1.jsx
import { useEffect, useRef, useState } from "react";
import CinematicScene from "../engine/CinematicScene";
import { chapter1Dialogues } from "./dialogues";

export default function Chapter1({ next }) {
  const [line, setLine] = useState(0);
  const [zoom, setZoom] = useState(1);
  const ambientRef = useRef(null);

  useEffect(() => {
    if (ambientRef.current) {
      ambientRef.current.volume = 0.4;
      ambientRef.current.loop = true;
      ambientRef.current.play().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const newZoom = 1 + Math.random() * 0.08;
    requestAnimationFrame(() => setZoom(newZoom));
  }, [line]);

  return (
    <CinematicScene>
      <div
        style={{
          transform: `scale(${zoom})`,
          transition: "transform 1s ease",
          textAlign: "center",
          color: "#0f0",
        }}
      >
        <audio ref={ambientRef} src="/chapter1.mp3" />
        <h1>Chapter 1 – Infiltrate the Simulation</h1>
        <p>{chapter1Dialogues[line]}</p>
        {line < chapter1Dialogues.length - 1 ? (
          <button onClick={() => setLine(line + 1)}>Next</button>
        ) : (
          <button onClick={next}>Complete Chapter 1</button>
        )}
      </div>
    </CinematicScene>
  );
}

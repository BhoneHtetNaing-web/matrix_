import { useEffect, useRef, useState } from "react";
import CinematicScene from "../engine/CinematicScene";
import { chapter3Dialogues } from "./dialogues";

export default function Chapter3({ restart }) {
  const [line, setLine] = useState(0);
  const ambientRef = useRef(null);

  useEffect(() => {
    if (ambientRef.current) {
      ambientRef.current.volume = 0.5;
      ambientRef.current.loop = true;
      ambientRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <CinematicScene tension={4}>
      {/* chapter content */}
      <div className="absolute inset-0 flex items-center justify-centert">
        <audio ref={ambientRef} src="/heartbeat.mp3" />
        <h1 className="matrix-glow text-3xl">Chapter 3 — Agent Protocol</h1>

        <p className="dialogue">{chapter3Dialogues[line]}</p>
        <p className="opacity-60">
            Press Shift + H to unlock hidden protocol.
        </p>
        {line < chapter3Dialogues.length - 1 ? (
          <button onClick={() => setLine(line + 1)}>Stay Focused</button>
        ) : (
          <button onClick={restart} className="border border-green-500 px-6 py-2 hover:bg-green-900 transition">Restart Simulation</button>
        )}

        <style>{`
        .agent {
          height:100%;
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          background: radial-gradient(circle, #001100, black);
          color:#00ff88;
          font-size:26px;
          text-align:center;
        }
        .dialogue {
          max-width:850px;
          margin:20px;
          animation: glitchFade 1.5s ease;
        }
        button {
          padding:12px 24px;
          border:1px solid #00ff88;
          background:black;
          color:#00ff88;
          cursor:pointer;
        }
        button:hover {
          background:#00ff88;
          color:black;
        }
        @keyframes glitchFade {
          0% { opacity:0; transform:translateX(-5px);}
          50% { transform:translateX(5px);}
          100% { opacity:1; transform:translateX(0);}
        }
      `}</style>
      </div>
    </CinematicScene>
  );
}

// // client/story/chapter1.js
// export const chapter1 = [
//   { character: "Unknown", text: "Wake up, Bhone." },
//   { character: "Unknown", text: "The system is watching you." },
//   { character: "Trinity", text: "We don’t have much time." },
//   { character: "Trinity", text: "They’re coming." }
// ];

// export default function Chapter1({ onComplete }) {
//   return (
//     <div className="chapter">
//       <h1>Chapter 1 - Infiltrate the Simulation</h1>
//       <p>Matrix rain flows, glitch overlays, cinematic zoom...</p>
//       <button onClick={onComplete}>Complete Chapter 1</button>
//     </div>
//   );
// }

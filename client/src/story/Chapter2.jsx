import { useEffect, useRef, useState } from "react";
import CinematicScene from "../engine/CinematicScene";
import { chapter2Dialogues } from "./dialogues";

export default function Chapter2({ next }) {
  const [line, setLine] = useState(0);
  const ambientRef = useRef(null);
  
  useEffect(() => {
    if (ambientRef.current) {
      ambientRef.current.volume = 0.4;
      ambientRef.current.loop = true;
      ambientRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <CinematicScene>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center space-y-6">
        <audio ref={ambientRef} src="/chapter2.mp3" />
        <h1>Chapter 2 — The Construct</h1>

        <p className="dialogue matrix-glow text-xl">{chapter2Dialogues[line]}</p>

        {line < chapter2Dialogues.length - 1 ? (
          <button onClick={() => setLine(line + 1)}>Continue</button>
        ) : (
          <button onClick={next} className="border border-green-500 px-6 py-2 hover:bg-green-900 transition">Enter the Real World</button>
        )}

        <style>{`
        .construct {
          height:100%;
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          background:black;
          color:white;
          font-size:28px;
          text-align:center;
        }
        .dialogue {
          max-width:800px;
          margin:20px;
          animation: fadeIn 1.2s ease;
        }
        button {
          padding:12px 24px;
          border:1px solid white;
          background:black;
          color:white;
          cursor:pointer;
        }
        button:hover {
          background:white;
          color:black;
        }
        @keyframes fadeIn {
          from { opacity:0; transform:translateY(10px);}
          to { opacity:1; transform:translateY(0);}
        }
      `}</style>
      </div>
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

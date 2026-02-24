import { useEffect, useRef, useState } from "react";

export default function Cinematic({ children, intensity = 0, onSuccess }) {
  const frameRef = useRef(null);
  const [shakeOffset, setShakeOffset] = useState({ x: 0, y: 0 });

  <audio autoPlay loop>
    <source src="/chapter1.mp3" />
  </audio>;

  useEffect(() => {
    setTimeout(() => {
      console.log("Cinematic Done");
      onSuccess?.();
    }, 3000);
  }, []);
  /* ===========================
     Camera Shake Engine
  =========================== */
  useEffect(() => {
    if (!intensity) return;

    let frame;

    const shake = () => {
      const x = (Math.random() - 0.5) * intensity;
      const y = (Math.random() - 0.5) * intensity;
      setShakeOffset({ x, y });

      frame = requestAnimationFrame(shake);
    };

    shake();

    return () => cancelAnimationFrame(frame);
  }, [intensity]);

  /* ===========================
     Direct DOM transform via ref
  =========================== */
  useEffect(() => {
    if (!frameRef.current) return;

    frameRef.current.style.transform = `translate(${shakeOffset.x}px, ${shakeOffset.y}px)`;
  }, [shakeOffset]);

  return (
    <div className="cinematic-wrapper">
      {/* Letterbox */}
      <div className="letterbox top" />
      <div className="letterbox bottom" />

      <div ref={frameRef} className="cinematic-frame">
        {children}
      </div>
    </div>
  );
}

// import { useEffect, useState } from "react";

// export default function CinematicScene({ children }) {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const t = setTimeout(() => setVisible(true), 50);
//     return () => clearTimeout(t);
//   }, []);

//   <audio autoPlay loop>
//     <source src="/chapter1.mp3" />
//   </audio>
//   return (
//     <div className={`cinematic ${visible ? "visible" : ""}`}>
//       {/* Letterbox */}
//       <div className="letterbox top" />
//       <div className="letterbox bottom" />

//       {/* Glitch Layer */}
//       <div className="glitch-overlay" />

//       {children}

//       <style>{`
//         .cinematic {
//           height: 100vh;
//           width: 100vw;
//           background: black;
//           overflow: hidden;
//           position: relative;
//           opacity: 0;
//           transform: scale(1.05);
//           transition: opacity 1.2s ease, transform 1.5s ease;
//         }

//         .cinematic.visible {
//           opacity: 1;
//           transform: scale(1);
//         }

//         .letterbox {
//           position: absolute;
//           width: 100%;
//           height: 80px;
//           background: black;
//           z-index: 10;
//           transition: height 1s ease;
//         }

//         .top { top: 0; }
//         .bottom { bottom: 0; }

//         .glitch-overlay {
//           position: absolute;
//           inset: 0;
//           pointer-events: none;
//           background: repeating-linear-gradient(
//             to bottom,
//             rgba(0,255,0,0.05) 0px,
//             rgba(0,255,0,0.05) 2px,
//             transparent 3px,
//             transparent 6px
//           );
//           animation: glitch 0.4s infinite;
//         }

//         @keyframes glitch {
//           0% { transform: translateX(0); }
//           25% { transform: translateX(-1px); }
//           50% { transform: translateX(1px); }
//           75% { transform: translateX(-1px); }
//           100% { transform: translateX(0); }
//         }
//       `}</style>
//     </div>
//   );
// }

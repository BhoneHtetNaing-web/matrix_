import { useEffect, useState } from "react";

export default function TransitionTest({ onSuccess }) {
  const [timer, setTimer] = useState(10);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof onSuccess === "function") {
        onSuccess();
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [onSuccess]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          if (onSuccess) {
            onSuccess();
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [onSuccess]);

  return (
    <div className="survival">
      <h1>SYSTEM INSTABILITY</h1>
      <h2>Survive: {timer}</h2>

      <style>{`
        .survival {
          height:100vh;
          background:black;
          color:#00ff88;
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          animation: glitch 0.2s infinite;
        }

        @keyframes glitch {
          0% { transform:translateX(-2px); }
          50% { transform:translateX(2px); }
          100% { transform:translateX(-2px); }
        }
      `}</style>
    </div>
  );
}
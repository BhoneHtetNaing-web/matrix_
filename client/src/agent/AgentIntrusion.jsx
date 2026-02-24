// client/AgentIntrusion.jsx
import { useEffect, useState } from "react";

export default function AgentIntrusion() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    const lines = [
      "TRACE DETECTED.",
      "Unauthorized root access.",
      "You are not supposed to be here, Bhone.",
      "This is your last warning."
    ];
    let i = 0;
    const interval = setInterval(() => {
      setMessage(lines[i]);
      i++;
      if (i === lines.length) clearInterval(interval);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="agent-overlay shake">
      <h1>AGENT SMITH</h1>
      <p>{message}</p>
      <p>Type: override</p>
    </div>
  );
}
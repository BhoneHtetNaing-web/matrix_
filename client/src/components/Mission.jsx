// client/Mission.jsx
import { useState } from "react";

export default function Mission({ onComplete }) {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("Objective: Breach Node-7");

  const handleKey = (e) => {
    if (e.key === "Enter") {
      if (input.toLowerCase() === "breach node-7") {
        setStatus("Access Granted. Node-7 breached!");
        setTimeout(onComplete, 2000);
      } else if (input.toLowerCase().includes("scan") || input.toLowerCase().includes("trace")) {
        setStatus("Partial scan complete. No access granted.");
      } else {
        setStatus("Command Failed. Try again.");
      }
      setInput("");
    }
  };

  return (
    <div style={{ padding: 80 }}>
      <h2>MISSION: NODE-7</h2>
      <p>{status}</p>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKey}
        style={{ background: "black", color: "#0f0", border: "none", outline: "none" }}
        autoFocus
      />
    </div>
  );
}
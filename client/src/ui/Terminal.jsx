// client/Terminal.jsx
import { useState, useEffect } from "react";
import AgentIntrusion from "../agent/AgentIntrusion";
import useSound from "use-sound";

export default function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [intrusion, setIntrusion] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const heartbeat = "/chapter3.mp3";
  const [play] = useSound(heartbeat, { volume: 0.2 });


  // Random intrusion trigger
  useEffect(() => {
    const randomTime = Math.random() * 15000 + 10000;
    const timer = setTimeout(() => {
      setIntrusion(true);
      setFrozen(true);
    }, randomTime);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (intrusion) {
      play(); // trigger heartbeat during agent intrusion
    }
  }, [intrusion, play]);

  const handleCommand = (e) => {
    if (e.key === "Enter") {
      let response = "";

      switch (input.toLowerCase()) {
        case "override":
          if (intrusion) {
            setIntrusion(false);
            setFrozen(false);
            response = "Firewall restored. Agent disconnected.";
          } else {
            response = "Nothing to override.";
          }
          break;
        case "help":
          response = "Commands: help, override, breach, trace";
          break;
        default:
          response = "Unknown command.";
      }

      setHistory([...history, `> ${input}`, response]);
      setInput("");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      {intrusion && <AgentIntrusion />}

      {history.map((line, i) => (
        <p key={i}>{line}</p>
      ))}

      <div>
        <span>{"> "}</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleCommand}
          disabled={frozen}
          style={{ background: "black", border: "none", color: "#0f0", outline: "none" }}
        />
      </div>
    </div>
  );
}
import { useEffect, useState } from "react";

const messages = [
  "Establishing encrypted tunnel...",
  "Bypassing Sentinel firewall...",
  "Decrypting Zion access key...",
  "Injecting payload into mainframe...",
  "SYSTEM BREACHED."
];

export default function DeepHack({ onComplete }) {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setLogs(prev => [...prev, messages[i]]);
      i++;

      if (i === messages.length) {
        clearInterval(interval);
        setTimeout(onComplete, 2000);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div style={{ padding: 60 }}>
      {logs.map((log, i) => (
        <p key={i}>{log}</p>
      ))}
    </div>
  );
}
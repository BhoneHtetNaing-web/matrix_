import { useEffect, useState } from "react";

export default function HackSimulation() {
  const [log, setLog] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomIP = `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;
      setLog((prev) => [
        ...prev.slice(-10),
        `Injecting payload to ${randomIP} ... SUCCESS`
      ]);
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: 40 }}>
      {log.map((line, i) => (
        <p key={i}>{line}</p>
      ))}
    </div>
  );
}
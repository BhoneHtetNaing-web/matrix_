import { useEffect, useState } from "react";

const bootLines = [
  "INITIALIZING SYSTEM...",
  "LOADING KERNEL MODULES...",
  "ESTABLISHING SECURE LINK...",
  "AUTHENTICATING USER...",
  "IDENTITY: BHONE",
  "STATUS: UNSTABLE",
  "CONNECTING TO NODE-7...",
  "ACCESSING THE MATRIX...",
];

export default function BootSequence({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState([]);

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setVisibleLines((prev) => [...prev, bootLines[index]]);
      index++;

      if (index === bootLines.length) {
        clearInterval(interval);
        setTimeout(onComplete, 2000);
      }
    }, 900);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const audio = new Audio("/chapter3.mp3");
    audio.volume = 0.2;
    audio.loop = true;
    audio.play();

    return () => audio.pause();
  }, []);

  return (
    <div className="boot-container">
      {visibleLines.map((line, i) => (
        <p key={i} className="boot-line">
          {line}
        </p>
      ))}
    </div>
  );
}

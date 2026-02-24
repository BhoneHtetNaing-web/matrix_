import { useEffect, useState } from "react";

export default function TerminalTyping({ text, speed = 50, onComplete }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayed((prev) => prev + text.charAt(index));
      index++;
      if (index >= text.length) {
        clearInterval(interval);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, onComplete]);

  return (
    <p className="text-green-300 sm:text-3xl md:text-5xl font-mono whitespace-pre-wrap">
      {displayed}
      <span className="animate-blink">█</span>
    </p>
  );
}
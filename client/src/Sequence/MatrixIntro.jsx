import { useEffect, useState } from "react";

const script = [
  "Wake up, Bhone...",
  "The Matrix has you...",
  "Follow the white rabbit.",
  "Knock, knock, Bhone."
];

export default function MatrixIntro({ onComplete }) {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setLines(prev => [...prev, script[i]]);
      i++;
      if (i === script.length) {
        clearInterval(interval);
        setTimeout(onComplete, 2000);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div style={{ padding: 80 }}>
      {lines.map((line, i) => (
        <p key={i}>{line}</p>
      ))}
    </div>
  );
}
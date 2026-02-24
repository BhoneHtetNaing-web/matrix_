// import { useState, useEffect } from "react";

// const dialoguesData = {
//   dialogue1: [
//     "This… is the Construct.",
//     "A loading program. A blank canvas.",
//     "We can load anything here.",
//   ],
//   dialogue2: [
//     "The Agents are the system’s defense mechanism.",
//     "They are everywhere.",
//     "They can enter anyone still connected.",
//   ],
// };

// export default function DialogueEngine({ scene, onComplete }) {
//   const [index, setIndex] = useState(0);
//   const [displayed, setDisplayed] = useState("");

//   const dialogues = dialoguesData[scene] || [];

//   useEffect(() => {
//     if (!dialogues.length) return;

//     if (index >= dialogues.length) {
//       onComplete && onComplete(scene === "dialogue1" ? 2 : "redpill");
//       return;
//     }

//     let i = 0;
//     const currentLine = dialogues[index];
//     const typingInterval = setInterval(() => {
//       setDisplayed((prev) => prev + currentLine[i]);
//       i++;
//       if (i >= currentLine.length) clearInterval(typingInterval);
//     }, 50);

//     return () => clearInterval(typingInterval);
//   }, [index, dialogues, scene, onComplete]);

//   useEffect(() => {
//     if (displayed.length === (dialogues[index]?.length || 0)) {
//       const timeout = setTimeout(() => setIndex((prev) => prev + 1), 1000);
//       return () => clearTimeout(timeout);
//     }
//   }, [displayed, index, dialogues]);

//   return (
//     <div className="absolute inset-0 flex justify-center items-center text-green-400 text-3xl p-10 z-40">
//       {displayed}
//     </div>
//   );
// }

// DialogueEngine.jsx
import { useState, useEffect, useRef } from "react";
import TerminalTyping from "../ui/TerminalTyping"; // your typing effect component

const chapter1Dialogues = [
  "Wake up, Neo.",
  "The matrix has you",
  "The signal is real.",
  "They are watching.",
  "You must decide.",
  "The system is watching you.",
  "We don't have much time",
  "They're coming.",
  "The simulation is unstable.",
  "Your mission is to infiltrate the mainframe.",
  "Agents are everywhere. Stay hidden.",
  "Follow the white rabbie",
  "Knock, knock, Neo."
];

export default function DialogueEngine({
  dialogues = chapter1Dialogues,
  onComplete,
  audioSrc,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const audioRef = useRef(null);

  useEffect(() => {
    // Play audio once dialogues starts
    if (audioSrc && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  }, [currentIndex, audioSrc]);

  useEffect(() => {
    if (currentIndex >= dialogues.length) {
      onComplete?.();
      return;
    }
    const fullText = dialogues[currentIndex];
    let charIndex = 0;

    const interval = setInterval(() => {
      if (charIndex < fullText.length) {
        const nextChar = Math.random() < 0.02 ? "" : fullText[charIndex];
        setDisplayed((prev) => prev + nextChar);
        charIndex++;
      } else {
        clearInterval(interval);

        setTimeout(() => {
          setDisplayed("");
          setCurrentIndex((prev) => prev + 1);
        }, 800);
      }
    }, 80);
    return () => clearInterval(interval);
  }, [currentIndex, dialogues, onComplete]);

  return (
    <div className="absolute inset-0 flex flex-col justify-end p-10 text-green-400 z-50">
      {/* <TerminalTyping
        text={dialogues[currentIndex]}
        onComplete={handleNext} // automatically move to next line when typing finishes
      /> */}
      <p className="text-green-400 sm:text-4xl md:text-6xl font-mono tracking-wider whitespace-pre-wrap animate-fade-in">
        {displayed}
        <span className="animate-blink">█</span>
      </p>
      {
        audioSrc &&
      <audio
        ref={audioRef}
        src={audioSrc}
        autoPlay
        loop
        muted
        onCanPlay={() => (audioRef.current.muted = false)}
        className="hidden"
      />
}
    </div>
  );
}

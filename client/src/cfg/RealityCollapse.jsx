// RealityCollapse.jsx
import { useEffect } from "react";

export default function RealityCollapse({ onComplete }) {
  useEffect(() => {
    // Simulate collapse animation duration
    const timer = setTimeout(() => {
      onComplete?.(); // call onComplete if it exists
    }, 3000); // 3 seconds animation duration

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black text-red-500 z-50">
      <h1 className="text-5xl animate-pulse">
        Reality Collapsing...
      </h1>
      {/* Optional: add visual distortion effect */}
      <div className="absolute inset-0 bg-black opacity-50 mix-blend-overlay animate-ping"></div>
    </div>
  );
}
// components/MatrixColorGrade.jsx
export default function MatrixColorGrade({ intensity = 1 }) {
  return (
    <>
      {/* Green Film Color Grade */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 999,
          mixBlendMode: "color",
          background: `rgba(0,255,120,${0.08 * intensity})`,
        }}
      />

      {/* Contrast + Brightness */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 998,
          backdropFilter: `contrast(${1.15 * intensity}) brightness(${1.05 *
            intensity})`,
        }}
      />

      {/* Subtle Scanlines */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 997,
          background:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 1px, transparent 2px, transparent 4px)",
          opacity: 0.2,
        }}
      />
    </>
  );
}
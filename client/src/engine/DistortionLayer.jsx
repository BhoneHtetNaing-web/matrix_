export default function DistortionLayer({ active }) {
  if (!active) return null;

  return (
    <div
      style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        background:
          "radial-gradient(circle at center, transparent 40%, rgba(0,255,0,0.05) 80%)",
        mixBlendMode: "screen",
        animation: "warp 0.8s ease-in-out",
        pointerEvents: "none",
      }}
    />
  );
}
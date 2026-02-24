import { useState } from "react";

export default function useGameState() {
  const [rep, setRep] = useState(0);
  const [alignment, setAlignment] = useState("neutral");

  return {
    rep,
    setRep,
    alignment,
    setAlignment
  };
}
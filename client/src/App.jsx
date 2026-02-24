import { useState, useCallback } from "react";

// Core
import BootScreen from "./cfg/BootScreen";
import RedPillChoice from "./redpill/RedPillChoice";
import Mission from "./components/Mission";
import Dashboard from "./pages/Dashboard";

// Cinematic Systems
import CinematicScene from "./engine/CinematicScene";
import DialogueEngine from "./storyDriven/DialogueEngine";
// import useCinematic from "./engine/useCinematic";

// Effects
import MatrixRain from "./components/MatrixRain";
import RealityCollapse from "./cfg/RealityCollapse";
import DeepHack from "./cfg/DeepHack";
import NetworkFeed from "./components/NetworkFeed";
import AgentIntrusion from "./agent/AgentIntrusion";

// Terminal
import Terminal from "./ui/Terminal";
import TerminalTyping from "./ui/TerminalTyping";

// Error safety
import { ErrorBoundary } from "react-error-boundary";

export default function App() {
  const [scene, setScene] = useState("boot");
  const [intrusion, setIntrusion] = useState(false);
  const [collapse, setCollapse] = useState(false);


  const handleStart = () => {
    setScene("boot");

  };


  const handleBootComplete = () => setScene("cinematic");
  const handleCinematicComplete = () => setScene("dialogue1");
  const handleDialogueComplete = (next) => {
    if (next === 2);
    if (next === 3);

    if (next === "redpill") setScene("redpill");
    else setScene("mission");
  };

  // const cinematic = useCinematic(); // 🎬 hook safe

  const goTo = useCallback((next) => {
    setScene(next);
  }, []);

  const triggerIntrusion = () => {
    setIntrusion(true);
    setTimeout(() => setIntrusion(false), 3000);
  };

  const triggerCollapse = () => {
    setCollapse(true);
    setTimeout(() => setCollapse(false), 4000);
  };

  return (
    <>
      <ErrorBoundary
        fallback={<div style={{ color: "red" }}>System Failure</div>}
      >
        <MatrixRain />
        <div className="scene-layer">
          {intrusion && <AgentIntrusion />}

          {collapse && <RealityCollapse />}

          {/* BOOT */}
          {scene === "boot" && <BootScreen onComplete={handleBootComplete} />}

          {/* CINEMATIC INTRO */}
          {scene === "cinematic" && (
            <CinematicScene onSuccess={handleCinematicComplete} />
          )}

          {/* DIALOGUE ENGINE */}
          {(scene === "dialogue1" || scene === "dialogue2") && (
            <DialogueEngine scene={scene} onComplete={handleDialogueComplete} />
          )}

          {/* RED PILL CHOICE */}
          {scene === "redpill" && (
            <RedPillChoice
              onChooseRed={() => {
                triggerCollapse();
                goTo("mission");
              }}
              onChooseBlue={() => goTo("dashboard")}
            />
          )}

          {/* Wake up Neo overlay */}
          {scene === "boot" && (
            <p className="absolute inset-0 flex justify-center items-center text-[6rem] sm:text-[10rem] animate-fade-in z-50">
              Welcome from the Matrix Simulation OS
            </p>
          )}

          {/* MISSION MODE */}
          {scene === "mission" && (
            <Mission
              onHack={() => triggerIntrusion()}
              onComplete={() => goTo("deepHack")}
            />
          )}

          {scene === "realityCollapse" && (
            <RealityCollapse onComplete={() => goTo("dashboard")} />
          )}

          {/* DEEP HACK */}
          {scene === "deepHack" && (
            <DeepHack onComplete={() => goTo("network")} />
          )}

          {scene === "breach" && (
            <div style={{ padding: 60 }}>
              <h1>ACCESS LEVEL: ROOT</h1>
              <p>Welcome to Zion, Bhone.</p>
              <button onClick={() => goTo("terminal")}>
                Enter Terminal
              </button>
            </div>
          )}

          {/* NETWORK FEED */}
          {scene === "network" && (
            <NetworkFeed onComplete={() => goTo("terminal")} />
          )}

          {/* Matrix Intro */}
          {scene === "intro" && (
            <MatrixIntro onComplete={() => goTo("terminal")} />
          )}

          {/* TERMINAL */}
          {scene === "terminal" && (
            <Terminal>
              <TerminalTyping text="Wake up, Bhone..." />
            </Terminal>
          )}

          {/* DASHBOARD SAFE END */}
          {scene === "dashboard" && <Dashboard />}

          {scene === "boot" && (
            <button
              className="absolute bottom-10 left-1/2 -translate-x-1/2 px-6 py-3 bg-green-700 hover:bg-green-500 rounded"
              onClick={handleStart}
            >
              FOLLOW THE WHITE RABBIT, NEO.
            </button>
          )}
        </div>
      </ErrorBoundary>
    </>
  );
}

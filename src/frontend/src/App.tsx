import { useMemo, useState } from "react";
import ApologyCard from "./components/ApologyCard";
import BackgroundLayer from "./components/BackgroundLayer";
import Footer from "./components/Footer";
import ForgiveMeButton from "./components/ForgiveMeButton";
import ForgiveMeModal from "./components/ForgiveMeModal";
import HeroSection from "./components/HeroSection";
import MusicPlayer from "./components/MusicPlayer";
import Navigation from "./components/Navigation";
import ParticlesLayer from "./components/ParticlesLayer";
import PromiseSection from "./components/PromiseSection";

export default function App() {
  const [showModal, setShowModal] = useState(false);

  const bouncingHearts = useMemo(() => {
    const hearts = ["💕", "💖", "💗", "💓", "💕", "💖", "💗", "💓"];
    return hearts.map((heart, i) => ({
      id: i,
      emoji: heart,
      left: `${[8, 88, 92, 5, 15, 82, 75, 25][i]}%`,
      top: `${[20, 25, 55, 65, 78, 70, 35, 45][i]}%`,
      duration: `${[1.8, 2.2, 1.6, 2.4, 2.0, 1.7, 2.3, 1.9][i]}s`,
      delay: `${[0, 0.4, 0.8, 1.2, 0.2, 0.6, 1.0, 1.4][i]}s`,
      fontSize: [
        "22px",
        "26px",
        "20px",
        "24px",
        "18px",
        "28px",
        "22px",
        "20px",
      ][i],
    }));
  }, []);

  const musicNotes = useMemo(() => {
    const notes = ["♪", "♫", "♩", "♬", "♪", "♫"];
    return notes.map((note, i) => ({
      id: i,
      char: note,
      left: `${[10, 85, 20, 78, 35, 65][i]}%`,
      top: `${[30, 38, 55, 52, 68, 72][i]}%`,
      duration: `${[3.0, 2.5, 3.5, 2.8, 3.2, 2.6][i]}s`,
      delay: `${[0, 0.5, 1.0, 1.5, 0.8, 1.2][i]}s`,
      color: ["#f9a8d4", "#c084fc", "#f9a8d4", "#a78bfa", "#fbcfe8", "#ddd6fe"][
        i
      ],
      fontSize: ["20px", "18px", "22px", "18px", "20px", "16px"][i],
    }));
  }, []);

  return (
    <div
      className="relative min-h-screen overflow-x-hidden"
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      {/* Fixed background */}
      <BackgroundLayer />

      {/* Fixed particles overlay */}
      <ParticlesLayer />

      {/* Bouncing emoji hearts */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {bouncingHearts.map((h) => (
          <span
            key={h.id}
            className="absolute animate-bounce-custom select-none"
            style={{
              left: h.left,
              top: h.top,
              fontSize: h.fontSize,
              animationDuration: h.duration,
              animationDelay: h.delay,
              filter: "drop-shadow(0 0 6px rgba(244,114,182,0.5))",
            }}
          >
            {h.emoji}
          </span>
        ))}
      </div>

      {/* Music notes */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {musicNotes.map((n) => (
          <span
            key={n.id}
            className="absolute animate-float-note select-none"
            style={{
              left: n.left,
              top: n.top,
              fontSize: n.fontSize,
              color: n.color,
              opacity: 0.7,
              animationDuration: n.duration,
              animationDelay: n.delay,
            }}
          >
            {n.char}
          </span>
        ))}
      </div>

      {/* Scrollable content */}
      <div className="relative z-20">
        <Navigation />

        <main>
          <HeroSection />
          <div
            id="apology"
            className="flex flex-col items-center px-4 pb-16 gap-10"
          >
            <ApologyCard />
            <ForgiveMeButton onForgive={() => setShowModal(true)} />
          </div>
          <PromiseSection />
        </main>

        <Footer />
      </div>

      {/* Forgive me modal */}
      {showModal && <ForgiveMeModal onClose={() => setShowModal(false)} />}

      {/* Floating music player */}
      <MusicPlayer />
    </div>
  );
}

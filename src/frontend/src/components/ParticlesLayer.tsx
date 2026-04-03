import { useMemo } from "react";

interface Petal {
  id: number;
  left: number;
  duration: number;
  delay: number;
  size: number;
  emoji: string;
  opacity: number;
}

interface FloatingHeart {
  id: number;
  left: number;
  duration: number;
  delay: number;
  color: string;
  size: number;
}

interface Sparkle {
  id: number;
  left: number;
  top: number;
  duration: number;
  delay: number;
  size: number;
}

export default function ParticlesLayer() {
  const petals = useMemo<Petal[]>(() => {
    const lefts = [
      3, 8, 14, 20, 26, 32, 38, 44, 50, 56, 62, 68, 74, 80, 86, 91, 5, 15, 25,
      40,
    ];
    const durations = [
      8, 10, 7, 11, 9, 12, 8.5, 10.5, 7.5, 11.5, 9.5, 8, 10, 7, 11, 9, 12, 8.5,
      10, 7.5,
    ];
    const delays = [
      0, 1.5, 3, 0.5, 2, 4, 1, 3.5, 0.8, 2.5, 4.5, 1.2, 3, 0.3, 2.2, 4, 1.8,
      3.2, 0.6, 2.8,
    ];
    const sizes = [
      16, 20, 14, 18, 22, 16, 20, 14, 18, 22, 16, 20, 14, 18, 16, 22, 18, 16,
      20, 14,
    ];
    return lefts.map((left, i) => ({
      id: i,
      left,
      duration: durations[i] ?? 9,
      delay: delays[i] ?? 0,
      size: sizes[i] ?? 16,
      emoji: "🌸",
      opacity: 0.7 + (i % 3) * 0.1,
    }));
  }, []);

  const floatingHearts = useMemo<FloatingHeart[]>(() => {
    const colors = [
      "#f472b6",
      "#e879f9",
      "#c084fc",
      "#f9a8d4",
      "#fda4af",
      "#a78bfa",
      "#f472b6",
      "#e879f9",
      "#c084fc",
      "#f9a8d4",
      "#fda4af",
      "#a78bfa",
      "#f472b6",
      "#e879f9",
      "#c084fc",
    ];
    const lefts = [5, 12, 22, 30, 40, 48, 58, 65, 72, 80, 88, 95, 18, 50, 75];
    const durations = [
      9, 11, 8, 12, 10, 9.5, 11.5, 8.5, 12, 10, 9, 11, 8, 10.5, 9.5,
    ];
    const delays = [
      0, 1, 2, 3, 4, 0.5, 1.5, 2.5, 3.5, 0.8, 1.8, 2.8, 0.3, 1.3, 2.3,
    ];
    const sizes = [18, 22, 16, 20, 24, 18, 22, 16, 20, 18, 24, 16, 22, 20, 18];
    return lefts.map((left, i) => ({
      id: i,
      left,
      duration: durations[i] ?? 10,
      delay: delays[i] ?? 0,
      color: colors[i] ?? "#f472b6",
      size: sizes[i] ?? 18,
    }));
  }, []);

  const sparkles = useMemo<Sparkle[]>(() => {
    const leftArr = [
      10, 20, 30, 40, 50, 60, 70, 80, 90, 15, 25, 35, 45, 55, 65, 75, 85, 5, 95,
      45, 12, 22, 32, 42, 52, 62, 72, 82, 92, 18,
    ];
    const topArr = [
      15, 25, 10, 35, 20, 40, 15, 30, 25, 50, 60, 45, 70, 55, 65, 80, 75, 85,
      90, 95, 5, 12, 8, 18, 22, 28, 16, 32, 42, 38,
    ];
    const durations = [
      2.0, 2.5, 1.8, 2.2, 2.8, 2.1, 2.4, 1.9, 2.6, 2.3, 2.0, 2.7, 2.1, 2.5, 1.8,
      2.3, 2.0, 2.6, 2.2, 1.9, 2.4, 2.1, 2.7, 2.3, 1.8, 2.5, 2.0, 2.2, 2.6, 2.1,
    ];
    const delays = [
      0, 0.5, 1.0, 1.5, 0.3, 0.8, 1.3, 0.2, 0.7, 1.2, 0.4, 0.9, 1.4, 0.1, 0.6,
      1.1, 0.4, 0.9, 1.6, 0.2, 0.7, 1.2, 0.3, 0.8, 1.3, 0.5, 1.0, 0.4, 1.5, 0.6,
    ];
    const sizes = [
      3, 4, 3, 5, 4, 3, 5, 4, 3, 4, 5, 3, 4, 3, 5, 4, 3, 4, 5, 3, 4, 5, 3, 4, 3,
      5, 4, 3, 4, 5,
    ];
    return leftArr.map((left, i) => ({
      id: i,
      left,
      top: topArr[i] ?? 50,
      duration: durations[i] ?? 2,
      delay: delays[i] ?? 0,
      size: sizes[i] ?? 4,
    }));
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 5 }}
    >
      {/* Falling petals */}
      {petals.map((p) => (
        <div
          key={`petal-${p.id}`}
          className="absolute top-0 select-none"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            opacity: p.opacity,
            animationName: "fall",
            animationDuration: `${p.duration}s`,
            animationTimingFunction: "linear",
            animationDelay: `${p.delay}s`,
            animationIterationCount: "infinite",
            filter: "drop-shadow(0 0 3px rgba(244,114,182,0.4))",
          }}
        >
          {p.emoji}
        </div>
      ))}

      {/* Floating hearts */}
      {floatingHearts.map((h) => (
        <div
          key={`heart-${h.id}`}
          className="absolute bottom-0 select-none"
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
            color: h.color,
            animationName: "floatUpSway",
            animationDuration: `${h.duration}s`,
            animationTimingFunction: "ease-in-out",
            animationDelay: `${h.delay}s`,
            animationIterationCount: "infinite",
            filter: `drop-shadow(0 0 4px ${h.color}88)`,
          }}
        >
          ♥
        </div>
      ))}

      {/* Sparkles */}
      {sparkles.map((s) => (
        <div
          key={`sparkle-${s.id}`}
          className="absolute select-none"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            fontSize: `${s.size}px`,
            animationName: "sparkle",
            animationDuration: `${s.duration}s`,
            animationTimingFunction: "ease-in-out",
            animationDelay: `${s.delay}s`,
            animationIterationCount: "infinite",
            color: "rgba(255,255,255,0.9)",
            textShadow: "0 0 6px rgba(255,200,220,0.8)",
          }}
        >
          ✦
        </div>
      ))}
    </div>
  );
}

import { useMemo } from "react";

interface Star {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
}

interface ShootingStar {
  id: number;
  top: number;
  left: number;
  delay: number;
  duration: number;
}

export default function BackgroundLayer() {
  const stars = useMemo<Star[]>(() => {
    const seed = [
      [8, 12],
      [15, 8],
      [22, 20],
      [30, 5],
      [38, 15],
      [45, 9],
      [55, 18],
      [62, 6],
      [70, 14],
      [78, 22],
      [85, 7],
      [92, 17],
      [5, 32],
      [18, 28],
      [25, 38],
      [35, 30],
      [48, 25],
      [58, 35],
      [68, 29],
      [75, 40],
      [88, 33],
      [3, 48],
      [12, 52],
      [28, 45],
      [40, 55],
      [52, 48],
      [65, 58],
      [80, 50],
      [90, 42],
      [10, 65],
      [20, 72],
      [32, 60],
      [42, 68],
      [55, 75],
      [67, 62],
      [77, 70],
      [85, 65],
      [95, 78],
      [6, 82],
      [16, 88],
      [26, 80],
      [38, 85],
      [50, 90],
      [60, 82],
      [72, 88],
      [82, 80],
      [92, 85],
      [4, 95],
      [14, 92],
      [24, 98],
      [36, 93],
      [46, 97],
      [56, 94],
      [66, 96],
      [76, 92],
      [86, 98],
      [96, 90],
      [2, 75],
      [50, 4],
      [70, 78],
    ];
    const sizes = [
      2, 3, 2, 4, 2, 3, 2, 3, 4, 2, 3, 2, 4, 2, 3, 2, 3, 2, 4, 2, 3, 2, 4, 3, 2,
      3, 2, 4, 2, 3, 2, 3, 4, 2, 3, 2, 4, 2, 3, 2, 3, 2, 4, 2, 3, 2, 3, 4, 2, 3,
      2, 3, 4, 2, 3, 2, 3, 2, 4, 2,
    ];
    const durations = [
      2.1, 1.7, 2.8, 1.5, 2.3, 3.0, 1.9, 2.5, 1.6, 2.7, 2.2, 1.8, 2.9, 1.4, 2.6,
      3.1, 1.7, 2.4, 1.5, 2.8, 2.0, 1.9, 2.5, 1.6, 2.3, 2.9, 1.8, 2.1, 2.7, 1.5,
      2.4, 2.0, 1.6, 2.8, 2.2, 1.9, 2.6, 1.4, 2.3, 2.7, 2.1, 1.8, 2.9, 1.6, 2.4,
      2.0, 1.7, 2.5, 1.5, 2.3, 2.8, 1.9, 2.1, 2.6, 1.8, 2.4, 1.5, 2.7, 2.2, 1.6,
    ];
    const delays = [
      0, 0.3, 0.8, 1.2, 0.5, 1.8, 0.1, 0.9, 1.4, 0.4, 1.1, 0.7, 1.6, 0.2, 0.6,
      1.3, 0.9, 1.7, 0.3, 0.8, 1.5, 0.1, 1.0, 0.5, 1.9, 0.4, 1.2, 0.7, 1.6, 0.2,
      0.9, 1.4, 0.6, 1.8, 0.3, 1.1, 0.5, 1.7, 0.8, 0.1, 1.3, 0.6, 1.9, 0.4, 1.0,
      0.7, 1.5, 0.2, 0.9, 1.6, 0.3, 1.1, 0.5, 1.8, 0.7, 1.3, 0.2, 0.8, 1.4, 0.6,
    ];
    return seed.map(([left, top], i) => ({
      id: i,
      left: left ?? 0,
      top: top ?? 0,
      size: sizes[i] ?? 2,
      duration: durations[i] ?? 2,
      delay: delays[i] ?? 0,
    }));
  }, []);

  const shootingStars = useMemo<ShootingStar[]>(
    () => [
      { id: 0, top: 10, left: 5, delay: 0, duration: 3 },
      { id: 1, top: 20, left: 60, delay: 8, duration: 2.5 },
      { id: 2, top: 8, left: 30, delay: 14, duration: 3.5 },
    ],
    [],
  );

  return (
    <div
      className="fixed inset-0 z-0"
      style={{
        background:
          "linear-gradient(145deg, #fce4ec 0%, #f8bbd0 15%, #e1bee7 35%, #ce93d8 55%, #b39ddb 75%, #9575cd 100%)",
      }}
    >
      {/* Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full animate-twinkle"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            background: "rgba(255,255,255,0.9)",
            boxShadow: `0 0 ${star.size * 3}px rgba(255,255,255,0.8)`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      {/* Shooting stars */}
      {shootingStars.map((ss) => (
        <div
          key={ss.id}
          className="absolute"
          style={{
            top: `${ss.top}%`,
            left: `${ss.left}%`,
            animationName: "shootStar",
            animationDuration: `${ss.duration}s`,
            animationTimingFunction: "linear",
            animationDelay: `${ss.delay}s`,
            animationIterationCount: "infinite",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "2px",
              background:
                "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.9) 50%, rgba(255,255,255,1) 100%)",
              borderRadius: "2px",
              transform: "rotate(35deg)",
              boxShadow:
                "0 0 6px rgba(255,255,255,0.8), 0 0 12px rgba(255,200,220,0.6)",
            }}
          />
        </div>
      ))}
    </div>
  );
}

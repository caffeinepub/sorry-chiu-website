import { useMemo } from "react";

interface ForgiveMeModalProps {
  onClose: () => void;
}

interface ModalHeart {
  id: number;
  left: number;
  delay: number;
  duration: number;
  fontSize: number;
  rotateDeg: number;
  emoji: string;
}

export default function ForgiveMeModal({ onClose }: ForgiveMeModalProps) {
  const modalHearts = useMemo<ModalHeart[]>(() => {
    const emojis = [
      "💕",
      "💖",
      "💗",
      "💓",
      "❤️",
      "💕",
      "💖",
      "💗",
      "💓",
      "❤️",
      "💕",
      "💖",
      "💗",
      "💓",
      "❤️",
      "💕",
      "💖",
      "💗",
      "💓",
      "❤️",
    ];
    return emojis.map((emoji, i) => ({
      id: i,
      left: (i * 5 + 2) % 96,
      delay: i * 0.15,
      duration: 2.5 + (i % 5) * 0.4,
      fontSize: 20 + (i % 4) * 8,
      rotateDeg: -90 + i * 20,
      emoji,
    }));
  }, []);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleBackdropKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(80,20,80,0.6)", backdropFilter: "blur(10px)" }}
      onClick={handleBackdropClick}
      onKeyDown={handleBackdropKeyDown}
      role="presentation"
      data-ocid="forgive.modal"
    >
      {/* Falling hearts in modal */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {modalHearts.map((h) => (
          <div
            key={h.id}
            className="absolute select-none"
            style={
              {
                left: `${h.left}%`,
                bottom: "0",
                fontSize: `${h.fontSize}px`,
                animationName: "floatUpSway",
                animationDuration: `${h.duration}s`,
                animationTimingFunction: "ease-out",
                animationDelay: `${h.delay}s`,
                animationIterationCount: "infinite",
              } as React.CSSProperties
            }
          >
            {h.emoji}
          </div>
        ))}
      </div>

      {/* Modal card */}
      <div
        className="glass-card rounded-3xl text-center relative z-10"
        style={{
          maxWidth: "480px",
          width: "100%",
          padding: "clamp(28px, 6vw, 52px)",
          animation: "fadeInUp 0.5s ease forwards",
        }}
        data-ocid="forgive.dialog"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-pink-400 hover:text-pink-600 text-2xl transition-colors"
          aria-label="Close"
          data-ocid="forgive.close_button"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            lineHeight: 1,
          }}
        >
          ×
        </button>

        {/* Big heart */}
        <div
          className="text-center mb-4"
          style={{
            fontSize: "72px",
            animationName: "heartbeat",
            animationDuration: "1.2s",
            animationTimingFunction: "ease-in-out",
            animationIterationCount: "infinite",
            display: "block",
            filter: "drop-shadow(0 0 20px rgba(244,114,182,0.7))",
          }}
        >
          💖
        </div>

        <h2
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(28px, 5vw, 40px)",
            fontWeight: 700,
            color: "#be185d",
            textShadow: "0 0 20px rgba(244,114,182,0.5)",
            marginBottom: "12px",
            lineHeight: 1.2,
          }}
        >
          Yay! 🎉
        </h2>

        <p
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(20px, 4vw, 30px)",
            fontWeight: 600,
            color: "#7c3aed",
            marginBottom: "20px",
            textShadow: "0 0 12px rgba(168,85,247,0.4)",
          }}
        >
          💖 Chiu ne maaf kela! 💖
        </p>

        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: "clamp(14px, 2vw, 16px)",
            color: "#4c1d95",
            lineHeight: 1.7,
            marginBottom: "28px",
          }}
        >
          Thank you for giving me another chance. I promise I’ll be the person
          you deserve. I love you more than words can say. 💗
        </p>

        <div
          className="flex gap-2 justify-center mb-6"
          style={{ fontSize: "28px", letterSpacing: "4px" }}
        >
          💕 💖 💗 💓 ❤️
        </div>

        <button
          type="button"
          onClick={onClose}
          data-ocid="forgive.confirm_button"
          style={{
            borderRadius: "9999px",
            padding: "12px 36px",
            background: "linear-gradient(135deg, #f472b6, #e879f9)",
            color: "white",
            fontSize: "16px",
            fontWeight: 700,
            border: "none",
            cursor: "pointer",
            boxShadow: "0 0 20px #f472b6, 0 0 40px rgba(244,114,182,0.4)",
            fontFamily: "'Nunito', sans-serif",
            letterSpacing: "0.5px",
          }}
        >
          Always Yours 💕
        </button>
      </div>
    </div>
  );
}

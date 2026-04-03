import { useState } from "react";

const EQ_BARS = [{ delay: "0s" }, { delay: "0.2s" }, { delay: "0.4s" }];

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  const youtubeId = "K5oGSNdOAbQ";
  const embedUrl = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&loop=1&playlist=${youtubeId}&controls=0&showinfo=0&rel=0&modestbranding=1&mute=0`;

  return (
    <>
      {/* Hidden YouTube iframe for audio playback */}
      {isPlaying && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            width: "1px",
            height: "1px",
            opacity: 0,
            overflow: "hidden",
            pointerEvents: "none",
            top: 0,
            left: 0,
          }}
        >
          <iframe
            src={embedUrl}
            allow="autoplay"
            title="Background music"
            style={{ width: "1px", height: "1px", border: "none" }}
          />
        </div>
      )}

      {/* Floating pill button */}
      <button
        type="button"
        data-ocid="music_player.toggle"
        onClick={() => setIsPlaying((prev) => !prev)}
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          zIndex: 50,
          background: "rgba(255, 245, 255, 0.7)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(244, 114, 182, 0.4)",
          boxShadow: isPlaying
            ? "0 0 30px rgba(244,114,182,0.6), 0 0 60px rgba(232,121,249,0.3)"
            : "0 0 20px rgba(244,114,182,0.3)",
          borderRadius: "9999px",
          padding: "10px 20px",
          color: "#9333ea",
          fontFamily: "'Nunito', sans-serif",
          fontSize: "14px",
          fontWeight: 600,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          transition: "box-shadow 0.3s ease, transform 0.15s ease",
          transform: "translateZ(0)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.boxShadow =
            "0 0 35px rgba(244,114,182,0.7), 0 0 70px rgba(232,121,249,0.4)";
          (e.currentTarget as HTMLButtonElement).style.transform =
            "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.boxShadow = isPlaying
            ? "0 0 30px rgba(244,114,182,0.6), 0 0 60px rgba(232,121,249,0.3)"
            : "0 0 20px rgba(244,114,182,0.3)";
          (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
        }}
      >
        {isPlaying ? (
          <>
            {/* Equalizer bars */}
            <span
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: "2px",
                height: "16px",
              }}
            >
              {EQ_BARS.map((bar) => (
                <span
                  key={bar.delay}
                  style={{
                    display: "inline-block",
                    width: "3px",
                    backgroundColor: "#e879f9",
                    borderRadius: "2px",
                    animation: "equalizerBar 0.6s ease-in-out infinite",
                    animationDelay: bar.delay,
                  }}
                />
              ))}
            </span>
            <span>♫ Playing…</span>
          </>
        ) : (
          <>
            <span style={{ fontSize: "16px" }}>♪</span>
            <span>Play Song 🎵</span>
          </>
        )}
      </button>
    </>
  );
}

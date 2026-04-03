export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`;

  const pulsingHearts = [
    { id: "red", emoji: "❤️" },
    { id: "orange", emoji: "🧡" },
    { id: "yellow", emoji: "💛" },
    { id: "green", emoji: "💚" },
    { id: "blue", emoji: "💙" },
    { id: "purple", emoji: "💜" },
  ];

  return (
    <footer
      className="text-center py-8 px-4"
      style={{
        background: "rgba(80,20,80,0.25)",
        backdropFilter: "blur(10px)",
        borderTop: "1px solid rgba(255,255,255,0.2)",
      }}
    >
      {/* Pulsing hearts row */}
      <div className="flex justify-center gap-3 mb-4">
        {pulsingHearts.map((heart, i) => (
          <span
            key={heart.id}
            style={{
              fontSize: "22px",
              display: "inline-block",
              animationName: "heartbeat",
              animationDuration: "1.5s",
              animationTimingFunction: "ease-in-out",
              animationDelay: `${i * 0.2}s`,
              animationIterationCount: "infinite",
              filter: "drop-shadow(0 0 4px rgba(244,114,182,0.4))",
            }}
          >
            {heart.emoji}
          </span>
        ))}
      </div>

      {/* Main footer text */}
      <p
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: "14px",
          color: "rgba(255,230,240,0.8)",
          marginBottom: "8px",
        }}
      >
        Made with 💗 just for Chiu
      </p>

      <p
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: "12px",
          color: "rgba(255,210,230,0.6)",
        }}
      >
        © {year}.{" "}
        <a
          href={caffeineUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "rgba(255,182,193,0.8)", textDecoration: "none" }}
        >
          Built with love using caffeine.ai
        </a>
      </p>
    </footer>
  );
}

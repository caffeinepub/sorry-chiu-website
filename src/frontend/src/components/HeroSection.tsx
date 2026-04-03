export default function HeroSection() {
  return (
    <section
      id="hero"
      className="flex flex-col items-center justify-center text-center px-4 pt-8 pb-12"
      style={{ minHeight: "40vh" }}
    >
      {/* Main cursive headline */}
      <h1
        className="hero-title animate-glow-text select-none"
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: "clamp(70px, 10vw, 110px)",
          fontWeight: 700,
          color: "white",
          lineHeight: 1.1,
          animation:
            "glowText 2.5s ease-in-out infinite, fadeInUp 1s ease forwards",
          marginBottom: "16px",
        }}
      >
        Chiu…
      </h1>

      {/* Tagline poem */}
      <p
        className="poem-line select-none"
        style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: "clamp(22px, 4vw, 32px)",
          color: "#e8c4c4",
          fontStyle: "italic",
          animation: "fadeInUp 1s ease 0.4s both",
          textShadow: "0 0 15px rgba(244,114,182,0.4)",
          letterSpacing: "0.5px",
          marginBottom: "8px",
        }}
      >
        Tu nahi toh kuch nahi…
      </p>

      {/* Sub tagline */}
      <p
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: "clamp(13px, 2vw, 15px)",
          color: "rgba(255,230,240,0.85)",
          animation: "fadeInUp 1s ease 0.7s both",
          letterSpacing: "2px",
          textTransform: "uppercase",
          fontWeight: 300,
        }}
      >
        a message from my heart 💕
      </p>
    </section>
  );
}

interface ForgiveMeButtonProps {
  onForgive: () => void;
}

export default function ForgiveMeButton({ onForgive }: ForgiveMeButtonProps) {
  return (
    <section
      id="forgive"
      className="flex flex-col items-center gap-6"
      style={{ animation: "fadeInUp 1s ease 0.8s both" }}
    >
      {/* EKG + Button row */}
      <div className="flex items-center gap-4">
        {/* Left EKG line */}
        <div className="hidden sm:block">
          <svg
            width="100"
            height="40"
            viewBox="0 0 100 40"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ekgGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(244,114,182,0)" />
                <stop offset="50%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="rgba(232,121,249,0.8)" />
              </linearGradient>
            </defs>
            <path
              d="M0,20 L15,20 L22,8 L28,32 L34,20 L45,20 L52,12 L58,28 L64,20 L80,20 L85,14 L90,26 L95,20 L100,20"
              stroke="url(#ekgGrad1)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="200"
              style={{
                animationName: "ekg",
                animationDuration: "2s",
                animationTimingFunction: "ease-in-out",
                animationIterationCount: "infinite",
              }}
            />
          </svg>
        </div>

        {/* The button */}
        <button
          type="button"
          data-ocid="forgive.primary_button"
          onClick={onForgive}
          style={{
            borderRadius: "9999px",
            padding: "clamp(12px, 2vw, 18px) clamp(32px, 6vw, 56px)",
            background: "linear-gradient(135deg, #f472b6, #e879f9, #c084fc)",
            color: "white",
            fontSize: "clamp(15px, 2.5vw, 19px)",
            fontWeight: 700,
            letterSpacing: "1px",
            border: "none",
            cursor: "pointer",
            boxShadow:
              "0 0 25px #f472b6, 0 0 50px rgba(244,114,182,0.5), 0 4px 20px rgba(200,78,98,0.3)",
            fontFamily: "'Nunito', sans-serif",
            animationName: "heartbeat",
            animationDuration: "1.5s",
            animationTimingFunction: "ease-in-out",
            animationIterationCount: "infinite",
          }}
        >
          💗 Forgive Me?
        </button>

        {/* Right EKG line */}
        <div className="hidden sm:block">
          <svg
            width="100"
            height="40"
            viewBox="0 0 100 40"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ekgGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(232,121,249,0.8)" />
                <stop offset="50%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="rgba(244,114,182,0)" />
              </linearGradient>
            </defs>
            <path
              d="M0,20 L5,20 L10,14 L15,26 L20,20 L36,20 L42,8 L48,32 L54,20 L65,20 L72,12 L78,28 L84,20 L100,20"
              stroke="url(#ekgGrad2)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="200"
              style={{
                animationName: "ekg",
                animationDuration: "2s",
                animationTimingFunction: "ease-in-out",
                animationDelay: "1s",
                animationIterationCount: "infinite",
              }}
            />
          </svg>
        </div>
      </div>

      <p
        style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: "clamp(20px, 3vw, 26px)",
          color: "rgba(255,220,230,0.9)",
          textShadow: "0 0 10px rgba(244,114,182,0.5)",
          textAlign: "center",
        }}
      >
        Please give me another chance… 🌸
      </p>
    </section>
  );
}

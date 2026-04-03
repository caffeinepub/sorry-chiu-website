export default function PromiseSection() {
  const promises = [
    { id: "listen", icon: "👂", text: "I'll always listen before reacting" },
    { id: "side", icon: "🛡️", text: "I'll always take your side first" },
    { id: "sarvkahi", icon: "💝", text: "Tumhi maza sarvkahi aahat" },
    {
      id: "careful",
      icon: "🌸",
      text: "I promise to be more careful with your heart",
    },
  ];

  return (
    <section
      id="promise"
      className="flex justify-center px-4 pb-20"
      style={{ animation: "fadeInUp 1s ease 1s both" }}
    >
      <div
        className="glass-card rounded-3xl w-full"
        style={{ maxWidth: "820px", padding: "clamp(24px, 5vw, 48px)" }}
        data-ocid="promise.card"
      >
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Left column */}
          <div>
            <h2
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "clamp(20px, 3vw, 26px)",
                fontWeight: 800,
                color: "#7c3aed",
                marginBottom: "20px",
                textShadow: "0 0 15px rgba(168,85,247,0.3)",
              }}
            >
              My Sincere Apology 🌸
            </h2>
            <ul className="flex flex-col gap-4">
              {promises.map((item, i) => (
                <li
                  key={item.id}
                  className="flex items-start gap-3"
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontSize: "clamp(14px, 2vw, 16px)",
                    color: "#4c1d95",
                    lineHeight: 1.6,
                    fontWeight: 500,
                    background: "rgba(245,208,254,0.25)",
                    borderRadius: "12px",
                    padding: "10px 14px",
                    border: "1px solid rgba(216,180,254,0.4)",
                  }}
                  data-ocid={`promise.item.${i + 1}`}
                >
                  <span style={{ fontSize: "18px", flexShrink: 0 }}>
                    {item.icon}
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column */}
          <div>
            <h2
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "clamp(20px, 3vw, 26px)",
                fontWeight: 800,
                color: "#9d174d",
                marginBottom: "20px",
                textShadow: "0 0 15px rgba(244,114,182,0.3)",
              }}
            >
              Why You’re Everything 💫
            </h2>
            <div
              style={{
                background: "rgba(253,228,240,0.3)",
                borderRadius: "16px",
                padding: "20px",
                border: "1px solid rgba(251,207,232,0.4)",
              }}
            >
              <p
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "clamp(14px, 2vw, 15.5px)",
                  color: "#4a1942",
                  lineHeight: 1.85,
                  fontWeight: 400,
                  marginBottom: "16px",
                }}
              >
                Every moment without you feels incomplete. You are the reason I
                smile, the reason I try harder, and the reason I want to be
                better every single day. Losing your trust is the worst thing
                that happened to me.
              </p>
              <p
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "clamp(14px, 2vw, 15.5px)",
                  color: "#4a1942",
                  lineHeight: 1.85,
                  fontWeight: 400,
                  marginBottom: "20px",
                }}
              >
                I acted fast without thinking, and I ignored your feelings —
                that was wrong. You deserved better from me, and I know that
                now.
              </p>
              <p
                className="text-center"
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  fontSize: "clamp(20px, 3vw, 26px)",
                  color: "#be185d",
                  fontWeight: 400,
                  textShadow: "0 0 12px rgba(244,114,182,0.4)",
                  lineHeight: 1.4,
                }}
              >
                Tu nahi toh kuch nahi — aur kuch nahi chahiye mujhe.
              </p>
            </div>

            {/* Illustration */}
            <div
              className="mt-6 rounded-2xl overflow-hidden flex items-center justify-center"
              style={{
                background: "rgba(253,228,240,0.3)",
                border: "1px solid rgba(251,207,232,0.4)",
                padding: "16px",
              }}
            >
              <img
                src="/assets/generated/romantic-illustration.dim_400x400.png"
                alt="Romantic illustration"
                className="rounded-xl"
                style={{
                  maxHeight: "180px",
                  objectFit: "cover",
                  width: "100%",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ApologyCard() {
  return (
    <section
      id="apology-card"
      className="w-full animate-fade-in-up"
      style={{
        maxWidth: "680px",
        animation: "fadeInUp 1s ease 0.4s both",
      }}
    >
      <div
        className="glass-card rounded-3xl"
        style={{ padding: "clamp(24px, 5vw, 44px)" }}
        data-ocid="apology.card"
      >
        {/* Card header */}
        <div className="text-center mb-6">
          <p
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "12px",
              letterSpacing: "3.5px",
              textTransform: "uppercase",
              color: "#a855f7",
              fontWeight: 600,
              marginBottom: "8px",
            }}
          >
            FROM MY HEART
          </p>
          <span style={{ fontSize: "20px" }}>💕</span>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-6" style={{ opacity: 0.5 }}>
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, #e879f9, transparent)",
            }}
          />
          <span style={{ fontSize: "14px", color: "#c084fc" }}>♡ ♡ ♡</span>
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, #e879f9, transparent)",
            }}
          />
        </div>

        {/* Apology message */}
        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: "clamp(15px, 2.5vw, 18px)",
            color: "#3b0764",
            lineHeight: 1.9,
            textAlign: "center",
            fontWeight: 400,
            marginBottom: "28px",
          }}
        >
          sorry yawr like mala toh decision nhi ghyacha hota mi like fast thing
          kel ani tuzya kadchi baju pn nhi janun ghetli sorry for that can i get
          a chance again to prove how worthy i am ?
        </p>

        {/* Decorative divider */}
        <div className="text-center mb-4">
          <span
            style={{
              fontSize: "18px",
              letterSpacing: "8px",
              color: "#f0abfc",
              display: "inline-block",
            }}
          >
            ♡ ♡ ♡
          </span>
        </div>

        {/* Signature */}
        <p
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(18px, 3vw, 24px)",
            color: "#9d174d",
            textAlign: "center",
            fontWeight: 600,
            textShadow: "0 0 12px rgba(244,114,182,0.4)",
          }}
        >
          — With all my love 💗
        </p>
      </div>
    </section>
  );
}

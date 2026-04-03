import { useState } from "react";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "Our Story", href: "#story" },
  { label: "Why I'm Sorry", href: "#apology" },
  { label: "My Promise", href: "#promise" },
  { label: "Forgive Me?", href: "#forgive" },
];

export default function Navigation() {
  const [active, setActive] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (item: { label: string; href: string }) => {
    setActive(item.label);
    setMobileOpen(false);
    const el = document.querySelector(item.href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="sticky top-0 z-30 flex justify-center px-4 py-3"
      style={{ paddingTop: "12px" }}
    >
      <nav
        className="glass-nav rounded-full px-5 py-2.5 flex items-center justify-between w-full gap-4"
        style={{ maxWidth: "760px" }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-xl" aria-hidden="true">
            ❤️
          </span>
          <span
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "20px",
              fontWeight: 600,
              color: "#be185d",
              textShadow: "0 0 10px rgba(244,114,182,0.4)",
            }}
          >
            Chiu…
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.label}
              data-ocid={`nav.${item.label
                .toLowerCase()
                .replace(/[^a-z]/g, "-")
                .replace(/-+/g, "-")
                .replace(/^-|-$/g, "")}.link`}
              onClick={() => handleNav(item)}
              className="relative px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-300"
              style={{
                color: active === item.label ? "#be185d" : "#6b21a8",
                background:
                  active === item.label
                    ? "rgba(255,255,255,0.85)"
                    : "transparent",
                boxShadow:
                  active === item.label
                    ? "0 2px 12px rgba(244,114,182,0.3)"
                    : "none",
                fontFamily: "'Nunito', sans-serif",
                fontWeight: active === item.label ? 700 : 500,
                border: "none",
                cursor: "pointer",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="sm:hidden flex flex-col gap-1 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
          }}
        >
          <span className="block w-5 h-0.5 bg-pink-700 rounded" />
          <span className="block w-5 h-0.5 bg-pink-700 rounded" />
          <span className="block w-5 h-0.5 bg-pink-700 rounded" />
        </button>
      </nav>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          className="absolute top-16 left-4 right-4 glass-nav rounded-2xl p-4 flex flex-col gap-2 z-40"
          data-ocid="nav.dropdown_menu"
        >
          {navItems.map((item) => (
            <button
              type="button"
              key={item.label}
              data-ocid={`nav.mobile.${item.label
                .toLowerCase()
                .replace(/[^a-z]/g, "-")
                .replace(/-+/g, "-")
                .replace(/^-|-$/g, "")}.link`}
              onClick={() => handleNav(item)}
              className="text-left px-4 py-2 rounded-full text-sm font-medium transition-all"
              style={{
                color: active === item.label ? "#be185d" : "#6b21a8",
                background:
                  active === item.label
                    ? "rgba(255,255,255,0.85)"
                    : "transparent",
                fontFamily: "'Nunito', sans-serif",
                border: "none",
                cursor: "pointer",
                width: "100%",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

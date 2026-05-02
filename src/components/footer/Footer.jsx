export default function Footer() {
  return (
    <footer className="w-full font-['Bebas_Neue',Impact,sans-serif]">

      {/* ===== CTA BANNER — cyan section ===== */}
      <div
        className="w-full flex flex-col md:flex-row items-center justify-between px-8 md:px-14 py-10 md:py-12 gap-6"
        style={{ backgroundColor: "#3bbfd8" }}
      >
        {/* Left: Heading */}
        <div className="flex-1">
          <h2
            className="leading-none tracking-tight"
            style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              fontSize: "clamp(36px, 5vw, 64px)",
              fontWeight: 900,
              color: "#0a0a0a",
              letterSpacing: "1px",
              lineHeight: 1,
              marginBottom: "4px",
            }}
          >
            READY TO START?
          </h2>
          <p
            style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              fontSize: "clamp(28px, 4vw, 52px)",
              fontWeight: 900,
              color: "rgba(0,0,0,0.35)",
              letterSpacing: "1px",
              lineHeight: 1,
            }}
          >
            TALK TO A BUILDER WHO GETS IT.
          </p>
        </div>

        {/* Right: Button + note */}
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <a
            href="#"
            className="inline-block px-8 py-4 text-white font-extrabold tracking-widest uppercase transition-all duration-200 hover:bg-gray-800 active:scale-95"
            style={{
              backgroundColor: "#0a0a0a",
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              fontSize: "16px",
              letterSpacing: "0.15em",
              textDecoration: "none",
            }}
          >
            BOOK FREE CONSULTATION
          </a>
          <p
            className="text-xs tracking-widest uppercase"
            style={{
              color: "rgba(0,0,0,0.45)",
              fontFamily: "sans-serif",
              fontWeight: 600,
              letterSpacing: "0.12em",
              fontSize: "10px",
            }}
          >
            NO OBLIGATION · 1 BUSINESS DAY RESPONSE
          </p>
        </div>
      </div>

      {/* ===== BOTTOM BAR — dark section ===== */}
      <div
        className="w-full flex items-center justify-between px-8 md:px-14 py-5"
        style={{ backgroundColor: "#0f0f0f" }}
      >
        {/* Logo */}
        <div
          style={{
            fontFamily: "'Bebas Neue', Impact, sans-serif",
            fontSize: "20px",
            letterSpacing: "3px",
          }}
        >
          <span style={{ color: "#ffffff" }}>SPH </span>
          <span style={{ color: "#3bbfd8" }}>BUILT</span>
        </div>

        {/* Copyright */}
        <p
          className="text-xs"
          style={{
            color: "rgba(255,255,255,0.3)",
            fontFamily: "sans-serif",
            fontSize: "11px",
            letterSpacing: "0.05em",
          }}
        >
          © 2025 SPH Built Pty Ltd · All Rights Reserved
        </p>
      </div>

    </footer>
  );
}

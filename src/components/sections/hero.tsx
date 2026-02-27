"use client";

import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";

/* ── Neobrutalist Design SVGs ── */
function PaletteCard() {
  const swatches = ["#FF6600", "#FFE500", "#0A0A0A", "#00D4E8", "#FF2D78", "#F0EBE1"];
  return (
    <div
      style={{
        border: "3px solid #0A0A0A", boxShadow: "5px 5px 0 #0A0A0A",
        background: "#fff", padding: "10px", width: 88,
        animation: "float 5s ease-in-out infinite", animationDelay: "0.5s",
        borderRadius: "4px 16px 4px 16px",
      }}
    >
      <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "0.45rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 5, color: "#0A0A0A" }}>Color Palette</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
        {swatches.map((c, i) => (
          <div key={i} style={{ width: 18, height: 18, background: c, border: "1.5px solid #0A0A0A", borderRadius: i % 2 === 0 ? "50%" : "2px" }} />
        ))}
      </div>
    </div>
  );
}

function TypographyCard() {
  return (
    <div
      style={{
        border: "3px solid #0A0A0A", boxShadow: "5px 5px 0 #FF6600",
        background: "#FFE500", padding: "8px 14px",
        animation: "floatAlt 4.5s ease-in-out infinite", animationDelay: "1.2s",
        borderRadius: "16px 4px 16px 4px",
      }}
    >
      <p style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "2.5rem", lineHeight: 1, color: "#0A0A0A", margin: 0 }}>Aa</p>
      <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "0.42rem", fontWeight: 800, textTransform: "uppercase", color: "#0A0A0A", letterSpacing: "0.12em", marginTop: 2 }}>Typography</p>
    </div>
  );
}

function PenToolSVG() {
  return (
    <div style={{ animation: "float 6s ease-in-out infinite", animationDelay: "0.8s" }}>
      <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="4" fill="#FF6600" stroke="#0A0A0A" strokeWidth="3"/>
        <path d="M16 48L32 16L48 48" stroke="#fff" strokeWidth="4" strokeLinecap="square"/>
        <path d="M22 36H42" stroke="#FFE500" strokeWidth="4" strokeLinecap="square"/>
        <circle cx="32" cy="16" r="4" fill="#FFE500" stroke="#0A0A0A" strokeWidth="2"/>
      </svg>
    </div>
  );
}

function GridRulerSVG() {
  return (
    <div style={{ animation: "floatAlt 5.5s ease-in-out infinite", animationDelay: "0.2s" }}>
      <svg width="80" height="22" viewBox="0 0 80 24" fill="none">
        <rect width="80" height="24" fill="#0A0A0A"/>
        {[0,10,20,30,40,50,60,70].map((x, i) => (
          <line key={i} x1={x+5} y1="14" x2={x+5} y2="22" stroke={i%2===0?"#FFE500":"rgba(255,255,255,0.35)"} strokeWidth="1.5"/>
        ))}
        {[0,20,40,60].map((x, i) => (
          <line key={i} x1={x+5} y1="6" x2={x+5} y2="22" stroke="#FF6600" strokeWidth="2"/>
        ))}
        <rect width="80" height="24" stroke="#FFE500" strokeWidth="2" fill="none"/>
      </svg>
    </div>
  );
}

function LayersSVG() {
  return (
    <div style={{ animation: "float 4s ease-in-out infinite", animationDelay: "1.5s" }}>
      <svg width="54" height="54" viewBox="0 0 60 60" fill="none">
        <rect x="8" y="18" width="44" height="30" fill="#F0EBE1" stroke="#0A0A0A" strokeWidth="3"/>
        <rect x="4" y="12" width="44" height="30" fill="#FFE500" stroke="#0A0A0A" strokeWidth="3"/>
        <rect x="0" y="6" width="44" height="30" fill="#FF6600" stroke="#0A0A0A" strokeWidth="3"/>
        <text x="6" y="26" fontFamily="'Inter',sans-serif" fontSize="7" fontWeight="900" fill="#fff" letterSpacing="0.05em">LAYER</text>
      </svg>
    </div>
  );
}

function BrandLogoSVG() {
  return (
    <div style={{ animation: "float 5s ease-in-out infinite", animationDelay: "0.6s" }}>
      <svg width="64" height="64" viewBox="0 0 72 72" fill="none">
        <rect width="72" height="72" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="3"/>
        <circle cx="36" cy="36" r="22" stroke="#FFE500" strokeWidth="3" fill="none"/>
        <circle cx="36" cy="36" r="12" fill="#FF6600" stroke="#FFE500" strokeWidth="2"/>
        <line x1="14" y1="36" x2="58" y2="36" stroke="#FFE500" strokeWidth="2" strokeDasharray="3 3"/>
        <line x1="36" y1="14" x2="36" y2="58" stroke="#FFE500" strokeWidth="2" strokeDasharray="3 3"/>
        <text x="50" y="16" fontFamily="'Bebas Neue',sans-serif" fontSize="9" fill="#FF6600" letterSpacing="0.05em">LOGO</text>
      </svg>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden flex flex-col"
      style={{
        height: "calc(100vh - 67px)",
        background: "#F0EBE1",
        /* Dotted grid lines — close dots within lines, lines spaced 32px apart */
        backgroundImage: `
          radial-gradient(circle, rgba(10,10,10,0.18) 1.2px, transparent 1.2px),
          radial-gradient(circle, rgba(10,10,10,0.18) 1.2px, transparent 1.2px)
        `,
        backgroundSize: "7px 32px, 32px 7px",
      }}
    >
      {/* ── Main 2-column split layout ── */}
      <div className="container flex-1 flex items-stretch h-full">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

          {/* LEFT: Logo + text */}
          <div className="flex flex-col items-center justify-evenly h-full py-4">

            {/* Logo */}
            <FadeIn delay={0.1} className="w-full">
              <div className="animate-bounce-in w-full flex justify-center">
                <Image
                  src="/logo.png"
                  alt="Race to Innovate 2.0"
                  width={680}
                  height={270}
                  className="w-full object-contain drop-shadow-2xl"
                  style={{ maxWidth: "100%", maxHeight: "230px" }}
                  priority
                />
              </div>
            </FadeIn>

            {/* Subtitle */}
            <FadeIn delay={0.2}>
              <p
                className="text-base md:text-lg font-bold text-[#0A0A0A] text-center"
                style={{ fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.5 }}
              >
                Design. Brand. Present.{" "}
                <span className="text-white px-1.5 py-0.5" style={{ background: "#FF6600", border: "2px solid #0A0A0A" }}>
                  The ultimate branding challenge
                </span>{" "}
                for creative minds.
              </p>
            </FadeIn>

            {/* Theme badge */}
            <FadeIn delay={0.3} className="w-full">
              <div
                className="shape-left w-full flex items-center justify-center gap-2 px-4 py-2 font-bold uppercase tracking-widest"
                style={{ background: "#0A0A0A", color: "#FFE500", border: "2px solid #0A0A0A", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}
              >
                <span>🎨</span>
                <span>Theme: Brandkit Development</span>
                <span>🎨</span>
              </div>
            </FadeIn>

            {/* Register Button */}
            <FadeIn delay={0.4}>
              <a
                href="https://unstop.com/competitions/race-to-innovate-20-nitte-meenakshi-institute-of-technology-bangalore-karnataka-1640606"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 text-xl font-black uppercase tracking-widest transition-transform hover:-translate-y-1"
                style={{
                  background: "#FF6600",
                  color: "#fff",
                  border: "3px solid #0A0A0A",
                  boxShadow: "6px 6px 0 #0A0A0A",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                Register Now
              </a>
            </FadeIn>

            {/* Stats row */}
            <FadeIn delay={0.5} className="w-full">
              <div className="grid grid-cols-3 gap-3 w-full">
                {[
                  { value: "1–4",     label: "Members per team", shape: "shape-diag-1", shadow: "#FFE500", i: 0 },
                  { value: "₹10K",   label: "Total prize pool",  shape: "shape-pill",   shadow: "#0A0A0A", i: 1 },
                  { value: "OFFLINE", label: "On-campus event",  shape: "shape-diag-2", shadow: "#FF6600", i: 2 },
                ].map((stat) => (
                  <div
                    key={stat.i}
                    className={`${stat.shape} text-center py-2.5 px-2`}
                    style={{
                      background: stat.i === 1 ? "#FF6600" : "#0A0A0A",
                      border: "2.5px solid #0A0A0A",
                      boxShadow: `3px 3px 0 ${stat.shadow}`,
                      color: stat.i === 1 ? "#fff" : "#FFE500",
                    }}
                  >
                    <div className="text-2xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>{stat.value}</div>
                    <div className="text-[0.6rem] font-bold uppercase tracking-wide mt-0.5" style={{ color: stat.i === 1 ? "rgba(255,255,255,0.85)" : "rgba(255,229,0,0.75)", fontFamily: "'Inter', sans-serif" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </FadeIn>

          </div>

          {/* RIGHT: Floating design widget collage */}
          <div className="hidden lg:flex relative items-center justify-center h-full pt-12">
            {/* Central figma-like canvas frame */}
            <div
              className="relative flex items-center justify-center"
              style={{
                width: 380, height: 380,
                border: "2px dashed rgba(10,10,10,0.22)",
                borderRadius: "8px",
              }}
            >
              {/* Corner markers like Figma */}
              {["top-0 left-0","top-0 right-0","bottom-0 left-0","bottom-0 right-0"].map((pos,i) => (
                <div key={i} className={`absolute ${pos} w-3 h-3`}
                  style={{ border: "2px solid #FF6600", background: "#F0EBE1", margin: "-6px" }} />
              ))}

              {/* Decorative label above frame */}
              <div
                className="absolute -top-14 left-0 text-xs font-bold uppercase tracking-widest"
                style={{ color: "#FF6600", fontFamily: "'Inter',sans-serif", opacity: 0.7 }}
              >
                Frame 1 — Brandkit
              </div>

              {/* Widget: Palette card — top-left of frame */}
              <div className="absolute -top-4 -left-8">
                <PaletteCard />
              </div>

              {/* Widget: Typography — top-right */}
              <div className="absolute -top-4 -right-8">
                <TypographyCard />
              </div>

              {/* Widget: Pen tool — bottom-left */}
              <div className="absolute -bottom-6 -left-4">
                <PenToolSVG />
              </div>

              {/* Widget: Ruler — bottom center */}
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
                <GridRulerSVG />
              </div>

              {/* Widget: Layers — right side */}
              <div className="absolute top-1/2 -right-6 -translate-y-1/2">
                <LayersSVG />
              </div>

              {/* Widget: Brand Logo — center */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <BrandLogoSVG />
              </div>

              {/* Figma-style selection handles on brand logo */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ width: 80, height: 80, border: "2px solid #FF6600", pointerEvents: "none" }}>
                {["top-0 left-0","top-0 right-0","bottom-0 left-0","bottom-0 right-0"].map((pos,i) => (
                  <div key={i} className={`absolute ${pos} w-2 h-2 bg-white`}
                    style={{ border: "2px solid #FF6600", margin: "-5px" }} />
                ))}
              </div>

              {/* Floating geometric shapes */}
              <span className="absolute top-6 left-12 text-2xl font-black select-none" style={{ color: "#FF6600", animation: "float 4s ease-in-out infinite", opacity: 0.5 }}>✦</span>
              <span className="absolute bottom-10 right-16 text-xl font-black select-none" style={{ color: "#0A0A0A", animation: "float 5s ease-in-out infinite", animationDelay: "0.7s", opacity: 0.3 }}>◆</span>
              <span className="absolute top-16 right-8 text-lg font-black select-none" style={{ color: "#FFE500", animation: "floatAlt 3.5s ease-in-out infinite", opacity: 0.8 }}>★</span>

              {/* Zoom indicator */}
              <div
                className="absolute -bottom-10 right-0 text-xs font-bold uppercase"
                style={{ color: "#0A0A0A", fontFamily: "'Inter',sans-serif", opacity: 0.45 }}
              >
                100% ▾
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker tape */}
      <div className="ticker-line py-1.5 overflow-hidden flex-shrink-0">
        <div className="marquee-track" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.78rem" }}>
          {Array(4).fill([
            "🎨 DESIGN", "◆ BRAND", "★ CREATE",
            "✦ PRESENT", "🏆 WIN", "🖌️ BRANDKIT", "💡 INNOVATE",
          ]).flat().map((word, i) => (
            <span key={i} className="mx-5">{word}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

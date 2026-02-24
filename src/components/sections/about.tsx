"use client";

import { FadeIn } from "@/components/animations/fade-in";

const highlights = [
  {
    emoji: "🎨",
    title: "Build a Brandkit",
    desc: "Design a complete, professional brand identity for a given company profile — from scratch.",
  },
  {
    emoji: "🏢",
    title: "Real Company Brief",
    desc: "Each team receives a real company profile with name, industry, audience, and description to brand.",
  },
  {
    emoji: "🤝",
    title: "Team Up",
    desc: "Work in teams of 1–4 members. Collaborate, think, and create together under a time constraint.",
  },
  {
    emoji: "🖌️",
    title: "Design Tools",
    desc: "Use Figma, Canva, or any design tool you're comfortable with to craft your brand identity.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 relative overflow-hidden"
      style={{
        background: "#0A0A0A",
        borderTop: "3px solid #0A0A0A",
        borderBottom: "3px solid #0A0A0A",
      }}
    >
      {/* Ghost watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        style={{ opacity: 0.04 }}
      >
        <span
          className="text-[16vw] font-black text-white whitespace-nowrap"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          ABOUT
        </span>
      </div>

      <div className="container relative z-10">
        {/* Header */}
        <FadeIn delay={0.1}>
          <div className="text-center mb-12">
            <span
              className="shape-diag-1 inline-block mb-3 px-4 py-1 text-xs font-bold uppercase tracking-widest"
              style={{
                background: "#FF6600",
                color: "#fff",
                border: "2px solid #fff",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              About the Event
            </span>
            <h2
              className="text-5xl md:text-7xl font-black text-white"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.02em" }}
            >
              What is{" "}
              <span className="text-[#FF6600]">Race to Innovate?</span>
            </h2>
            <div className="w-24 h-1.5 mx-auto mt-4" style={{ background: "#FFE500", border: "1px solid #0A0A0A" }} />
          </div>
        </FadeIn>

        {/* Description box */}
        <FadeIn delay={0.2}>
          <div
            className="max-w-3xl mx-auto p-8 mb-12 text-lg text-[#F0EBE1] leading-relaxed"
            style={{
              border: "3px solid #FF6600",
              boxShadow: "8px 8px 0 #FF6600",
              background: "#161616",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            <p>
              <strong className="text-[#FFE500]">Race to Innovate 2.0</strong> is a hands-on design competition organized by{" "}
              <strong className="text-[#FF6600]">Diseño Divino — UI/UX Design Club, NMIT Bengaluru</strong>, focused on{" "}
              <strong className="text-white">Brandkit Development</strong>.
            </p>
            <p className="mt-4">
              Participants work in teams to design a <strong className="text-[#FF6600]">complete, professional brand identity</strong> for a given
              company profile. The event encourages creativity, structured design thinking, and real-world branding skills.
            </p>
          </div>
        </FadeIn>

        {/* Objective box */}
        <FadeIn delay={0.3}>
          <div
            className="max-w-3xl mx-auto p-8 mb-12"
            style={{
              border: "3px solid #FFE500",
              boxShadow: "8px 8px 0 #FFE500",
              background: "#161616",
            }}
          >
            <h3
              className="text-2xl font-black text-[#FFE500] mb-5"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              🎯 Objectives
            </h3>
            <ul className="space-y-3">
              {[
                "Understand how branding works in real-world product and business scenarios",
                "Create a complete brand identity system within a time constraint",
                "Improve teamwork, creativity, and presentation skills",
                "Gain practical experience in building brandkits using design tools",
              ].map((obj, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="flex-shrink-0 w-6 h-6 flex items-center justify-center font-black text-xs mt-0.5"
                    style={{ background: "#FF6600", color: "#fff", fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.8rem" }}
                  >
                    {i + 1}
                  </span>
                  <span
                    className="text-[#F0EBE1] text-sm leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {obj}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        {/* Highlight cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h, i) => {
            const radii = [
              "24px 4px 24px 4px",
              "4px 24px 4px 24px",
              "4px 24px 24px 24px",
              "24px 4px 24px 24px",
            ];
            return (
              <FadeIn key={i} delay={0.4 + i * 0.1}>
                <div
                  className="p-6 text-center cursor-default h-full"
                  style={{
                    background: i % 2 === 0 ? "#FF6600" : "#FFE500",
                    border: "3px solid #fff",
                    borderRadius: radii[i],
                    boxShadow: "6px 6px 0 rgba(255,255,255,0.3)",
                    transition: "transform 0.15s ease, box-shadow 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = "translate(-3px, -3px)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "9px 9px 0 rgba(255,255,255,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = "translate(0, 0)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "6px 6px 0 rgba(255,255,255,0.3)";
                  }}
                >
                  <div className="text-4xl mb-3">{h.emoji}</div>
                  <h3
                    className="text-xl font-black mb-2"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      color: i % 2 === 0 ? "#fff" : "#0A0A0A",
                    }}
                  >
                    {h.title}
                  </h3>
                  <p
                    className="text-sm font-medium"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      color: i % 2 === 0 ? "rgba(255,255,255,0.85)" : "rgba(10,10,10,0.7)",
                    }}
                  >
                    {h.desc}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

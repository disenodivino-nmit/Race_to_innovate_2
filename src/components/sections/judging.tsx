"use client";

import { Target, Lightbulb, Repeat, CheckSquare, Star, Grid } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";

const criteria = [
  {
    icon: <Target className="w-10 h-10" />,
    title: "Brand Relevance & Clarity",
    description: "How well does the brandkit align with the given company profile? Is the identity clear and appropriate?",
    score: "20 pts",
    bg: "#FFE500",
    textColor: "#0A0A0A",
  },
  {
    icon: <Lightbulb className="w-10 h-10" />,
    title: "Creativity & Originality",
    description: "How original and creative is the brand identity? Does it stand out in a meaningful way?",
    score: "20 pts",
    bg: "#FF6600",
    textColor: "#fff",
  },
  {
    icon: <Repeat className="w-10 h-10" />,
    title: "Consistency",
    description: "Are all brand elements consistent across the logo, colours, typography, and applications?",
    score: "20 pts",
    bg: "#0A0A0A",
    textColor: "#fff",
  },
  {
    icon: <CheckSquare className="w-10 h-10" />,
    title: "Completeness",
    description: "Has the team submitted all required brandkit deliverables as specified in the brief?",
    score: "15 pts",
    bg: "#F0EBE1",
    textColor: "#0A0A0A",
  },
  {
    icon: <Star className="w-10 h-10" />,
    title: "Professional Quality",
    description: "How polished and professional is the overall design quality and presentation?",
    score: "15 pts",
    bg: "#FF6600",
    textColor: "#fff",
  },
  {
    icon: <Grid className="w-10 h-10" />,
    title: "Visual Hierarchy & Layout",
    description: "Is the final submission well-organised with clear visual hierarchy and effective layout?",
    score: "10 pts",
    bg: "#FFE500",
    textColor: "#0A0A0A",
  },
];

export function Judging() {
  return (
    <section
      id="judging"
      className="py-16 md:py-24"
      style={{ background: "#0A0A0A", borderBottom: "3px solid #0A0A0A" }}
    >
      <div className="container">
        <div className="text-center mb-12">
          <span
            className="shape-left inline-block mb-3 px-4 py-1 text-xs font-bold uppercase tracking-widest"
            style={{
              background: "#FFE500",
              color: "#0A0A0A",
              border: "2px solid #0A0A0A",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Scoring
          </span>
          <h2
            className="text-5xl md:text-7xl font-black text-white"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.02em" }}
          >
            Judging <span className="text-[#FF6600]">Criteria</span>
          </h2>
          <p
            className="mt-3 text-[#F0EBE1]/70 max-w-xl mx-auto text-base"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Teams will be evaluated by a panel of judges across 6 parameters totalling 100 points.
            The decision of the judges is final and binding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {criteria.map((item, index) => (
            <div
              key={index}
              className="relative flex gap-4 items-start p-6 cursor-default"
              style={{
                background: item.bg,
                border: "3px solid #fff",
                boxShadow: "6px 6px 0 rgba(255,255,255,0.2)",
                transition: "transform 0.15s ease, box-shadow 0.15s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translate(-3px, -3px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "9px 9px 0 rgba(255,255,255,0.2)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "6px 6px 0 rgba(255,255,255,0.2)";
              }}
            >
              {/* Score badge */}
              <span
                className="absolute top-3 right-4 font-black"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "1.1rem",
                  color: item.textColor,
                  opacity: 0.5,
                }}
              >
                {item.score}
              </span>

              <div
                className="flex-shrink-0 w-14 h-14 flex items-center justify-center"
                style={{ border: `2px solid ${item.textColor}`, color: item.textColor, opacity: 0.9 }}
              >
                {item.icon}
              </div>

              <div className="flex-1 pr-8">
                <h3
                  className="text-lg font-black mb-2"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: item.textColor }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif", color: item.textColor, opacity: 0.8 }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Rules strip */}
        <div
          className="max-w-6xl mx-auto mt-8 p-6"
          style={{
            border: "3px solid rgba(255,255,255,0.15)",
            boxShadow: "6px 6px 0 #FF6600",
            background: "#161616",
          }}
        >
          <h3
            className="text-xl font-black text-[#FFE500] mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            ⚠️ Rules & Guidelines
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "All work must be created during the event duration.",
              "Use of pre-made logos or copied brand assets is NOT allowed.",
              "Teams must maintain originality in concept and execution.",
              "Any form of plagiarism will lead to disqualification.",
              "The decision of the judges will be final and binding.",
            ].map((rule, i) => (
              <div key={i} className="flex items-start gap-3">
                <span
                  className="flex-shrink-0 w-5 h-5 flex items-center justify-center text-xs font-black mt-0.5"
                  style={{ background: "#FF6600", color: "#fff", fontFamily: "'Inter', sans-serif" }}
                >
                  !
                </span>
                <span
                  className="text-sm text-[#F0EBE1]/80"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {rule}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

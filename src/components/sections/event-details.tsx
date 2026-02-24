"use client";

import { FileText, Palette, Type, BookOpen, Layout, PresentationIcon } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";

const deliverables = [
  {
    icon: <FileText className="h-7 w-7" />,
    label: "Logo Design",
    value: "Primary logo + optional variations (monochrome / icon version).",
    accent: "#FF6600",
  },
  {
    icon: <Palette className="h-7 w-7" />,
    label: "Color Palette",
    value: "Primary and secondary colors with HEX codes clearly defined.",
    accent: "#FFE500",
  },
  {
    icon: <Type className="h-7 w-7" />,
    label: "Typography System",
    value: "Heading and body fonts with usage guidelines.",
    accent: "#0A0A0A",
  },
  {
    icon: <BookOpen className="h-7 w-7" />,
    label: "Brand Guidelines",
    value: "Tone, personality, Do's & Don'ts for brand consistency.",
    accent: "#FF6600",
  },
  {
    icon: <Layout className="h-7 w-7" />,
    label: "Brand Applications",
    value: "Social media post, business card / letterhead / poster (one or more). Optional: packaging mockup.",
    accent: "#FFE500",
  },
  {
    icon: <PresentationIcon className="h-7 w-7" />,
    label: "Final Presentation",
    value: "A clean presentation board or slides summarizing the complete brandkit.",
    accent: "#0A0A0A",
  },
];

export function EventDetails() {
  return (
    <section
      id="details"
      className="py-16 md:py-24 grid-bg"
      style={{ borderBottom: "3px solid #0A0A0A" }}
    >
      <div className="container">
        <FadeIn delay={0.1}>
          <div className="text-center mb-12">
            <span
              className="shape-diag-2 inline-block mb-3 px-4 py-1 text-xs font-bold uppercase tracking-widest"
              style={{
                background: "#FF6600",
                color: "#fff",
                border: "2px solid #0A0A0A",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Deliverables
            </span>
            <h2
              className="text-5xl md:text-6xl font-black text-[#0A0A0A]"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.02em" }}
            >
              Brandkit <span className="text-[#FF6600]">Deliverables</span>
            </h2>
            <p
              className="mt-3 text-base text-[#0A0A0A]/70 max-w-2xl mx-auto"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Each team is expected to submit a professional brandkit containing ALL of the following components.
            </p>
          </div>
        </FadeIn>

        {/* Event format callout */}
        <FadeIn delay={0.2}>
          <div
            className="max-w-4xl mx-auto mb-8 p-6"
            style={{
              background: "#0A0A0A",
              border: "3px solid #0A0A0A",
              boxShadow: "6px 6px 0 #FF6600",
            }}
          >
            <h3
              className="text-xl font-black text-[#FFE500] mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              📋 Event Format
            </h3>
            <ul className="space-y-2">
              {[
                "Each team will be provided with a company profile (name, industry, description, target audience).",
                "Teams must design a complete brandkit for the assigned company within the given time.",
                "Final submissions must be presented to the judging panel.",
              ].map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="flex-shrink-0 mt-1 w-2 h-2 rounded-full"
                    style={{ background: "#FF6600", marginTop: "6px" }}
                  />
                  <span
                    className="text-sm text-[#F0EBE1]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <div className="max-w-4xl mx-auto grid gap-4 sm:grid-cols-2">
          {deliverables.map((item, index) => (
            <FadeIn key={index} delay={0.3 + index * 0.1}>
              <div
                className="flex gap-5 items-start p-6 cursor-default h-full"
                style={{
                  background: "#fff",
                  border: "3px solid #0A0A0A",
                  boxShadow: `6px 6px 0 ${item.accent}`,
                  transition: "transform 0.15s ease, box-shadow 0.15s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translate(-3px, -3px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = `9px 9px 0 ${item.accent}`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = `6px 6px 0 ${item.accent}`;
                }}
              >
                <div
                  className="flex-shrink-0 flex items-center justify-center w-14 h-14"
                  style={{ background: item.accent === "#FFE500" ? "#FFE500" : item.accent, border: "2px solid #0A0A0A", color: item.accent === "#FFE500" ? "#0A0A0A" : "#fff" }}
                >
                  {item.icon}
                </div>
                <div>
                  <h3
                    className="text-lg font-black text-[#0A0A0A] mb-1"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {item.label}
                  </h3>
                  <p
                    className="text-sm text-[#0A0A0A]/75 leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {item.value}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

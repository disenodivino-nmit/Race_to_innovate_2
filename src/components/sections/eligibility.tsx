"use client";

import { Users, Palette, Wifi, MapPin } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";

const criteria = [
  {
    icon: <Users className="h-10 w-10" />,
    title: "Team Size",
    description: "Teams can consist of 1 to 4 members. Solo participants are welcome too!",
    bg: "#FF6600",
    textColor: "#fff",
    iconBg: "#0A0A0A",
    iconColor: "#FFE500",
    tag: "01",
  },
  {
    icon: <Users className="h-10 w-10" />,
    title: "Who Can Join",
    description: "Open to ALL students who are interested in design and branding — any branch, any year.",
    bg: "#FFE500",
    textColor: "#0A0A0A",
    iconBg: "#FF6600",
    iconColor: "#fff",
    tag: "02",
  },
  {
    icon: <Palette className="h-10 w-10" />,
    title: "Tools Required",
    description: "Basic familiarity with design tools like Figma or Canva is expected. No coding required!",
    bg: "#0A0A0A",
    textColor: "#fff",
    iconBg: "#FF6600",
    iconColor: "#fff",
    tag: "03",
  },
  {
    icon: <MapPin className="h-10 w-10" />,
    title: "Format",
    description: "The event will be conducted offline, on-campus at NMIT Bengaluru.",
    bg: "#F0EBE1",
    textColor: "#0A0A0A",
    iconBg: "#0A0A0A",
    iconColor: "#FFE500",
    tag: "04",
  },
];

export function Eligibility() {
  return (
    <section
      id="eligibility"
      className="py-16 md:py-24 stripe-bg"
      style={{ borderBottom: "3px solid #0A0A0A" }}
    >
      <div className="container">
        <FadeIn delay={0.1}>
          <div className="text-center mb-12">
            <span
              className="shape-right inline-block mb-3 px-4 py-1 text-xs font-bold uppercase tracking-widest"
              style={{
                background: "#0A0A0A",
                color: "#FFE500",
                border: "2px solid #0A0A0A",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Eligibility
            </span>
            <h2
              className="text-5xl md:text-6xl font-black text-[#0A0A0A]"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.02em" }}
            >
              Who Can <span className="text-[#FF6600]">Participate?</span>
            </h2>
            <div className="w-24 h-1.5 mx-auto mt-4" style={{ background: "#FF6600", border: "1px solid #0A0A0A" }} />
          </div>
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {criteria.map((item, index) => {
            const radii = [
              "24px 4px 24px 4px",    /* card 1: top-left + bottom-right */
              "4px 24px 4px 24px", /* card 2: top-right + bottom-left */
              "4px 24px 24px 24px",    /* card 3: three corners */
              "24px 24px 4px 24px",    /* card 4: bottom-left notch */
            ];
            return (
              <FadeIn key={index} delay={0.2 + index * 0.1}>
                <div
                  className="relative p-6 flex flex-col gap-4 cursor-default h-full"
                  style={{
                    background: item.bg,
                    border: "3px solid #0A0A0A",
                    borderRadius: radii[index % radii.length],
                    boxShadow: "6px 6px 0 #0A0A0A",
                    transition: "transform 0.15s ease, box-shadow 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = "translate(-3px, -3px)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "9px 9px 0 #0A0A0A";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = "translate(0, 0)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "6px 6px 0 #0A0A0A";
                  }}
                >
                  <span
                    className="absolute top-3 right-4 text-4xl font-black opacity-20 select-none"
                    style={{ fontFamily: "'Bebas Neue', sans-serif", color: item.textColor }}
                  >
                    {item.tag}
                  </span>

                  <div
                    className="flex-shrink-0 w-16 h-16 flex items-center justify-center"
                    style={{
                      background: item.iconBg,
                      border: `2px solid ${item.textColor}`,
                      color: item.iconColor,
                    }}
                  >
                    {item.icon}
                  </div>

                  <div>
                    <h3
                      className="text-xl font-black mb-2"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", color: item.textColor }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-sm font-medium leading-relaxed"
                      style={{ fontFamily: "'Inter', sans-serif", color: item.textColor, opacity: 0.85 }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

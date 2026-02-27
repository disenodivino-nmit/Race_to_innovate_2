"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is Race to Innovate 2.0?",
    answer:
      "Race to Innovate 2.0 is a hands-on design competition organized by Diseño Divino — UI/UX Design Club, NMIT Bengaluru. It focuses on Brandkit Development: teams design a complete brand identity for a given company profile within the event timeframe.",
  },
  {
    question: "Who can participate?",
    answer:
      "The event is open to ALL students who are interested in design and branding — any branch, any year, any level of experience. You only need basic familiarity with tools like Figma or Canva.",
  },
  {
    question: "What tools can I use?",
    answer:
      "Participants are expected to have basic familiarity with design tools such as Figma or Canva. You are free to use any design tool of your choice for creating the brandkit.",
  },
  {
    question: "What do we need to submit?",
    answer:
      "Each team must submit a complete brandkit including: a Logo Design, Color Palette (with HEX codes), Typography System, Brand Guidelines, Brand Applications (mockups), and a Final Presentation board or slides.",
  },
  {
    question: "Can I use pre-made logos or templates?",
    answer:
      "No. All work must be created during the event. Use of pre-made logos, copied brand assets, or any form of plagiarism will lead to disqualification. Originality in concept and execution is mandatory.",
  },
  {
    question: "How will we be judged?",
    answer:
      "Teams are evaluated on: Brand Relevance & Clarity, Creativity & Originality, Consistency across brand elements, Completeness of the brandkit, Professional Quality, and Visual Hierarchy & Layout. The judges' decision is final.",
  },
  {
    question: "What are the prizes?",
    answer:
      "The total prize pool is ₹10,000. 1st Prize: ₹5,000 | 2nd Prize: ₹3,000 | 3rd Prize: ₹2,000. All participants also receive certificates.",
  },
  {
    question: "Is the event online or offline?",
    answer:
      "Race to Innovate 2.0 is conducted fully offline, on-campus at NMIT Bengaluru. Please ensure you attend in person.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-16 md:py-24"
      style={{ background: "#0A0A0A", borderBottom: "3px solid #0A0A0A" }}
    >
      <div className="container">
        <div className="text-center mb-12">
          <span
            className="shape-notch inline-block mb-3 px-4 py-1 text-xs font-bold uppercase tracking-widest"
            style={{
              background: "#FF6600",
              color: "#fff",
              border: "2px solid #fff",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Got questions?
          </span>
          <h2
            className="text-5xl md:text-7xl font-black text-white"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.02em" }}
          >
            FAQ<span className="text-[#FFE500]">s</span>
          </h2>
          <p className="mt-3 text-white/60 max-w-xl mx-auto text-base" style={{ fontFamily: "'Inter', sans-serif" }}>
            Still have questions? Reach out to our student coordinators below.
          </p>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                style={{
                  border: "3px solid rgba(255,255,255,0.15)",
                  boxShadow: isOpen ? "6px 6px 0 #FF6600" : "4px 4px 0 rgba(255,102,0,0.3)",
                  background: isOpen ? "#FF6600" : "#161616",
                  transition: "all 0.2s ease",
                }}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span
                    className="text-base font-bold"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: isOpen ? "#fff" : "#F0EBE1" }}
                  >
                    <span
                      className="mr-3 font-black opacity-50"
                      style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.1rem" }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {faq.question}
                  </span>
                  <ChevronDown
                    className="flex-shrink-0 h-5 w-5 transition-transform duration-200"
                    style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", color: isOpen ? "#FFE500" : "#FF6600" }}
                  />
                </button>
                {isOpen && (
                  <div
                    className="px-6 pb-5 text-sm leading-relaxed"
                    style={{
                      color: "rgba(255,255,255,0.9)",
                      fontFamily: "'Inter', sans-serif",
                      borderTop: "2px solid rgba(255,255,255,0.2)",
                      paddingTop: "16px",
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

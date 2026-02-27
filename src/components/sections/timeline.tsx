"use client";

const phases = [
  {
    day: "Phase 1",
    color: "#FF6600",
    events: [
      { time: "Start", title: "Registration & Team Formation", emoji: "📋" },
      { time: "Step", title: "Receive Company Profile Brief", emoji: "🏢" },
      { time: "Step", title: "Research & Ideation", emoji: "💡" },
    ],
  },
  {
    day: "Phase 2",
    color: "#0A0A0A",
    events: [
      { time: "Step", title: "Logo Design & Color Palette", emoji: "🎨" },
      { time: "Step", title: "Typography & Brand Guidelines", emoji: "✏️" },
      { time: "Step", title: "Brand Applications & Mockups", emoji: "📐" },
    ],
  },
  {
    day: "Phase 3",
    color: "#FF6600",
    events: [
      { time: "Step", title: "Final Presentation Slides / Board", emoji: "🖼️" },
      { time: "Step", title: "Submission to Judging Panel", emoji: "📤" },
    ],
  },
  {
    day: "Results",
    color: "#0A0A0A",
    events: [
      { time: "Final", title: "Project Demos & Judging", emoji: "🏛️" },
      { time: "Final", title: "Evaluation by Panel", emoji: "📊" },
      { time: "Final", title: "Winners Announced & Prizes Awarded 🏆", emoji: "🎉" },
    ],
  },
];

export function Timeline() {
  return (
    <section
      id="timeline"
      className="py-16 md:py-24 grid-bg"
      style={{ borderBottom: "3px solid #0A0A0A" }}
    >
      <div className="container">
        <div className="text-center mb-12">
          <span
            className="shape-top inline-block mb-3 px-4 py-1 text-xs font-bold uppercase tracking-widest"
            style={{
              background: "#0A0A0A",
              color: "#FFE500",
              border: "2px solid #0A0A0A",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Flow
          </span>
          <h2
            className="text-5xl md:text-7xl font-black text-[#0A0A0A]"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.02em" }}
          >
            Event <span className="text-[#FF6600]">Flow</span>
          </h2>
          <p
            className="mt-3 text-[#0A0A0A]/70 max-w-xl mx-auto text-base"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            From briefing to final judging — here's how the competition unfolds.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {phases.map((phase, dayIndex) => (
            <div
              key={dayIndex}
              style={{
                border: "3px solid #0A0A0A",
                boxShadow: `8px 8px 0 ${phase.color}`,
                overflow: "hidden",
              }}
            >
              <div
                className="px-6 py-4"
                style={{ background: phase.color, borderBottom: "3px solid #0A0A0A" }}
              >
                <h3
                  className="text-2xl font-black text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {phase.day}
                </h3>
              </div>

              <div style={{ background: "#fff" }}>
                {phase.events.map((event, eventIndex) => (
                  <div
                    key={eventIndex}
                    className="flex gap-4 items-center px-6 py-4 cursor-default"
                    style={{
                      borderBottom: eventIndex < phase.events.length - 1 ? "2px dashed rgba(0,0,0,0.12)" : "none",
                      transition: "background 0.15s ease",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#F0EBE1"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#fff"; }}
                  >
                    <span className="text-xl flex-shrink-0 w-8 text-center">{event.emoji}</span>
                    <span
                      className="flex-shrink-0 text-xs font-black uppercase tracking-wide px-2 py-1"
                      style={{
                        background: phase.color,
                        color: "#fff",
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: "0.85rem",
                        minWidth: "56px",
                        textAlign: "center",
                      }}
                    >
                      {event.time}
                    </span>
                    <span
                      className="text-sm font-bold text-[#0A0A0A]"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {event.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { Mail, Phone, Instagram } from "lucide-react";

const contacts = [
  {
    name: "Dev",
    role: "Student Coordinator",
    phone: "+91 82176 76753",
    initials: "DV",
    bg: "#FF6600",
    textColor: "#fff",
  },
  {
    name: "Ananya",
    role: "Student Coordinator",
    phone: "+91 93532 18068",
    initials: "AN",
    bg: "#FFE500",
    textColor: "#0A0A0A",
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="py-16 md:py-24 stripe-bg"
      style={{ borderBottom: "3px solid #0A0A0A" }}
    >
      <div className="container">
        <div className="text-center mb-12">
          <span
            className="shape-pill inline-block mb-3 px-4 py-1 text-xs font-bold uppercase tracking-widest"
            style={{ background: "#FF6600", color: "#fff", border: "2px solid #0A0A0A", fontFamily: "'Inter', sans-serif" }}
          >
            Get in Touch
          </span>
          <h2
            className="text-5xl md:text-7xl font-black text-[#0A0A0A]"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.02em" }}
          >
            Contact <span className="text-[#FF6600]">Us</span>
          </h2>
          <p
            className="mt-3 text-[#0A0A0A]/70 max-w-xl mx-auto text-base"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            For queries and coordination, reach out to our student coordinators or drop us an email.
          </p>
        </div>

        {/* Coordinator cards */}
        <div className="grid gap-6 md:grid-cols-2 max-w-2xl mx-auto mb-8">
          {contacts.map((contact, index) => (
            <div
              key={index}
              className="relative overflow-hidden cursor-default"
              style={{
                background: contact.bg,
                border: "3px solid #0A0A0A",
                boxShadow: "6px 6px 0 #0A0A0A",
                transition: "transform 0.15s ease, box-shadow 0.15s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translate(-3px, -3px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "9px 9px 0 #0A0A0A";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "6px 6px 0 #0A0A0A";
              }}
            >
              {/* Ghost initials */}
              <div
                className="absolute -right-4 -bottom-4 text-[6rem] font-black select-none pointer-events-none leading-none"
                style={{ fontFamily: "'Bebas Neue', sans-serif", color: contact.textColor, opacity: 0.08 }}
              >
                {contact.initials}
              </div>

              <div className="relative z-10 p-6">
                <div
                  className="w-16 h-16 flex items-center justify-center text-2xl font-black mb-5"
                  style={{
                    border: `2px solid ${contact.textColor}`,
                    color: contact.textColor,
                    fontFamily: "'Space Grotesk', sans-serif",
                    background: "rgba(255,255,255,0.1)",
                  }}
                >
                  {contact.initials}
                </div>

                <h3
                  className="text-xl font-black mb-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: contact.textColor }}
                >
                  {contact.name}
                </h3>
                <p
                  className="text-xs font-bold uppercase tracking-wide mb-5 opacity-70"
                  style={{ fontFamily: "'Inter', sans-serif", color: contact.textColor }}
                >
                  {contact.role}
                </p>

                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm font-bold hover:underline"
                  style={{ color: contact.textColor, fontFamily: "'Inter', sans-serif" }}
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  {contact.phone}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Email box */}
        <div
          className="max-w-2xl mx-auto p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mb-8"
          style={{
            background: "#0A0A0A",
            border: "3px solid #0A0A0A",
            boxShadow: "6px 6px 0 #FF6600",
          }}
        >
          <div className="flex items-center gap-4">
            <div
              className="flex-shrink-0 w-12 h-12 flex items-center justify-center"
              style={{ background: "#FF6600", border: "2px solid rgba(255,255,255,0.3)" }}
            >
              <Mail className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/50" style={{ fontFamily: "'Inter', sans-serif" }}>Email us</p>
              <a
                href="mailto:diseno.divino@nmit.ac.in"
                className="text-[#FFE500] font-black hover:underline"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1rem" }}
              >
                diseno.divino@nmit.ac.in
              </a>
            </div>
          </div>
          <a
            href="mailto:diseno.divino@nmit.ac.in"
            className="neo-btn px-6 py-2 text-sm uppercase font-black bg-[#FF6600] text-white flex-shrink-0"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Send Email →
          </a>
        </div>

        {/* Club info strip */}
        <div
          className="max-w-2xl mx-auto p-5 text-center"
          style={{
            border: "3px solid #0A0A0A",
            background: "#fff",
            boxShadow: "4px 4px 0 #FF6600",
          }}
        >
          <p
            className="font-black text-[#0A0A0A] text-base"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Organized by{" "}
            <span className="text-[#FF6600]">Diseño Divino</span>
          </p>
          <p
            className="text-sm text-[#0A0A0A]/60 mt-1"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            UI/UX Design Club · NMIT Bengaluru
          </p>
        </div>
      </div>
    </section>
  );
}

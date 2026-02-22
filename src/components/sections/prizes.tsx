"use client";

import { Trophy, Medal, Award } from "lucide-react";

const prizes = [
  {
    place: "1st Prize",
    amount: "₹5,000",
    goodies: "Cash prize + certificate + swag",
    icon: <Trophy className="w-14 h-14" />,
    bg: "#FFE500",
    textColor: "#0A0A0A",
    rank: "🥇",
  },
  {
    place: "2nd Prize",
    amount: "₹3,000",
    goodies: "Cash prize + certificate",
    icon: <Medal className="w-14 h-14" />,
    bg: "#F0EBE1",
    textColor: "#0A0A0A",
    rank: "🥈",
  },
  {
    place: "3rd Prize",
    amount: "₹2,000",
    goodies: "Cash prize + certificate",
    icon: <Award className="w-14 h-14" />,
    bg: "#FF6600",
    textColor: "#fff",
    rank: "🥉",
  },
];

export function Prizes() {
  return (
    <section
      id="prizes"
      className="py-16 md:py-24 stripe-bg"
      style={{ borderBottom: "3px solid #0A0A0A" }}
    >
      <div className="container">
        <div className="text-center mb-12">
          <span
            className="shape-stab inline-block mb-3 px-4 py-1 text-xs font-bold uppercase tracking-widest"
            style={{
              background: "#FFE500",
              color: "#0A0A0A",
              border: "2px solid #0A0A0A",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Win Big
          </span>
          <h2
            className="text-5xl md:text-7xl font-black text-[#0A0A0A]"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.02em" }}
          >
            Prize{" "}
            <span
              className="inline-block px-2"
              style={{ background: "#FF6600", color: "#fff" }}
            >
              Pool
            </span>
          </h2>
          <p
            className="mt-4 text-[#0A0A0A]/70 max-w-md mx-auto text-base font-bold"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Total Prize Pool:{" "}
            <span
              className="text-white px-2 py-0.5"
              style={{ background: "#FF6600", border: "2px solid #0A0A0A" }}
            >
              ₹10,000
            </span>
          </p>
        </div>

        {/* Prize podium */}
        <div className="flex flex-col md:flex-row items-end justify-center gap-6 max-w-4xl mx-auto">

          {/* 2nd */}
          <div
            className="w-full md:w-64 p-8 text-center md:self-end cursor-default"
            style={{
              background: prizes[1].bg,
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
            <div className="text-5xl mb-3">{prizes[1].rank}</div>
            <div className="flex justify-center mb-4" style={{ color: "#0A0A0A" }}>{prizes[1].icon}</div>
            <h3 className="text-2xl font-black mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif", color: prizes[1].textColor }}>{prizes[1].place}</h3>
            <p className="text-4xl font-black mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", color: prizes[1].textColor }}>{prizes[1].amount}</p>
            <p className="text-sm" style={{ fontFamily: "'Inter', sans-serif", color: prizes[1].textColor, opacity: 0.65 }}>{prizes[1].goodies}</p>
          </div>

          {/* 1st — tallest */}
          <div
            className="w-full md:w-80 p-10 text-center relative cursor-default"
            style={{
              background: prizes[0].bg,
              border: "4px solid #0A0A0A",
              boxShadow: "8px 8px 0 #0A0A0A",
              transition: "transform 0.15s ease, box-shadow 0.15s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(-4px, -4px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "12px 12px 0 #0A0A0A";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(0,0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "8px 8px 0 #0A0A0A";
            }}
          >
            <div
              className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-black uppercase tracking-widest whitespace-nowrap"
              style={{ background: "#FF6600", color: "#fff", border: "2px solid #0A0A0A", fontFamily: "'Inter', sans-serif" }}
            >
              🏆 Grand Winner
            </div>
            <div className="text-6xl mb-3 mt-2">{prizes[0].rank}</div>
            <div className="flex justify-center mb-4" style={{ color: "#FF6600" }}>{prizes[0].icon}</div>
            <h3 className="text-3xl font-black mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif", color: prizes[0].textColor }}>{prizes[0].place}</h3>
            <p className="text-5xl font-black mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", color: prizes[0].textColor }}>{prizes[0].amount}</p>
            <p className="text-sm" style={{ fontFamily: "'Inter', sans-serif", color: prizes[0].textColor, opacity: 0.65 }}>{prizes[0].goodies}</p>
          </div>

          {/* 3rd */}
          <div
            className="w-full md:w-64 p-8 text-center md:self-end cursor-default"
            style={{
              background: prizes[2].bg,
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
            <div className="text-5xl mb-3">{prizes[2].rank}</div>
            <div className="flex justify-center mb-4" style={{ color: "#fff" }}>{prizes[2].icon}</div>
            <h3 className="text-2xl font-black mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif", color: prizes[2].textColor }}>{prizes[2].place}</h3>
            <p className="text-4xl font-black mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", color: prizes[2].textColor }}>{prizes[2].amount}</p>
            <p className="text-sm" style={{ fontFamily: "'Inter', sans-serif", color: prizes[2].textColor, opacity: 0.85 }}>{prizes[2].goodies}</p>
          </div>
        </div>

        {/* Total notice */}
        <div
          className="max-w-4xl mx-auto mt-8 px-8 py-5 text-center"
          style={{
            background: "#0A0A0A",
            border: "3px solid #0A0A0A",
            boxShadow: "6px 6px 0 #FF6600",
          }}
        >
          <p
            className="text-[#FFE500] font-black text-xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            🎖️ All participants receive certificates &nbsp;·&nbsp; Organize by Diseño Divino, NMIT
          </p>
        </div>
      </div>
    </section>
  );
}

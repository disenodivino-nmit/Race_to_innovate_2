"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "#about" },
  { name: "Eligibility", href: "#eligibility" },
  { name: "Details", href: "#details" },
  { name: "Judging", href: "#judging" },
  { name: "Prizes", href: "#prizes" },
  { name: "Timeline", href: "#timeline" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.filter(item => item.href.startsWith("#")).map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      // If at top of page, activate Home
      if (window.scrollY < 100) {
        setActiveSection("home");
        return;
      }

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Letter animation for "presents" and "Race to Innovate 2.0"
  const animateText = (text: string, startDelay: number = 0) => {
    return text.split("").map((char, i) => (
      <span
        key={i}
        className="letter-animate"
        style={{
          animationDelay: `${startDelay + i * 0.05}s`,
        }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <header
      className="sticky top-0 z-50 w-full transition-all duration-300"
      style={{
        background: "#FF6600",
        borderBottom: "4px solid #0A0A0A",
      }}
    >
      <div className="container flex h-16 items-center justify-between">
        {/* Left: Club Logo + Event Text */}
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => window.scrollTo({ top: 0 })}
        >
          <div
            className="flex items-center justify-center bg-white px-4 py-1.5 shape-diag-1"
            style={{ border: "3px solid #0A0A0A", boxShadow: "4px 4px 0 #0A0A0A" }}
          >
            <Image
              src="/Di Black.png"
              alt="Diseño Divino"
              width={120}
              height={50}
              className="h-8 w-auto object-contain"
            />
          </div>
          <div className="hidden sm:flex flex-col gap-0.5">
            <span
              className="block text-[0.65rem] font-bold uppercase tracking-widest text-white/90"
              style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "0.15em" }}
            >
              {animateText("presents", 0.2)}
            </span>
            <span
              className="block text-sm font-black uppercase tracking-tight text-[#FFE500]"
              style={{ 
                fontFamily: "'Space Grotesk', sans-serif",
                textShadow: "2px 2px 0 #0A0A0A",
                letterSpacing: "0.02em"
              }}
            >
              {animateText("Race to Innovate 2.0", 0.6)}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex">
          <ul className="flex items-center gap-1.5 text-sm">
            {navItems.map((item) => {
              const isActive = item.href === "/" 
                ? activeSection === "home" 
                : activeSection === item.href.substring(1);
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="px-3 py-2 font-bold uppercase tracking-wide transition-all duration-150 shape-squircle"
                    style={{ 
                      fontFamily: "'Inter', sans-serif", 
                      fontSize: "0.75rem",
                      border: isActive ? "2px solid #0A0A0A" : "2px solid transparent",
                      background: isActive ? "#0A0A0A" : "transparent",
                      color: isActive ? "#FFE500" : "white",
                      boxShadow: isActive ? "3px 3px 0 #0A0A0A" : "none",
                      transform: isActive ? "translate(-2px, -2px)" : "translate(0, 0)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#0A0A0A";
                      e.currentTarget.style.color = "#FFE500";
                      e.currentTarget.style.borderColor = "#0A0A0A";
                      e.currentTarget.style.boxShadow = "3px 3px 0 #0A0A0A";
                      e.currentTarget.style.transform = "translate(-2px, -2px)";
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.color = "white";
                        e.currentTarget.style.borderColor = "transparent";
                        e.currentTarget.style.boxShadow = "none";
                        e.currentTarget.style.transform = "translate(0, 0)";
                      } else {
                        e.currentTarget.style.background = "#0A0A0A";
                        e.currentTarget.style.color = "#FFE500";
                        e.currentTarget.style.borderColor = "#0A0A0A";
                        e.currentTarget.style.boxShadow = "3px 3px 0 #0A0A0A";
                        e.currentTarget.style.transform = "translate(-2px, -2px)";
                      }
                    }}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden flex items-center justify-center shape-diag-2"
          style={{
            border: "3px solid #0A0A0A",
            boxShadow: "4px 4px 0 #0A0A0A",
            background: "#0A0A0A",
            padding: "8px",
          }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6 text-[#FFE500]" />
          ) : (
            <Menu className="h-6 w-6 text-white" />
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden w-full"
          style={{
            background: "#0A0A0A",
            borderTop: "4px solid #FFE500",
          }}
        >
          <nav className="container py-4">
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = item.href === "/" 
                  ? activeSection === "home" 
                  : activeSection === item.href.substring(1);
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="block px-4 py-3 font-bold uppercase tracking-wide transition-all shape-diag-1"
                      style={{ 
                        fontFamily: "'Inter', sans-serif",
                        border: isActive ? "2px solid #0A0A0A" : "2px solid transparent",
                        fontSize: "0.85rem",
                        background: isActive ? "#FF6600" : "transparent",
                        color: isActive ? "#0A0A0A" : "white",
                        boxShadow: isActive ? "3px 3px 0 #FFE500" : "none",
                      }}
                      onClick={() => setIsMobileMenuOpen(false)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#FF6600";
                        e.currentTarget.style.color = "#0A0A0A";
                        e.currentTarget.style.borderColor = "#0A0A0A";
                        e.currentTarget.style.boxShadow = "3px 3px 0 #FFE500";
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.color = "white";
                          e.currentTarget.style.borderColor = "transparent";
                          e.currentTarget.style.boxShadow = "none";
                        } else {
                          e.currentTarget.style.background = "#FF6600";
                          e.currentTarget.style.color = "#0A0A0A";
                          e.currentTarget.style.borderColor = "#0A0A0A";
                          e.currentTarget.style.boxShadow = "3px 3px 0 #FFE500";
                        }
                      }}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}

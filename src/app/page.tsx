import { Header } from '@/components/layout/header';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Eligibility } from '@/components/sections/eligibility';
import { EventDetails } from '@/components/sections/event-details';
import { Judging } from '@/components/sections/judging';
import { Prizes } from '@/components/sections/prizes';
import { Timeline } from '@/components/sections/timeline';
import { Faq } from '@/components/sections/faq';
import { Contact } from '@/components/sections/contact';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: '#F0EBE1' }}>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Eligibility />
        <EventDetails />
        <Judging />
        <Prizes />
        <Timeline />
        <Faq />
        <Contact />
      </main>

      {/* Footer */}
      <footer style={{ background: '#0A0A0A', borderTop: '3px solid #0A0A0A' }}>
        {/* Footer ticker */}
        <div
          className="overflow-hidden py-2"
          style={{ background: '#FFE500', color: '#0A0A0A', borderBottom: '3px solid #0A0A0A' }}
        >
          <div
            className="marquee-track text-sm font-black uppercase tracking-widest"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {Array(4).fill(['🎨 Design', '◆ Brand', '🖌️ Create', '★ Present', '🏆 Win', '💡 Innovate', '✦ Brandkit']).flat().map((word, i) => (
              <span key={i} className="mx-8">{word}</span>
            ))}
          </div>
        </div>

        <div className="container py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Left: Logos */}
            <div className="flex items-center gap-4">
              <div
                className="bg-white p-2"
                style={{ border: '2px solid rgba(255,255,255,0.3)', boxShadow: '3px 3px 0 #FF6600' }}
              >
                <Image
                  src="/Di Black.png"
                  alt="Diseño Divino"
                  width={100}
                  height={44}
                  className="h-8 w-auto"
                />
              </div>
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '1.5rem' }}>×</span>
              <Image
                src="/logo.png"
                alt="Race to Innovate 2.0"
                width={140}
                height={56}
                className="h-12 w-auto"
              />
            </div>

            {/* Center: Nav links */}
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {['About', 'Eligibility', 'Details', 'Judging', 'Prizes', 'Timeline', 'FAQ', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-xs font-bold uppercase tracking-wide hover:text-[#FF6600] transition-colors"
                  style={{ color: 'rgba(255,255,255,0.6)', fontFamily: "'Inter', sans-serif" }}
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* Right: Copyright */}
            <div className="text-center md:text-right">
              <p
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'Inter', sans-serif" }}
              >
                © 2025 Diseño Divino
              </p>
              <p
                className="text-xs mt-1"
                style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'Inter', sans-serif" }}
              >
                Organized by Diseño Divino · NMIT Bengaluru
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React, { useEffect, useState } from 'react';

const SECTION_INTENSITY = {
  home: 0.055,
  about: 0.035,
  projects: 0.048,
  skills: 0.04,
  experience: 0.032,
  achievements: 0.036,
  certifications: 0.036,
  resume: 0.03,
  contact: 0.045,
};

export default function BlueprintBackground() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = Object.keys(SECTION_INTENSITY);
    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.35;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const gridOpacity = SECTION_INTENSITY[activeSection] ?? 0.04;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle drifting fine engineering grid */}
      <div
        className="blueprint-motion absolute -inset-12 transition-opacity duration-700"
        style={{
          opacity: gridOpacity,
          backgroundImage: `
            linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
            linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px),
            linear-gradient(to right, var(--grid-accent) 1px, transparent 1px),
            linear-gradient(to bottom, var(--grid-accent) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px, 48px 48px, 240px 240px, 240px 240px',
        }}
      />

      {/* Fine vertical framing rails */}
      <div className="mx-auto hidden h-full max-w-6xl border-x border-[var(--border-rail)] lg:block" />

      {/* Minimal technical coordinate details */}
      <div className="font-mono-tech fixed bottom-5 left-5 hidden text-[10px] tracking-[0.22em] text-[var(--text-secondary)]/50 uppercase xl:block">
        SYS // SEC:{activeSection.toUpperCase()} · 23.1815° N, 79.9864° E
      </div>
      <div className="font-mono-tech fixed top-24 right-5 hidden text-[10px] tracking-[0.22em] text-[var(--text-secondary)]/40 uppercase xl:block">
        GRID 48×240 · REV 2026.12
      </div>
    </div>
  );
}

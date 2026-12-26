import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, FileText, MapPin } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import AnimatedCodeBio from './AnimatedCodeBio';
import HeroCodeEditor from './HeroCodeEditor';

export default function Hero() {
  const { identity } = portfolioConfig;

  return (
    <section
      id="home"
      className="relative z-10 border-b border-[#F5F2EB]/10 pt-14 pb-20 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Metadata Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#F5F2EB]/10 pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span
              className={`h-2 w-2 rounded-full ${
                identity.availability.isAvailable ? 'bg-emerald-400' : 'bg-[#9A9892]'
              }`}
            />
            <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#C8B89A] uppercase">
              {identity.availability.label}
            </span>
          </div>

          <div className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] text-[#9A9892] uppercase">
            <MapPin className="h-3.5 w-3.5 text-[#C8B89A]" />
            <span>{identity.location}</span>
          </div>
        </div>

        {/* Main Hero Grid: Left Editorial Identity + Right Animated Project Code Panel */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="font-mono-tech mb-3 text-xs tracking-[0.22em] text-[#C8B89A] uppercase">
              {identity.heroRole}
            </p>

            <h1 className="font-display text-3xl font-medium tracking-[0.16em] text-[#FFFFFF] uppercase sm:text-4xl lg:text-[2.75rem] lg:leading-[1.2]">
              {identity.name}
            </h1>

            <div className="my-5 h-px w-20 bg-[#C8B89A]/50" />

            <p className="max-w-xl text-base leading-relaxed font-light text-[#F5F2EB]/90 sm:text-lg">
              &ldquo;{identity.tagline}&rdquo;
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border border-[#F5F2EB] bg-[#F5F2EB] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#080809] uppercase transition-colors hover:border-[#C8B89A] hover:bg-[#C8B89A]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <Link
                to="/resume"
                className="inline-flex items-center gap-2 border border-[#F5F2EB]/25 bg-transparent px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F5F2EB] uppercase transition-colors hover:border-[#C8B89A] hover:text-[#C8B89A]"
              >
                <FileText className="h-3.5 w-3.5 text-[#C8B89A]" />
                <span>View Resume</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Authentic Portfolio Code Editor Panel */}
          <div className="min-w-0 lg:col-span-6">
            <HeroCodeEditor />
          </div>
        </div>

        {/* Compact Animated Bio Code Block */}
        <div className="mt-12">
          <AnimatedCodeBio />
        </div>
      </div>
    </section>
  );
}

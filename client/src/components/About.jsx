import React from 'react';
import { GraduationCap } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import Reveal from './Reveal';

export default function About() {
  const { about } = portfolioConfig;

  return (
    <section id="about" className="relative z-10 border-b border-[#F5F2EB]/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-tech mb-2 text-[11px] tracking-[0.22em] text-[#C8B89A] uppercase">
                01 // About &amp; Journey
              </p>
              <h2 className="font-display text-2xl font-medium tracking-[0.12em] text-[#FFFFFF] uppercase sm:text-3xl">
                {about.heading}
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Narrative + Education */}
          <div className="space-y-8 lg:col-span-6">
            <Reveal delay={80}>
              <div className="space-y-5 text-sm leading-7 text-[#F5F2EB]/85 sm:text-[15px]">
                {about.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="border border-[#F5F2EB]/15 bg-[#101012] p-6">
                <div className="mb-4 flex items-center justify-between border-b border-[#F5F2EB]/10 pb-3">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="h-4 w-4 text-[#C8B89A]" />
                    <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#C8B89A] uppercase">
                      Education
                    </span>
                  </div>
                  <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#9A9892]">
                    {about.education.duration}
                  </span>
                </div>

                <h3 className="text-base font-medium text-[#FFFFFF]">
                  {about.education.degree}
                </h3>
                <p className="mt-1 text-sm text-[#9A9892]">{about.education.institution}</p>

                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#F5F2EB]/10 pt-4">
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#6B6964] uppercase">
                      Current Standing
                    </p>
                    <p className="mt-1 text-sm text-[#F5F2EB]">{about.education.currentYear}</p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#6B6964] uppercase">
                      Academic Score
                    </p>
                    <p className="mt-1 text-sm text-[#C8B89A]">CGPA {about.education.cgpa}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Journal-Style Developer Timeline */}
          <div className="lg:col-span-6">
            <Reveal delay={120}>
              <div className="border border-[#F5F2EB]/12 bg-[#0C0C0E] p-6 sm:p-8">
                <p className="font-mono-tech mb-6 text-[11px] tracking-[0.18em] text-[#9A9892] uppercase">
                  Developer Journal · Timeline
                </p>

                <ol className="relative space-y-7 border-l border-[#F5F2EB]/15 pl-6">
                  {about.timeline.map((entry, idx) => (
                    <li key={idx} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 border border-[#C8B89A] bg-[#080809]"
                      />
                      <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#C8B89A] uppercase">
                        {entry.period}
                      </span>
                      <h3 className="mt-1 text-sm font-medium text-[#FFFFFF]">
                        {entry.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#9A9892]">
                        {entry.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

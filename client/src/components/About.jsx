import React from 'react';
import { GraduationCap } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import Reveal from './Reveal';

export default function About() {
  const { about } = portfolioConfig;

  return (
    <section id="about" className="relative z-10 border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-tech mb-2 text-[11px] tracking-[0.22em] text-[var(--accent)] uppercase">
                01 // About &amp; Journey
              </p>
              <h2 className="font-display text-2xl font-medium tracking-[0.12em] text-[var(--text-heading)] uppercase sm:text-3xl">
                {about.heading}
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Narrative + Education */}
          <div className="space-y-8 lg:col-span-6">
            <Reveal delay={80}>
              <div className="space-y-5 text-sm leading-7 text-[var(--text-body)] sm:text-[15px]">
                {about.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-6">
                <div className="mb-4 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[var(--accent)] uppercase">
                      Education
                    </span>
                  </div>
                  <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-secondary)]">
                    {about.education.duration}
                  </span>
                </div>

                <h3 className="text-base font-medium text-[var(--text-heading)]">
                  {about.education.degree}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {about.education.institution}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-4">
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                      Current Standing
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-primary)]">
                      {about.education.currentYear}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                      Academic Score
                    </p>
                    <p className="mt-1 text-sm text-[var(--accent)]">
                      CGPA {about.education.cgpa}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Journal-Style Developer Timeline */}
          <div className="lg:col-span-6">
            <Reveal delay={120}>
              <div className="border border-[var(--border-card)] bg-[var(--bg-surface-2)] p-6 sm:p-8">
                <p className="font-mono-tech mb-6 text-[11px] tracking-[0.18em] text-[var(--text-secondary)] uppercase">
                  Developer Journal · Timeline
                </p>

                <ol className="relative space-y-7 border-l border-[var(--border-card)] pl-6">
                  {about.timeline.map((entry, idx) => (
                    <li key={idx} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 border border-[var(--accent)] bg-[var(--bg-primary)]"
                      />
                      <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--accent)] uppercase">
                        {entry.period}
                      </span>
                      <h3 className="mt-1 text-sm font-medium text-[var(--text-heading)]">
                        {entry.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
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

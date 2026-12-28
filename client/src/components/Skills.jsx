import React, { useState } from 'react';
import { portfolioConfig } from '../data/portfolioConfig';
import Reveal from './Reveal';
import TechIcon from './TechIcon';

export default function Skills() {
  const categories = ['All', ...portfolioConfig.skills.map((group) => group.category)];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleGroups =
    selectedCategory === 'All'
      ? portfolioConfig.skills
      : portfolioConfig.skills.filter((group) => group.category === selectedCategory);

  return (
    <section id="skills" className="relative z-10 border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono-tech mb-2 text-[11px] tracking-[0.22em] text-[var(--accent)] uppercase">
                03 // Technical Stack
              </p>
              <h2 className="font-display text-2xl font-medium tracking-[0.12em] text-[var(--text-heading)] uppercase sm:text-3xl">
                Skills &amp; Engineering Tools
              </h2>
            </div>

            {/* Interactive Category Filter */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex flex-wrap gap-2"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`font-mono-tech border px-3.5 py-1.5 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-heading)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-heading)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="space-y-10">
            {visibleGroups.map((group) => (
              <div
                key={group.category}
                className="border border-[var(--border-card)] bg-[var(--bg-surface-2)] p-6 sm:p-7"
              >
                <div className="mb-6 flex flex-col gap-1 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-lg tracking-[0.14em] text-[var(--text-heading)] uppercase">
                    {group.category}
                  </h3>
                  <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
                    {group.subtitle}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-start gap-4 border border-[var(--border-subtle)] bg-[var(--bg-surface-3)] p-4 transition-colors duration-200 hover:border-[var(--accent)]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-inset)] transition-colors group-hover:border-[var(--accent)]">
                        <TechIcon iconKey={skill.iconKey} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[var(--text-primary)]">
                          {skill.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {skill.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

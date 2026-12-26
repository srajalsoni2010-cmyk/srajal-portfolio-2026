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
    <section id="skills" className="relative z-10 border-b border-[#F5F2EB]/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono-tech mb-2 text-[11px] tracking-[0.22em] text-[#C8B89A] uppercase">
                03 // Technical Stack
              </p>
              <h2 className="font-display text-2xl font-medium tracking-[0.12em] text-[#FFFFFF] uppercase sm:text-3xl">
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
                        ? 'border-[#C8B89A] bg-[#C8B89A]/15 text-[#F5F2EB]'
                        : 'border-[#F5F2EB]/12 bg-[#101012] text-[#9A9892] hover:border-[#F5F2EB]/30 hover:text-[#F5F2EB]'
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
              <div key={group.category} className="border border-[#F5F2EB]/12 bg-[#0D0D10] p-6 sm:p-7">
                <div className="mb-6 flex flex-col gap-1 border-b border-[#F5F2EB]/10 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-lg tracking-[0.14em] text-[#FFFFFF] uppercase">
                    {group.category}
                  </h3>
                  <span className="font-mono-tech text-[11px] text-[#9A9892]">
                    {group.subtitle}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-start gap-4 border border-[#F5F2EB]/10 bg-[#121215] p-4 transition-colors duration-200 hover:border-[#C8B89A]/45"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#F5F2EB]/12 bg-[#080809] transition-colors group-hover:border-[#C8B89A]/50">
                        <TechIcon iconKey={skill.iconKey} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#F5F2EB]">{skill.name}</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#9A9892]">{skill.note}</p>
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

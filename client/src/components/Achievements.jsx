import React from 'react';
import { Award, Medal, Trophy } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import Reveal from './Reveal';

function AchievementIcon({ iconKey }) {
  const cls = 'h-5 w-5 text-[#C8B89A]';
  switch (iconKey) {
    case 'trophy':
      return <Trophy className={cls} />;
    case 'medal':
      return <Medal className={cls} />;
    default:
      return <Award className={cls} />;
  }
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative z-10 border-b border-[#F5F2EB]/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="font-mono-tech mb-2 text-[11px] tracking-[0.22em] text-[#C8B89A] uppercase">
              05 // Discipline &amp; Recognition
            </p>
            <h2 className="font-display text-2xl font-medium tracking-[0.12em] text-[#FFFFFF] uppercase sm:text-3xl">
              Achievements
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {portfolioConfig.achievements.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90}>
              <article className="flex h-full flex-col justify-between border border-[#F5F2EB]/15 bg-[#101012] p-6 transition-colors duration-300 hover:border-[#C8B89A]/45">
                <div>
                  <div className="mb-5 flex items-center justify-between border-b border-[#F5F2EB]/10 pb-3">
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#9A9892] uppercase">
                      {item.category}
                    </span>
                    <AchievementIcon iconKey={item.iconKey} />
                  </div>

                  <h3 className="font-display text-lg tracking-[0.08em] text-[#FFFFFF] uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9A9892]">{item.summary}</p>
                </div>

                <div className="mt-6 border-t border-[#F5F2EB]/10 pt-4">
                  <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[#C8B89A] uppercase">
                    {item.proofLabel}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

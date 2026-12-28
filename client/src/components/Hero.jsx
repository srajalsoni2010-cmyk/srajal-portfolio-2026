import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, FileText } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import AnimatedCodeBio from './AnimatedCodeBio';

export default function Hero() {
  const { identity } = portfolioConfig;

  return (
    <section
      id="home"
      className="relative z-10 border-b border-[var(--border-subtle)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Identity, Tagline & Essential CTAs */}
          <div className="lg:col-span-6">
            <p className="font-mono-tech mb-3 text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
              {identity.heroRole}
            </p>

            <h1 className="font-display text-3xl font-medium tracking-[0.16em] text-[var(--text-heading)] uppercase sm:text-4xl lg:text-[2.85rem] lg:leading-[1.2]">
              {identity.name}
            </h1>

            <div className="my-6 h-px w-20 bg-[var(--accent)]/60" />

            <p className="max-w-xl text-base leading-relaxed font-light text-[var(--text-body)] sm:text-lg">
              &ldquo;{identity.tagline}&rdquo;
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[var(--btn-primary-text)] uppercase transition-colors hover:border-[var(--btn-primary-hover-bg)] hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                to="/resume"
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-transparent px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <FileText className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>View Resume</span>
              </Link>
            </div>
          </div>

          {/* Right Column (Desktop) / Below Content (Mobile): Single IDE Profile Panel */}
          <div className="min-w-0 lg:col-span-6">
            <AnimatedCodeBio />
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioConfig } from '../data/portfolioConfig';

export default function Footer() {
  const { identity, contact } = portfolioConfig;

  return (
    <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-xs tracking-[0.2em] text-[var(--text-primary)] uppercase">
            {identity.name}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {identity.title} · {identity.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs tracking-[0.12em] text-[var(--text-secondary)] uppercase">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--accent)]"
          >
            GitHub
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--accent)]"
          >
            LinkedIn
          </a>
          <Link to="/resume" className="transition-colors hover:text-[var(--accent)]">
            Resume
          </Link>
        </div>
      </div>
    </footer>
  );
}

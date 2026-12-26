import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioConfig } from '../data/portfolioConfig';

export default function Footer() {
  const { identity, contact } = portfolioConfig;

  return (
    <footer className="relative z-10 border-t border-[#F5F2EB]/10 bg-[#080809] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-xs tracking-[0.2em] text-[#F5F2EB] uppercase">
            {identity.name}
          </p>
          <p className="mt-1 text-xs text-[#6B6964]">
            {identity.title} · {identity.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs tracking-[0.12em] text-[#9A9892] uppercase">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#C8B89A]"
          >
            GitHub
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#C8B89A]"
          >
            LinkedIn
          </a>
          <Link to="/resume" className="transition-colors hover:text-[#C8B89A]">
            Resume
          </Link>
        </div>
      </div>
    </footer>
  );
}

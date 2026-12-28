import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ResumeSection from '../components/ResumeSection';

export default function ResumePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="relative z-10 min-h-[80vh]">
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
        <Link
          to="/"
          className="font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.14em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
      <ResumeSection standalone />
    </main>
  );
}

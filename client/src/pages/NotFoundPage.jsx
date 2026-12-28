import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="relative z-10 flex min-h-[75vh] items-center justify-center px-5 py-20">
      <div className="w-full max-w-lg border border-[var(--border-card)] bg-[var(--bg-surface)] p-8 text-center sm:p-10">
        <p className="font-mono-tech text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
          ERR // 404
        </p>
        <h1 className="font-display mt-3 text-3xl font-medium tracking-[0.16em] text-[var(--text-heading)] uppercase">
          Page Not Found
        </h1>
        <div className="mx-auto my-5 h-px w-16 bg-[var(--accent)]/60" />
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          The route or case study you requested does not exist or has not been published yet.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 border border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[var(--btn-primary-text)] uppercase transition-colors hover:border-[var(--btn-primary-hover-bg)] hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}

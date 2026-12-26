import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="relative z-10 flex min-h-[75vh] items-center justify-center px-5 py-20">
      <div className="w-full max-w-lg border border-[#F5F2EB]/15 bg-[#101012] p-8 text-center sm:p-10">
        <p className="font-mono-tech text-xs tracking-[0.22em] text-[#C8B89A] uppercase">
          ERR // 404
        </p>
        <h1 className="font-display mt-3 text-3xl font-medium tracking-[0.16em] text-[#FFFFFF] uppercase">
          Page Not Found
        </h1>
        <div className="mx-auto my-5 h-px w-16 bg-[#C8B89A]/50" />
        <p className="text-sm leading-relaxed text-[#9A9892]">
          The route or case study you requested does not exist or has not been published yet.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 border border-[#F5F2EB] bg-[#F5F2EB] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#080809] uppercase transition-colors hover:border-[#C8B89A] hover:bg-[#C8B89A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}

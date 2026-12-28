import React, { useEffect, useState } from 'react';
import { AlertCircle, Download, ExternalLink, FileText } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import Reveal from './Reveal';

export default function ResumeSection({ standalone = false }) {
  const { resume } = portfolioConfig;
  const [pdfAvailable, setPdfAvailable] = useState(null);

  useEffect(() => {
    let active = true;
    fetch(resume.filePath, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        const isPdf = res.ok && contentType.includes('application/pdf');
        if (active) setPdfAvailable(isPdf);
      })
      .catch(() => {
        if (active) setPdfAvailable(false);
      });

    return () => {
      active = false;
    };
  }, [resume.filePath]);

  return (
    <section
      id="resume"
      className={`relative z-10 border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] ${
        standalone ? 'py-14 sm:py-20' : 'py-16 sm:py-20'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-6 transition-colors duration-300 hover:border-[var(--accent)] sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              {/* Left: Icon + Heading + Description */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--accent-border)] bg-[var(--bg-inset)]">
                  <FileText className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[var(--accent)] uppercase">
                      06 // Curriculum Vitae
                    </p>
                    <span className="font-mono-tech border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2 py-0.5 text-[10px] tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                      {pdfAvailable === null
                        ? 'Checking PDF'
                        : pdfAvailable
                          ? 'PDF Verified'
                          : 'Not Uploaded'}
                    </span>
                  </div>

                  <h2 className="font-display mt-2 text-2xl font-medium tracking-[0.12em] text-[var(--text-heading)] uppercase sm:text-3xl">
                    Resume
                  </h2>

                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                    Open or download my verified resume PDF covering education, full-stack
                    projects, internships, and technical skills.
                  </p>
                </div>
              </div>

              {/* Right: Action Buttons or Honest Fallback */}
              <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
                {pdfAvailable ? (
                  <>
                    <a
                      href={resume.filePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[var(--btn-primary-text)] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--btn-primary-hover-bg)] hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Resume</span>
                    </a>

                    <a
                      href={resume.filePath}
                      download={resume.fileName}
                      className="inline-flex items-center gap-1.5 border border-[var(--border-card)] bg-[var(--bg-inset)] px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] text-[var(--text-primary)] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Download className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  </>
                ) : pdfAvailable === false ? (
                  <div className="flex items-start gap-2.5 border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-3 text-xs text-[var(--text-secondary)]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span className="break-all">
                      Resume PDF not found at{' '}
                      <code className="font-mono-tech text-[var(--accent)]">
                        client/public{resume.filePath}
                      </code>
                    </span>
                  </div>
                ) : (
                  <span className="font-mono-tech border border-[var(--border-card)] bg-[var(--bg-inset)] px-3.5 py-2 text-[11px] text-[var(--text-secondary)]">
                    Checking PDF...
                  </span>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

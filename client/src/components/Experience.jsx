import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, Briefcase, Download, Eye, X, AlertCircle } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import Reveal from './Reveal';

export default function Experience() {
  const [activeCertificate, setActiveCertificate] = useState(null);
  const [certAvailability, setCertAvailability] = useState({});

  // Check if configured certificate files are present in public/assets
  useEffect(() => {
    portfolioConfig.experience.forEach((exp) => {
      const path = exp.certificate?.filePath;
      if (!path) return;
      fetch(path, { method: 'HEAD' })
        .then((res) => {
          const contentType = res.headers.get('content-type') || '';
          // Vite SPA fallback serves text/html for missing static files
          const exists = res.ok && !contentType.includes('text/html');
          setCertAvailability((prev) => ({ ...prev, [exp.id]: exists }));
        })
        .catch(() => {
          setCertAvailability((prev) => ({ ...prev, [exp.id]: false }));
        });
    });
  }, []);

  useEffect(() => {
    if (!activeCertificate) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCertificate(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCertificate]);

  return (
    <section
      id="experience"
      className="relative z-10 border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="font-mono-tech mb-2 text-[11px] tracking-[0.22em] text-[var(--accent)] uppercase">
              04 // Practical Experience
            </p>
            <h2 className="font-display text-2xl font-medium tracking-[0.12em] text-[var(--text-heading)] uppercase sm:text-3xl">
              Internships &amp; Training
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {portfolioConfig.experience.map((item, idx) => {
            const certExists = certAvailability[item.id] === true;
            return (
              <Reveal key={item.id} delay={idx * 100}>
                <article className="flex h-full flex-col justify-between border border-[var(--border-card)] bg-[var(--bg-surface)] p-6 sm:p-8">
                  <div>
                    {/* Header Meta */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                      <div className="flex items-center gap-2.5">
                        <Briefcase className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                        <span className="font-mono-tech text-xs tracking-[0.16em] text-[var(--accent)] uppercase">
                          {item.organization}
                        </span>
                      </div>
                      <span className="font-mono-tech border border-[var(--border-card)] bg-[var(--bg-inset)] px-2.5 py-1 text-[10px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                        {item.durationBadge} · {item.mode}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-medium text-[var(--text-heading)]">
                      {item.role}
                    </h3>
                    <p className="font-mono-tech mt-1 text-xs text-[var(--text-secondary)]">
                      {item.duration}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)]">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {item.highlights.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--accent)]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    {item.detailsPendingNote && (
                      <p className="font-mono-tech mt-5 border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3.5 py-2.5 text-[11px] text-[var(--text-secondary)]">
                        {item.detailsPendingNote}
                      </p>
                    )}
                  </div>

                  {/* Certificate Preview & Actions */}
                  {item.certificate && (
                    <div className="mt-7 border-t border-[var(--border-subtle)] pt-5">
                      <div className="border border-[var(--accent-border)] bg-[var(--bg-inset)] p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <Award className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                            <div>
                              <p className="text-xs font-medium tracking-wide text-[var(--text-primary)]">
                                {item.certificate.title}
                              </p>
                              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                                {item.certificate.note}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setActiveCertificate({
                                ...item.certificate,
                                exists: certExists,
                              })
                            }
                            className="inline-flex items-center gap-1.5 border border-[var(--accent-border)] bg-[var(--bg-surface)] px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          >
                            <Eye className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                            <span>View Certificate</span>
                          </button>

                          {certExists ? (
                            <a
                              href={item.certificate.filePath}
                              download
                              className="inline-flex items-center gap-1.5 border border-[var(--border-card)] px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-heading)]"
                            >
                              <Download className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Download</span>
                            </a>
                          ) : (
                            <span className="font-mono-tech break-all text-[10px] text-[var(--text-muted)]">
                              Upload file to {item.certificate.filePath}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Certificate Modal Viewer (Portaled to document.body to escape section stacking context) */}
      {activeCertificate &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeCertificate.title}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveCertificate(null);
            }}
            style={{ backgroundColor: 'var(--modal-backdrop)' }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <div className="flex max-h-[90vh] w-full max-w-3xl flex-col border border-[var(--border-strong)] bg-[var(--bg-surface-2)]">
              <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-4">
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--accent)] uppercase">
                    Credential Preview
                  </p>
                  <h3 className="truncate text-sm font-medium text-[var(--text-heading)]">
                    {activeCertificate.title}
                  </h3>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  {activeCertificate.exists && (
                    <a
                      href={activeCertificate.filePath}
                      download
                      className="inline-flex items-center gap-1.5 border border-[var(--accent-border)] px-3 py-1.5 text-[11px] tracking-[0.12em] text-[var(--accent)] uppercase hover:bg-[var(--accent-soft)]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveCertificate(null)}
                    aria-label="Close certificate preview"
                    className="border border-[var(--border-card)] p-1.5 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-heading)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto p-5">
                {activeCertificate.exists ? (
                  activeCertificate.fileType === 'image' ? (
                    <img
                      src={activeCertificate.filePath}
                      alt={activeCertificate.title}
                      className="mx-auto max-h-[70vh] w-auto border border-[var(--border-subtle)]"
                    />
                  ) : (
                    <iframe
                      src={activeCertificate.filePath}
                      title={activeCertificate.title}
                      className="h-[68vh] w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                    />
                  )
                ) : (
                  <div className="flex flex-col items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-6 py-16 text-center">
                    <AlertCircle className="mb-3 h-7 w-7 text-[var(--accent)]" />
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      Certificate file has not been placed in the assets folder yet.
                    </p>
                    <p className="font-mono-tech mt-2 w-full max-w-md break-words text-xs text-[var(--text-secondary)]">
                      Place your InternCircle certificate file at{' '}
                      <span className="break-all text-[var(--accent)]">
                        client/public{activeCertificate.filePath}
                      </span>{' '}
                      to enable live inline preview and one-click download.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

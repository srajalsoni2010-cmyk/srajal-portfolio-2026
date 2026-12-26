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
      className="relative z-10 border-b border-[#F5F2EB]/10 bg-[#0A0A0C]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="font-mono-tech mb-2 text-[11px] tracking-[0.22em] text-[#C8B89A] uppercase">
              04 // Practical Experience
            </p>
            <h2 className="font-display text-2xl font-medium tracking-[0.12em] text-[#FFFFFF] uppercase sm:text-3xl">
              Internships &amp; Training
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {portfolioConfig.experience.map((item, idx) => {
            const certExists = certAvailability[item.id] === true;
            useEffect(() => {
    if (!activeCertificate) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCertificate(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCertificate]);

  return (
              <Reveal key={item.id} delay={idx * 100}>
                <article className="flex h-full flex-col justify-between border border-[#F5F2EB]/15 bg-[#101012] p-6 sm:p-8">
                  <div>
                    {/* Header Meta */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5F2EB]/10 pb-4">
                      <div className="flex items-center gap-2.5">
                        <Briefcase className="h-4 w-4 text-[#C8B89A]" />
                        <span className="font-mono-tech text-xs tracking-[0.16em] text-[#C8B89A] uppercase">
                          {item.organization}
                        </span>
                      </div>
                      <span className="font-mono-tech border border-[#F5F2EB]/15 bg-[#0A0A0C] px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#9A9892] uppercase">
                        {item.durationBadge} · {item.mode}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-medium text-[#FFFFFF]">{item.role}</h3>
                    <p className="font-mono-tech mt-1 text-xs text-[#9A9892]">{item.duration}</p>

                    <p className="mt-4 text-sm leading-relaxed text-[#F5F2EB]/85">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {item.highlights.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-[#9A9892]">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-[#C8B89A]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    {item.detailsPendingNote && (
                      <p className="font-mono-tech mt-5 border border-[#F5F2EB]/10 bg-[#0B0B0D] px-3.5 py-2.5 text-[11px] text-[#9A9892]">
                        {item.detailsPendingNote}
                      </p>
                    )}
                  </div>

                  {/* Certificate Preview & Actions */}
                  {item.certificate && (
                    <div className="mt-7 border-t border-[#F5F2EB]/10 pt-5">
                      <div className="border border-[#C8B89A]/30 bg-[#0B0B0D] p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#C8B89A]" />
                            <div>
                              <p className="text-xs font-medium tracking-wide text-[#F5F2EB]">
                                {item.certificate.title}
                              </p>
                              <p className="mt-1 text-xs text-[#9A9892]">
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
                            className="inline-flex items-center gap-1.5 border border-[#C8B89A]/45 bg-[#141417] px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] text-[#F5F2EB] uppercase transition-colors hover:border-[#C8B89A] hover:text-[#C8B89A]"
                          >
                            <Eye className="h-3.5 w-3.5 text-[#C8B89A]" />
                            <span>View Certificate</span>
                          </button>

                          {certExists ? (
                            <a
                              href={item.certificate.filePath}
                              download
                              className="inline-flex items-center gap-1.5 border border-[#F5F2EB]/15 px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] text-[#9A9892] uppercase transition-colors hover:border-[#F5F2EB]/40 hover:text-[#F5F2EB]"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>Download</span>
                            </a>
                          ) : (
                            <span className="font-mono-tech break-all text-[10px] text-[#6B6964]">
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <div className="flex max-h-[90vh] w-full max-w-3xl flex-col border border-[#F5F2EB]/20 bg-[#0D0D10]">
              <div className="flex items-center justify-between gap-3 border-b border-[#F5F2EB]/10 px-5 py-4">
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#C8B89A] uppercase">
                    Credential Preview
                  </p>
                  <h3 className="truncate text-sm font-medium text-[#FFFFFF]">
                    {activeCertificate.title}
                  </h3>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  {activeCertificate.exists && (
                    <a
                      href={activeCertificate.filePath}
                      download
                      className="inline-flex items-center gap-1.5 border border-[#C8B89A]/45 px-3 py-1.5 text-[11px] tracking-[0.12em] text-[#C8B89A] uppercase hover:bg-[#C8B89A]/10"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveCertificate(null)}
                    aria-label="Close certificate preview"
                    className="border border-[#F5F2EB]/15 p-1.5 text-[#9A9892] hover:border-[#F5F2EB]/40 hover:text-[#FFFFFF]"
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
                      className="mx-auto max-h-[70vh] w-auto border border-[#F5F2EB]/10"
                    />
                  ) : (
                    <iframe
                      src={activeCertificate.filePath}
                      title={activeCertificate.title}
                      className="h-[68vh] w-full border border-[#F5F2EB]/10 bg-[#141417]"
                    />
                  )
                ) : (
                  <div className="flex flex-col items-center justify-center border border-[#F5F2EB]/10 bg-[#09090B] px-6 py-16 text-center">
                    <AlertCircle className="mb-3 h-7 w-7 text-[#C8B89A]" />
                    <p className="text-sm font-medium text-[#F5F2EB]">
                      Certificate file has not been placed in the assets folder yet.
                    </p>
                    <p className="font-mono-tech mt-2 w-full max-w-md break-words text-xs text-[#9A9892]">
                      Place your InternCircle certificate file at{' '}
                      <span className="break-all text-[#C8B89A]">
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

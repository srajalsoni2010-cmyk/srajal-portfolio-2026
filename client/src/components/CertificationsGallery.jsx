import React from 'react';
import { Award, Calendar, Clock, ExternalLink } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import Reveal from './Reveal';

export default function CertificationsGallery() {
  const certifications = portfolioConfig.certifications || [];
  if (certifications.length === 0) return null;

  return (
    <section
      id="certifications"
      className="relative z-10 border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-tech mb-2 text-[11px] tracking-[0.22em] text-[var(--accent)] uppercase">
                Credentials // Verified Certificates
              </p>
              <h2 className="font-display text-2xl font-medium tracking-[0.12em] text-[var(--text-heading)] uppercase sm:text-3xl">
                Certifications Gallery
              </h2>
            </div>

            <p className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--text-secondary)]">
              {certifications.length} original certificates · click to inspect full size
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 90}>
              <article className="group flex h-full flex-col border border-[var(--border-card)] bg-[var(--bg-surface)] transition-colors duration-300 hover:border-[var(--accent)]">
                {/* Original Certificate Thumbnail */}
                <a
                  href={cert.imagePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View full-size ${cert.title}`}
                  className="block aspect-[4/3] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3"
                >
                  <img
                    src={cert.imagePath}
                    alt={cert.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </a>

                {/* Certificate Metadata */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                      <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] tracking-[0.14em] text-[var(--accent)] uppercase">
                        <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{cert.issuer}</span>
                      </span>
                    </div>

                    <h3 className="mt-4 text-base leading-snug font-medium text-[var(--text-heading)]">
                      {cert.title}
                    </h3>

                    <div className="mt-4 space-y-2 text-xs text-[var(--text-secondary)]">
                      <p className="font-mono-tech flex items-center gap-2 text-[11px]">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                        <span>{cert.date}</span>
                      </p>
                      <p className="font-mono-tech flex items-center gap-2 text-[11px]">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                        <span>Duration: {cert.duration}</span>
                      </p>
                    </div>

                    {cert.credentialDetail && (
                      <p className="font-mono-tech mt-4 break-words border-t border-[var(--border-subtle)] pt-3 text-[10.5px] leading-relaxed text-[var(--text-muted)]">
                        {cert.credentialDetail}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                    <a
                      href={cert.imagePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[var(--accent-border)] bg-[var(--bg-inset)] px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent)] hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)]"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, ExternalLink, Github } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import NotFoundPage from './NotFoundPage';

export default function ProjectDetailPage() {
  const { slug } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const project = portfolioConfig.projects.find(
    (entry) => entry.slug === slug && !entry.isDraft
  );

  if (!project) {
    return <NotFoundPage />;
  }

  const isLive = project.status.toLowerCase().includes('live');

  return (
    <main className="relative z-10 min-h-[80vh] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link
          to="/#projects"
          className="font-mono-tech mb-8 inline-flex items-center gap-2 text-xs tracking-[0.14em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        {/* Project Header */}
        <header className="border-b border-[var(--border-card)] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[var(--accent)] uppercase">
              {project.category}
            </span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="font-mono-tech inline-flex items-center gap-1.5 border border-[var(--accent-border)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[10px] tracking-[0.14em] text-[var(--accent)] uppercase">
              {isLive ? (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              ) : (
                <Clock className="h-3 w-3" aria-hidden="true" />
              )}
              {project.status}
            </span>
          </div>

          <h1 className="font-display mt-4 text-3xl font-medium tracking-[0.14em] text-[var(--text-heading)] uppercase sm:text-4xl">
            {project.name}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[var(--text-body)]">
            {project.shortDescription}
          </p>

          {(project.githubUrl || project.liveDemoUrl) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--border-card)] bg-[var(--bg-surface)] px-4 py-2 text-xs tracking-[0.14em] text-[var(--text-primary)] uppercase hover:border-[var(--accent)]"
                >
                  <Github className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-medium tracking-[0.14em] text-[var(--btn-primary-text)] uppercase hover:border-[var(--btn-primary-hover-bg)] hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          )}
        </header>

        {/* Screenshots if verified and uploaded */}
        {project.screenshots?.length > 0 && (
          <section className="mt-10 space-y-4">
            <h2 className="font-mono-tech text-xs tracking-[0.18em] text-[var(--accent)] uppercase">
              Screenshots
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {project.screenshots.map((shot, i) => (
                <figure key={i} className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-2">
                  <img
                    src={shot.src}
                    alt={shot.alt || `${project.name} screenshot ${i + 1}`}
                    loading="lazy"
                    className="w-full object-cover"
                  />
                  {shot.caption && (
                    <figcaption className="font-mono-tech px-2 pt-2 text-[11px] text-[var(--text-secondary)]">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Problem -> Solution -> Implementation -> Results Case Study */}
        <div className="mt-10 space-y-8">
          <section className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-6 sm:p-7">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[var(--accent)] uppercase">
              01 // Problem
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--text-body)]">
              {project.problemStatement}
            </p>
          </section>

          <section className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-6 sm:p-7">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[var(--accent)] uppercase">
              02 // Solution
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--text-body)]">{project.solution}</p>
          </section>

          <section className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-6 sm:p-7">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[var(--accent)] uppercase">
              03 // Implementation &amp; Stack
            </p>

            {project.technologies?.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech border border-[var(--border-card)] bg-[var(--bg-inset)] px-3 py-1 text-xs text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-[var(--text-secondary)]">
                Verified technology stack and implementation details to be added.
              </p>
            )}

            {project.features?.length > 0 && (
              <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
                {project.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--accent)]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {project.architecture && (
            <ArchitectureDiagram key={project.slug} architecture={project.architecture} />
          )}

          <section className="border border-[var(--border-card)] bg-[var(--bg-surface)] p-6 sm:p-7">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[var(--accent)] uppercase">
              04 // Results &amp; Status
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--text-body)]">{project.results}</p>
          </section>
        </div>
      </div>
    </main>
  );
}

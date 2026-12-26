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

  return (
    <main className="relative z-10 min-h-[80vh] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link
          to="/#projects"
          className="font-mono-tech mb-8 inline-flex items-center gap-2 text-xs tracking-[0.14em] text-[#9A9892] uppercase transition-colors hover:text-[#C8B89A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Projects</span>
        </Link>

        {/* Project Header */}
        <header className="border-b border-[#F5F2EB]/15 pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#C8B89A] uppercase">
              {project.category}
            </span>
            <span className="text-[#6B6964]">·</span>
            <span className="font-mono-tech inline-flex items-center gap-1.5 border border-[#C8B89A]/35 bg-[#101012] px-2.5 py-0.5 text-[10px] tracking-[0.14em] text-[#C8B89A] uppercase">
              {project.status.toLowerCase().includes('live') ? (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              ) : (
                <Clock className="h-3 w-3" />
              )}
              {project.status}
            </span>
          </div>

          <h1 className="font-display mt-4 text-3xl font-medium tracking-[0.14em] text-[#FFFFFF] uppercase sm:text-4xl">
            {project.name}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#F5F2EB]/85">
            {project.shortDescription}
          </p>

          {(project.githubUrl || project.liveDemoUrl) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#F5F2EB]/20 bg-[#101012] px-4 py-2 text-xs tracking-[0.14em] text-[#F5F2EB] uppercase hover:border-[#C8B89A]"
                >
                  <Github className="h-3.5 w-3.5 text-[#C8B89A]" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#F5F2EB] bg-[#F5F2EB] px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#080809] uppercase hover:border-[#C8B89A] hover:bg-[#C8B89A]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          )}
        </header>

        {/* Screenshots if verified and uploaded */}
        {project.screenshots?.length > 0 && (
          <section className="mt-10 space-y-4">
            <h2 className="font-mono-tech text-xs tracking-[0.18em] text-[#C8B89A] uppercase">
              Screenshots
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {project.screenshots.map((shot, i) => (
                <figure key={i} className="border border-[#F5F2EB]/15 bg-[#101012] p-2">
                  <img
                    src={shot.src}
                    alt={shot.alt || `${project.name} screenshot ${i + 1}`}
                    loading="lazy"
                    className="w-full object-cover"
                  />
                  {shot.caption && (
                    <figcaption className="font-mono-tech px-2 pt-2 text-[11px] text-[#9A9892]">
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
          <section className="border border-[#F5F2EB]/12 bg-[#101012] p-6 sm:p-7">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#C8B89A] uppercase">
              01 // Problem
            </p>
            <p className="mt-3 text-sm leading-7 text-[#F5F2EB]/85">{project.problemStatement}</p>
          </section>

          <section className="border border-[#F5F2EB]/12 bg-[#101012] p-6 sm:p-7">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#C8B89A] uppercase">
              02 // Solution
            </p>
            <p className="mt-3 text-sm leading-7 text-[#F5F2EB]/85">{project.solution}</p>
          </section>

          <section className="border border-[#F5F2EB]/12 bg-[#101012] p-6 sm:p-7">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#C8B89A] uppercase">
              03 // Implementation &amp; Stack
            </p>

            {project.technologies?.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech border border-[#F5F2EB]/15 bg-[#080809] px-3 py-1 text-xs text-[#F5F2EB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-[#9A9892]">
                Verified technology stack and implementation details to be added.
              </p>
            )}

            {project.features?.length > 0 && (
              <ul className="mt-5 space-y-2.5 border-t border-[#F5F2EB]/10 pt-5">
                {project.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#9A9892]">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#C8B89A]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {project.architecture && (
            <ArchitectureDiagram key={project.slug} architecture={project.architecture} />
          )}

          <section className="border border-[#F5F2EB]/12 bg-[#101012] p-6 sm:p-7">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#C8B89A] uppercase">
              04 // Results &amp; Status
            </p>
            <p className="mt-3 text-sm leading-7 text-[#F5F2EB]/85">{project.results}</p>
          </section>
        </div>
      </div>
    </main>
  );
}

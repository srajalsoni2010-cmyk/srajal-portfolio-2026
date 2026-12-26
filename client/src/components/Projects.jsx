import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, ExternalLink, Github } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import Reveal from './Reveal';

function StatusBadge({ status }) {
  const isLive = status.toLowerCase().includes('live');
  return (
    <span className="font-mono-tech inline-flex items-center gap-1.5 border border-[#C8B89A]/35 bg-[#121214] px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#C8B89A] uppercase">
      {isLive ? (
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
      ) : (
        <Clock className="h-3 w-3" />
      )}
      {status}
    </span>
  );
}

export default function Projects() {
  // Only show verified/non-draft entries publicly
  const publicProjects = portfolioConfig.projects.filter((project) => !project.isDraft);
  const draftCount = portfolioConfig.projects.filter((project) => project.isDraft).length;

  return (
    <section
      id="projects"
      className="relative z-10 border-b border-[#F5F2EB]/10 bg-[#0A0A0C]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-tech mb-2 text-[11px] tracking-[0.22em] text-[#C8B89A] uppercase">
                02 // Selected Works
              </p>
              <h2 className="font-display text-2xl font-medium tracking-[0.12em] text-[#FFFFFF] uppercase sm:text-3xl">
                Projects &amp; Case Studies
              </h2>
            </div>

            {draftCount > 0 && (
              <p className="font-mono-tech text-[11px] tracking-[0.12em] text-[#9A9892]">
                {publicProjects.length} active · {draftCount} in draft until verified details are added
              </p>
            )}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {publicProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 90}>
              <article className="group flex h-full flex-col border border-[#F5F2EB]/15 bg-[#101012] transition-colors duration-300 hover:border-[#C8B89A]/50">
                {/* Visual Preview Area — real screenshot if present, otherwise honest technical blueprint panel */}
                <Link
                  to={`/projects/${project.slug}`}
                  className="relative block min-h-[220px] w-full overflow-hidden border-b border-[#F5F2EB]/10 bg-[#09090B] sm:aspect-[16/9] sm:min-h-0"
                >
                  {project.screenshots?.length > 0 ? (
                    <img
                      src={project.screenshots[0].src}
                      alt={project.screenshots[0].alt || `${project.name} preview`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full min-h-[220px] w-full flex-col justify-between gap-4 p-5 transition-colors duration-300 group-hover:bg-[#0D0D10] sm:min-h-0 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#6B6964] uppercase">
                          PRJ // 0{idx + 1}
                        </span>
                        <StatusBadge status={project.status} />
                      </div>

                      <div>
                        <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#9A9892] uppercase">
                          {project.category}
                        </p>
                        <p className="font-display mt-2 text-xl tracking-[0.12em] text-[#F5F2EB] uppercase sm:text-2xl">
                          {project.name}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#F5F2EB]/10 pt-3">
                        <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#6B6964] uppercase">
                          Screenshots pending upload
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#C8B89A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  )}
                </Link>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-medium tracking-[0.1em] text-[#FFFFFF] uppercase">
                        {project.name}
                      </h3>
                      <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C8B89A] uppercase">
                        {project.status}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#9A9892]">
                      {project.shortDescription}
                    </p>

                    {/* Verified Technology Labels */}
                    {project.technologies?.length > 0 ? (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech border border-[#F5F2EB]/12 bg-[#0B0B0D] px-2.5 py-1 text-[11px] text-[#E6E1D6]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="font-mono-tech mt-5 text-[11px] text-[#6B6964]">
                        Technology stack details to be added.
                      </p>
                    )}
                  </div>

                  {/* Card Footer Links */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F2EB]/10 pt-4">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[#F5F2EB] uppercase transition-colors hover:text-[#C8B89A]"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#C8B89A]" />
                    </Link>

                    <div className="flex items-center gap-4">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#9A9892] transition-colors hover:text-[#F5F2EB]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source</span>
                        </a>
                      )}
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#9A9892] transition-colors hover:text-[#C8B89A]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live</span>
                        </a>
                      )}
                    </div>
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

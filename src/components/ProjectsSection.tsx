import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CloudSun, ExternalLink, GitFork, Star } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type LearningLabItem,
  type ProjectCategoryFilter,
  type ProjectItem,
} from '../config/portfolioConfig';
import { useReveal } from '../hooks/usePortfolioHooks';
import { fetchPublicGitHubRepos } from '../utils/githubSync';
import {
  filterProjectsByCategory,
  formatShortDate,
  getProjectExternalLinks,
  mergeGitHubRepositories,
} from '../utils/portfolioLogic';
import { NetworkingLabsSection } from './NetworkingLabsSection';
import { ProjectVisual } from './ProjectVisuals';
import { GitHubIcon } from './SocialIcons';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onSelectLab: (lab: LearningLabItem) => void;
  onExpandImage: (image: {
    src: string;
    alt: string;
    caption?: string;
    title: string;
  }) => void;
}

const FILTERS: ProjectCategoryFilter[] = [
  'All Projects',
  'Cybersecurity',
  'Artificial Intelligence',
  'Computer Vision',
  'Web Applications',
  'Networking',
  'Cloud & Storage',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  onSelectLab,
  onExpandImage,
}) => {
  const [activeFilter, setActiveFilter] =
    useState<ProjectCategoryFilter>('All Projects');
  const [projects, setProjects] = useState<ProjectItem[]>(
    PORTFOLIO_CONFIG.projects,
  );
  const headerReveal = useReveal<HTMLDivElement>();

  // Live GitHub REST API hydration with caching and graceful curated fallback
  useEffect(() => {
    const controller = new AbortController();
    fetchPublicGitHubRepos(
      PORTFOLIO_CONFIG.github.apiReposEndpoint,
      controller.signal,
    ).then((result) => {
      if (result.repos.length > 0) {
        setProjects(
          mergeGitHubRepositories(
            PORTFOLIO_CONFIG.projects,
            result.repos,
            PORTFOLIO_CONFIG.github.username,
          ),
        );
      }
    });
    return () => controller.abort();
  }, []);

  const filteredProjects = useMemo(
    () => filterProjectsByCategory(projects, activeFilter),
    [projects, activeFilter],
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-[#050505] py-24 sm:py-32 border-t border-[rgba(255,190,140,0.1)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(900px,92vw)] h-48"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(238,127,32,0.1), transparent 76%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div
          ref={headerReveal.ref}
          className={`reveal-block ${headerReveal.isVisible ? 'is-visible' : ''}`}
        >
          <p className="text-[13px] font-semibold tracking-[0.18em] text-[#EE7F20] mb-4">
            02 / SELECTED PROJECTS
          </p>

          <div className="max-w-3xl">
            <h2
              id="projects-heading"
              className="text-[34px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.08] text-white"
            >
              Engineering Ideas. Building the Future.
            </h2>
            <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#BCBCBE]">
              Explore my collection of cybersecurity tools, intelligent AI applications, computer vision systems, network security projects and experimental digital solutions.
            </p>
          </div>

          {/* 7 Functional Category Filter Controls + Dynamic Project Count */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-[rgba(255,190,140,0.16)] bg-black/75 backdrop-blur-md"
            >
              {FILTERS.map((filter) => {
                const isSelected = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={isSelected}
                    className={`px-3.5 py-2 rounded-xl text-[13px] sm:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#F28A2A] to-[#EC7A1C] text-white shadow-[0_6px_18px_rgba(236,122,28,0.3)]'
                        : 'text-[#BCBCBE] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
            <p
              data-testid="projects-count"
              className="text-[13px] font-mono-tech text-[#9A9AA0] tabular-nums"
            >
              Showing {filteredProjects.length} of {projects.length} projects
            </p>
          </div>
        </div>

        {/* Two-Column Bento-Inspired Grid */}
        <div
          data-testid="projects-grid"
          className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {filteredProjects.map((project) => {
            const isFeatured = Boolean(project.featured);
            const { githubUrl, liveUrl } = getProjectExternalLinks(project);
            const updatedLabel = formatShortDate(project.updatedAt);

            return (
              <article
                key={project.id}
                className={`eclipse-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between ${
                  isFeatured
                    ? 'lg:col-span-2 border-[rgba(242,138,42,0.3)] bg-gradient-to-br from-[#14100D] via-[#0E0E0E] to-[#0A0A0A]'
                    : ''
                }`}
              >
                <div
                  className={
                    isFeatured
                      ? 'grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center'
                      : 'flex flex-col gap-6 flex-1'
                  }
                >
                  {/* Visual Preview */}
                  <div className={isFeatured ? 'lg:col-span-6 lg:order-2' : ''}>
                    <ProjectVisual
                      visualId={project.visualId}
                      featured={isFeatured}
                      previewBadge={project.previewBadge}
                    />
                  </div>

                  {/* Project Copy & Clean Unboxed Metadata */}
                  <div
                    className={
                      isFeatured
                        ? 'lg:col-span-6 lg:order-1 flex flex-col'
                        : 'flex flex-col flex-1'
                    }
                  >
                    {/* Editorial Index + Category + Status */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] font-medium text-[#9A9AA0] tabular-nums">
                      <span className="font-mono-tech text-[#EE7F20]">
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5 text-[#F7C69B]/90">
                        {project.visualId === 'sky-whisper-ai' && (
                          <CloudSun
                            className="w-3.5 h-3.5 text-[#F28A2A] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span>{project.category}</span>
                      </span>
                      <span aria-hidden="true">·</span>
                      {project.status === 'Live Project' ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-300">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] shrink-0"
                          />
                          <span>{project.status}</span>
                        </span>
                      ) : (
                        <span>{project.status}</span>
                      )}
                      {isFeatured && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-white/90">Featured</span>
                        </>
                      )}
                    </div>

                    <h3
                      className={`mt-3 font-bold tracking-[-0.025em] text-white leading-snug ${
                        isFeatured
                          ? 'text-[26px] sm:text-[32px]'
                          : 'text-[21px] sm:text-[24px]'
                      }`}
                    >
                      {project.name}
                    </h3>

                    <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#BCBCBE]">
                      {project.description}
                    </p>

                    {/* Target platform metadata for NEXUS Firewall */}
                    {project.platforms && project.platforms.length > 0 && (
                      <div className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] text-[#D4D4D6]">
                        <span className="text-[#9A9AA0]">Target Platforms:</span>
                        {project.platforms.map((platform, idx) => (
                          <React.Fragment key={platform}>
                            {idx > 0 && (
                              <span aria-hidden="true" className="text-white/25">
                                ·
                              </span>
                            )}
                            <span className="font-medium text-[#F7C69B]">
                              {platform}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                    )}

                    {/* Featured highlights */}
                    {isFeatured && (
                      <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-[13.5px] text-[#D4D4D6]">
                        {project.keyFeatures.slice(0, 6).map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#EE7F20] shrink-0"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Technology Stack + Live GitHub Stats (when available) */}
                    <div className="mt-auto pt-5">
                      <div className="pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-y-2 gap-x-4">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-mono-tech text-[#A8A8AE]">
                          {project.technologies.map((tech, idx) => (
                            <React.Fragment key={tech}>
                              {idx > 0 && (
                                <span aria-hidden="true" className="text-white/20">
                                  /
                                </span>
                              )}
                              <span>{tech}</span>
                            </React.Fragment>
                          ))}
                        </div>

                        {typeof project.stars === 'number' && (
                          <div className="inline-flex items-center gap-3 text-[12px] font-mono-tech text-[#9A9AA0] tabular-nums shrink-0">
                            <span className="inline-flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 text-[#F28A2A]" aria-hidden="true" />
                              {project.stars}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="w-3.5 h-3.5" aria-hidden="true" />
                              {project.forks ?? 0}
                            </span>
                            {updatedLabel && <span>{updatedLabel}</span>}
                          </div>
                        )}
                      </div>

                      {/* Action Row */}
                      <div className="mt-5 flex flex-wrap items-center gap-2.5">
                        {liveUrl && project.primaryCtaLabel && (
                          <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-eclipse-primary inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-semibold text-white whitespace-nowrap shrink-0"
                          >
                            <span>{project.primaryCtaLabel}</span>
                            <ArrowUpRight className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          aria-label={`View Details for ${project.shortName ?? project.name}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,190,140,0.28)] bg-white/[0.04] px-4.5 py-2.5 text-[13.5px] font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#F28A2A] hover:bg-[#EE7F20]/14 cursor-pointer"
                        >
                          <span>View Details</span>
                          <ArrowUpRight
                            className="w-4 h-4 text-[#F28A2A]"
                            aria-hidden="true"
                          />
                        </button>

                        {githubUrl && (
                          <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Source Code for ${project.shortName ?? project.name} on GitHub`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-black/60 px-4 py-2.5 text-[13.5px] font-medium text-[#D4D4D6] whitespace-nowrap shrink-0 transition-colors hover:border-[#F28A2A]/70 hover:text-white"
                          >
                            <GitHubIcon className="w-3.5 h-3.5 text-white" />
                            <span>Source Code</span>
                          </a>
                        )}

                        {liveUrl && !project.primaryCtaLabel && (
                          <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Live Demo for ${project.shortName ?? project.name}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(242,138,42,0.35)] bg-[#EE7F20]/10 px-4 py-2.5 text-[13.5px] font-medium text-[#F7C69B] whitespace-nowrap shrink-0 transition-colors hover:border-[#F28A2A] hover:bg-[#EE7F20]/20 hover:text-white"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Explore All GitHub Repositories CTA */}
        <div className="mt-14 flex justify-center">
          <a
            href={PORTFOLIO_CONFIG.github.repositoriesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-eclipse-secondary inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[15px] font-semibold text-white whitespace-nowrap shrink-0"
          >
            <GitHubIcon className="w-4 h-4 text-white" />
            <span>Explore All GitHub Repositories</span>
            <ArrowUpRight className="w-4 h-4 text-[#F28A2A]" aria-hidden="true" />
          </a>
        </div>

        {/* Practical Learning Subsection — Networking & Hardware Labs */}
        <NetworkingLabsSection
          onSelectLab={onSelectLab}
          onExpandImage={onExpandImage}
        />
      </div>
    </section>
  );
};

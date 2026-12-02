import React, { useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  CloudSun,
  ExternalLink,
  GitFork,
  Star,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../config/portfolioConfig';
import {
  formatShortDate,
  getProjectExternalLinks,
} from '../utils/portfolioLogic';
import { ProjectVisual } from './ProjectVisuals';
import { GitHubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  const modalCardRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key === 'Tab' && modalCardRef.current) {
        const focusables = Array.from(
          modalCardRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const { githubUrl, liveUrl } = getProjectExternalLinks(project);
  const updatedLabel = formatShortDate(project.updatedAt);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/82 backdrop-blur-md"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={modalCardRef}
        className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl border border-[rgba(242,138,42,0.28)] bg-black/95 shadow-[0_32px_90px_rgba(0,0,0,0.9),0_0_40px_rgba(238,127,32,0.08)] backdrop-blur-2xl"
      >
        {/* Sticky modal header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-[rgba(255,190,140,0.14)] bg-black/95 backdrop-blur-xl px-6 py-5 sm:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] font-medium text-[#9A9AA0] tabular-nums">
              <span className="font-mono-tech text-[#EE7F20]">
                {project.number}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#F7C69B]">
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
            </div>
            <h3
              id="project-modal-title"
              className="mt-1.5 text-[22px] sm:text-[28px] font-bold tracking-[-0.025em] text-white leading-snug"
            >
              {project.name}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] text-[#BCBCBE] transition-colors hover:border-[#F28A2A] hover:text-white shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-7">
          <ProjectVisual
            visualId={project.visualId}
            featured
            previewBadge={project.previewBadge}
          />

          <div className="space-y-6">
            <div>
              <h4 className="text-[13px] font-semibold tracking-[0.12em] text-[#EE7F20] mb-2">
                Overview
              </h4>
              <p className="text-[15px] leading-[1.72] text-[#D4D4D6]">
                {project.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-white/10">
              <div>
                <h4 className="text-[13px] font-semibold tracking-[0.12em] text-[#F7C69B] mb-2">
                  {project.purposeLabel ?? 'Purpose'}
                </h4>
                <p className="text-[14.5px] leading-[1.7] text-[#BCBCBE]">
                  {project.purpose}
                </p>
              </div>
              <div>
                <h4 className="text-[13px] font-semibold tracking-[0.12em] text-[#F7C69B] mb-2">
                  {project.methodologyLabel ?? 'Technical Approach'}
                </h4>
                <p className="text-[14.5px] leading-[1.7] text-[#BCBCBE]">
                  {project.technicalApproach}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-white/10">
              <h4 className="text-[13px] font-semibold tracking-[0.12em] text-[#F7C69B] mb-3">
                Key Features
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[14.5px] text-[#D4D4D6]">
                {project.keyFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#EE7F20] shrink-0"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-[13px] font-semibold tracking-[0.12em] text-[#9A9AA0] mb-2">
                  Verified Technology Stack
                </h4>
                <p className="text-[14px] font-mono-tech text-white/90 leading-relaxed">
                  {project.technologies.join(' · ')}
                </p>
                {project.platforms && project.platforms.length > 0 && (
                  <p className="mt-2 text-[13px] text-[#BCBCBE]">
                    Target Platforms:{' '}
                    <span className="text-[#F7C69B]">
                      {project.platforms.join(' · ')}
                    </span>
                  </p>
                )}
              </div>
              <div>
                <h4 className="text-[13px] font-semibold tracking-[0.12em] text-[#9A9AA0] mb-2">
                  Project Status
                </h4>
                {project.status === 'Live Project' ? (
                  <p className="inline-flex items-center gap-2 text-[14.5px] font-medium text-emerald-300">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] shrink-0"
                    />
                    <span>{project.status}</span>
                  </p>
                ) : (
                  <p className="text-[14.5px] font-medium text-[#F7C69B]">
                    {project.status}
                  </p>
                )}
                {typeof project.stars === 'number' && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[12.5px] font-mono-tech text-[#9A9AA0] tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#F28A2A]" aria-hidden="true" />
                      {project.stars} stars
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="w-3.5 h-3.5" aria-hidden="true" />
                      {project.forks ?? 0} forks
                    </span>
                    {updatedLabel && <span>Updated {updatedLabel}</span>}
                  </div>
                )}
              </div>
            </div>

            {(githubUrl || liveUrl) && (
              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-eclipse-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold text-white whitespace-nowrap"
                  >
                    {project.primaryCtaLabel ? (
                      <>
                        <span>{project.primaryCtaLabel}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        <span>Open Live Website</span>
                      </>
                    )}
                  </a>
                )}
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-eclipse-secondary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold text-white whitespace-nowrap"
                  >
                    <GitHubIcon className="w-4 h-4 text-white" />
                    <span>GitHub Source Code</span>
                    <ArrowUpRight className="w-4 h-4 text-[#F28A2A]" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

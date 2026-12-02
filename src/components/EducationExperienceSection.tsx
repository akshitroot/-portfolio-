import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  GraduationCap,
  Landmark,
  MapPin,
  Monitor,
  Shield,
  Terminal,
  X,
} from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type CertificateAttachment,
  type EducationEntry,
  type ExperienceEntry,
  type JourneyHighlight,
} from '../config/portfolioConfig';
import { useReveal } from '../hooks/usePortfolioHooks';
import { getAvailableCertificateActions } from '../utils/portfolioLogic';

const HighlightIcon: React.FC<{ icon: JourneyHighlight['icon'] }> = ({
  icon,
}) => {
  const cls = 'w-4 h-4 text-[#F28A2A] shrink-0';
  switch (icon) {
    case 'shield':
      return <Shield className={cls} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'monitor':
      return <Monitor className={cls} aria-hidden="true" />;
    case 'landmark':
      return <Landmark className={cls} aria-hidden="true" />;
  }
};

const EducationIcon: React.FC<{ icon: EducationEntry['icon'] }> = ({ icon }) => {
  const cls = 'w-4.5 h-4.5 text-[#F28A2A] shrink-0';
  switch (icon) {
    case 'shield':
      return <Shield className={cls} aria-hidden="true" />;
    case 'monitor':
      return <Monitor className={cls} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
  }
};

const ExperienceIcon: React.FC<{ icon: ExperienceEntry['icon'] }> = ({
  icon,
}) => {
  const cls = 'w-4.5 h-4.5 text-[#F28A2A] shrink-0';
  switch (icon) {
    case 'shield':
      return <Shield className={cls} aria-hidden="true" />;
    case 'landmark':
      return <Landmark className={cls} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={cls} aria-hidden="true" />;
  }
};

interface CertificateActionsProps {
  title: string;
  certificate?: CertificateAttachment;
  onPreview: (preview: { title: string; url: string }) => void;
}

const CertificateActions: React.FC<CertificateActionsProps> = ({
  title,
  certificate,
  onPreview,
}) => {
  const actions = getAvailableCertificateActions(certificate);
  if (!actions.hasAny) return null;

  return (
    <div className="mt-4 pt-3.5 border-t border-white/8 flex flex-wrap items-center gap-2">
      {actions.previewUrl && (
        <button
          type="button"
          onClick={() =>
            onPreview({
              title: certificate?.label || `${title} — Certificate`,
              url: actions.previewUrl!,
            })
          }
          className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(242,138,42,0.35)] bg-[#EE7F20]/10 px-3.5 py-1.5 text-[12.5px] font-medium text-[#F7C69B] transition-colors hover:border-[#F28A2A] hover:bg-[#EE7F20]/20 hover:text-white cursor-pointer"
        >
          <Award className="w-3.5 h-3.5" aria-hidden="true" />
          <span>View Certificate</span>
        </button>
      )}
      {actions.pdfUrl && (
        <a
          href={actions.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[12.5px] font-medium text-[#D4D4D6] transition-colors hover:border-[#F28A2A] hover:text-white"
        >
          <FileText className="w-3.5 h-3.5 text-[#F28A2A]" aria-hidden="true" />
          <span>Open Certificate PDF</span>
        </a>
      )}
      {actions.verificationUrl && (
        <a
          href={actions.verificationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[12.5px] font-medium text-[#D4D4D6] transition-colors hover:border-[#F28A2A] hover:text-white"
        >
          <ExternalLink className="w-3.5 h-3.5 text-[#F28A2A]" aria-hidden="true" />
          <span>Verify Credential</span>
        </a>
      )}
    </div>
  );
};

interface CertificatePreviewModalProps {
  preview: { title: string; url: string } | null;
  onClose: () => void;
}

const CertificatePreviewModal: React.FC<CertificatePreviewModalProps> = ({
  preview,
  onClose,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!preview) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [preview, onClose]);

  if (!preview) return null;

  const isPdf = preview.url.toLowerCase().endsWith('.pdf');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/88 backdrop-blur-lg"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[90dvh] flex flex-col rounded-2xl border border-[rgba(242,138,42,0.3)] bg-[#080808] overflow-hidden shadow-[0_32px_96px_rgba(0,0,0,0.92)]">
        <div className="flex items-center justify-between gap-4 border-b border-[rgba(255,190,140,0.14)] px-5 py-4 sm:px-6">
          <h3
            id="certificate-modal-title"
            className="text-[16px] sm:text-[18px] font-semibold text-white"
          >
            {preview.title}
          </h3>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] text-[#BCBCBE] hover:border-[#F28A2A] hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-4.5 h-4.5" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-4 sm:p-6 bg-black flex items-center justify-center">
          {isPdf ? (
            <iframe
              src={preview.url}
              title={preview.title}
              className="w-full h-[70dvh] rounded-lg border border-white/10 bg-white"
            />
          ) : (
            <img
              src={preview.url}
              alt={preview.title}
              className="block max-w-full max-h-[72dvh] w-auto h-auto object-contain rounded-lg"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export const EducationExperienceSection: React.FC = () => {
  const { journeyHighlights, education, experience, virtualExperience } =
    PORTFOLIO_CONFIG;
  const sectionReveal = useReveal<HTMLDivElement>();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [certificatePreview, setCertificatePreview] = useState<{
    title: string;
    url: string;
  } | null>(null);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      id="education-experience"
      ref={sectionReveal.ref}
      aria-labelledby="education-experience-heading"
      className={`mt-24 sm:mt-28 pt-20 border-t border-[rgba(255,190,140,0.12)] reveal-block ${
        sectionReveal.isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Subsection Header */}
      <div className="max-w-3xl">
        <p className="text-[13px] font-semibold tracking-[0.18em] text-[#EE7F20] mb-3">
          MY PROFESSIONAL JOURNEY
        </p>
        <p className="text-[14.5px] sm:text-[15.5px] font-medium tracking-[0.01em] text-[#F7C69B]/90">
          Education & Professional Experience
        </p>
        <h3
          id="education-experience-heading"
          className="mt-1.5 text-[28px] sm:text-[38px] lg:text-[42px] font-bold tracking-[-0.028em] leading-[1.12] text-white"
        >
          Building Knowledge. Creating Impact.
        </h3>
        <p className="mt-3.5 text-[15px] sm:text-[16px] leading-[1.68] text-[#BCBCBE]">
          My journey combines academic education, specialized technical training and hands-on professional experience across cybersecurity, computer technology and government administration. I am committed to continuous learning, practical problem-solving and sharing technical knowledge.
        </p>
      </div>

      {/* Professional Journey Highlights Strip (Individual Program Durations — Never Summed) */}
      <div
        data-testid="journey-highlights"
        className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {journeyHighlights.map((item, index) => (
          <div
            key={item.id}
            style={{ transitionDelay: `${index * 45}ms` }}
            className="eclipse-card rounded-2xl px-5 py-5 border-[rgba(242,138,42,0.22)] flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#EE7F20]/10 border border-[rgba(242,138,42,0.26)] flex items-center justify-center shrink-0">
                <HighlightIcon icon={item.icon} />
              </div>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#F28A2A] shadow-[0_0_10px_rgba(242,138,42,0.8)]"
              />
            </div>
            <div>
              <p className="text-[24px] sm:text-[28px] font-bold tracking-[-0.03em] text-white leading-none tabular-nums">
                {item.duration}
              </p>
              <p className="mt-2 text-[12.5px] sm:text-[13px] font-medium text-[#9A9AA0] leading-snug">
                {item.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Dual Side-by-Side Timelines on Desktop, Vertical Stack (Education First) on Mobile */}
      <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-start">
        {/* Column 1: Education & Technical Training */}
        <div data-testid="education-timeline">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-xl bg-[#EE7F20]/12 border border-[rgba(242,138,42,0.28)] flex items-center justify-center shrink-0">
              <GraduationCap className="w-4.5 h-4.5 text-[#F28A2A]" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-white">
                Education & Technical Training
              </h4>
              <p className="text-[12.5px] text-[#9A9AA0]">
                Academic qualifications and specialized vocational training
              </p>
            </div>
          </div>

          <div className="relative pl-7 sm:pl-8">
            <div
              aria-hidden="true"
              className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-[#F28A2A] via-[rgba(238,127,32,0.45)] to-transparent"
            />

            <ol className="space-y-6">
              {education.map((item) => {
                const isExpanded = Boolean(expandedIds[item.id]);
                const hasExpandableDetails = Boolean(
                  item.learningAreas && item.learningAreas.length > 0,
                );

                return (
                  <li key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] sm:-left-[29px] top-6 w-3 h-3 rounded-full bg-[#EE7F20] ring-4 ring-black shadow-[0_0_16px_rgba(242,138,42,0.85)]"
                    />

                    <article className="eclipse-card rounded-2xl p-5 sm:p-6">
                      {/* Header: Icon + Qualification + Duration */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-[#EE7F20]/10 border border-[rgba(242,138,42,0.24)] flex items-center justify-center shrink-0 mt-0.5">
                            <EducationIcon icon={item.icon} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[11.5px] font-medium tracking-[0.06em] text-[#9A9AA0]">
                              {item.category}
                            </p>
                            <h5 className="mt-0.5 text-[17px] sm:text-[18px] font-semibold tracking-[-0.015em] text-white leading-snug">
                              {item.qualification}
                            </h5>
                          </div>
                        </div>

                        {item.duration && (
                          <span className="text-[12px] font-semibold text-[#F28A2A] whitespace-nowrap shrink-0 pt-0.5">
                            {item.duration}
                          </span>
                        )}
                      </div>

                      {/* Institution / Education Board & Optional Location / Date */}
                      {(item.institution ||
                        item.educationBoard ||
                        item.location ||
                        item.dateRange) && (
                        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#B6B6BA]">
                          {(item.institution || item.educationBoard) && (
                            <span className="font-medium text-[#E5E5E7]">
                              {item.institution ?? item.educationBoard}
                            </span>
                          )}
                          {item.location && (
                            <>
                              <span aria-hidden="true" className="text-white/25">
                                ·
                              </span>
                              <span className="inline-flex items-center gap-1 text-[#9A9AA0]">
                                <MapPin className="w-3 h-3 text-[#EE7F20]/80 shrink-0" aria-hidden="true" />
                                <span>{item.location}</span>
                              </span>
                            </>
                          )}
                          {item.dateRange && (
                            <>
                              <span aria-hidden="true" className="text-white/25">
                                ·
                              </span>
                              <span className="text-[#9A9AA0]">
                                {item.dateRange}
                              </span>
                            </>
                          )}
                        </div>
                      )}

                      {/* Description */}
                      <p className="mt-3 text-[14px] leading-[1.66] text-[#BCBCBE]">
                        {item.description}
                      </p>

                      {/* Technology Tags (if provided) */}
                      {item.technologies && item.technologies.length > 0 && (
                        <div className="mt-4 pt-3.5 border-t border-white/8 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] font-mono-tech text-[#A8A8AE]">
                          {item.technologies.map((tech, idx) => (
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
                      )}

                      {/* Expandable Learning Areas */}
                      {hasExpandableDetails && (
                        <div className="mt-4">
                          <button
                            type="button"
                            onClick={() => toggleExpanded(item.id)}
                            aria-expanded={isExpanded}
                            aria-controls={`details-${item.id}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,190,140,0.26)] bg-white/[0.03] px-3.5 py-1.5 text-[12.5px] font-semibold text-white transition-all duration-200 hover:border-[#F28A2A] hover:bg-[#EE7F20]/12 cursor-pointer"
                          >
                            <span>
                              {isExpanded ? 'Hide Details' : 'View Details'}
                            </span>
                            {isExpanded ? (
                              <ChevronUp
                                className="w-3.5 h-3.5 text-[#F28A2A]"
                                aria-hidden="true"
                              />
                            ) : (
                              <ChevronDown
                                className="w-3.5 h-3.5 text-[#F28A2A]"
                                aria-hidden="true"
                              />
                            )}
                          </button>

                          {isExpanded && (
                            <div
                              id={`details-${item.id}`}
                              className="mt-4 pt-4 border-t border-white/10"
                            >
                              <p className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#F7C69B] mb-2.5">
                                Core Learning Areas
                              </p>
                              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-[13.5px] text-[#D4D4D6]">
                                {item.learningAreas!.map((area) => (
                                  <li
                                    key={area}
                                    className="flex items-start gap-2 leading-snug"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#EE7F20] shrink-0"
                                    />
                                    <span>{area}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Optional Certificate Actions (Hidden when no real certificate is configured) */}
                      <CertificateActions
                        title={item.qualification}
                        certificate={item.certificate}
                        onPreview={setCertificatePreview}
                      />
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Column 2: Professional Experience */}
        <div data-testid="experience-timeline">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-xl bg-[#EE7F20]/12 border border-[rgba(242,138,42,0.28)] flex items-center justify-center shrink-0">
              <Briefcase className="w-4.5 h-4.5 text-[#F28A2A]" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-white">
                Professional Experience
              </h4>
              <p className="text-[12.5px] text-[#9A9AA0]">
                Hands-on internships in technical training and government administration
              </p>
            </div>
          </div>

          <div className="relative pl-7 sm:pl-8">
            <div
              aria-hidden="true"
              className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-[#F28A2A] via-[rgba(238,127,32,0.45)] to-transparent"
            />

            <ol className="space-y-6">
              {experience.map((item) => {
                const isExpanded = Boolean(expandedIds[item.id]);

                return (
                  <li key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] sm:-left-[29px] top-6 w-3 h-3 rounded-full ring-4 ring-black ${
                        item.featured
                          ? 'bg-[#F28A2A] shadow-[0_0_20px_rgba(242,138,42,0.95)]'
                          : 'bg-[#EE7F20] shadow-[0_0_16px_rgba(242,138,42,0.85)]'
                      }`}
                    />

                    <article
                      className={`eclipse-card rounded-2xl p-5 sm:p-6 ${
                        item.featured
                          ? 'border-[rgba(242,138,42,0.34)] bg-gradient-to-br from-[#16110D] via-[#0F0E0E] to-[#0B0B0B]'
                          : ''
                      }`}
                    >
                      {/* Header: Icon + Role + Duration Badge */}
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                          <div className="w-9 h-9 rounded-xl bg-[#EE7F20]/12 border border-[rgba(242,138,42,0.3)] flex items-center justify-center shrink-0 mt-0.5">
                            <ExperienceIcon icon={item.icon} />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] font-medium text-[#9A9AA0]">
                              <span>{item.employmentType}</span>
                              {item.industry && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>{item.industry}</span>
                                </>
                              )}
                              {item.featured && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[#F7C69B]">
                                    Core Career Focus
                                  </span>
                                </>
                              )}
                            </div>
                            <h5 className="mt-0.5 text-[18px] sm:text-[19px] font-semibold tracking-[-0.015em] text-white leading-snug">
                              {item.role}
                            </h5>
                          </div>
                        </div>

                        <span className="inline-flex items-center rounded-full border border-[rgba(242,138,42,0.34)] bg-[#EE7F20]/12 px-3 py-1 text-[11.5px] font-semibold text-[#F7C69B] whitespace-nowrap shrink-0">
                          {item.durationBadge}
                        </span>
                      </div>

                      {/* Organization, Department, Location */}
                      <div className="mt-3 space-y-1 text-[13px]">
                        <p className="font-medium text-[#E5E5E7]">
                          {item.organization}
                          {item.department && (
                            <span className="text-[#9A9AA0] font-normal">
                              {' '}
                              · {item.department}
                            </span>
                          )}
                        </p>
                        <p className="inline-flex items-center gap-1.5 text-[#9A9AA0]">
                          <MapPin
                            className="w-3.5 h-3.5 text-[#EE7F20]/80 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item.location}</span>
                          {item.dateRange && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{item.dateRange}</span>
                            </>
                          )}
                        </p>
                      </div>

                      {/* Professional Overview */}
                      <p className="mt-3.5 text-[14px] leading-[1.68] text-[#BCBCBE]">
                        {item.overview}
                      </p>

                      {/* Technology & Skill Tags */}
                      <div className="mt-4 pt-3.5 border-t border-white/8 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] font-mono-tech text-[#A8A8AE]">
                        {item.technologies.map((tech, idx) => (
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

                      {/* Expandable Key Roles & Responsibilities + Skills Developed */}
                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => toggleExpanded(item.id)}
                          aria-expanded={isExpanded}
                          aria-controls={`details-${item.id}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,190,140,0.28)] bg-white/[0.04] px-3.5 py-1.5 text-[12.5px] font-semibold text-white transition-all duration-200 hover:border-[#F28A2A] hover:bg-[#EE7F20]/14 cursor-pointer"
                        >
                          <span>
                            {isExpanded
                              ? 'Hide Roles & Skills'
                              : 'View Roles & Skills'}
                          </span>
                          {isExpanded ? (
                            <ChevronUp
                              className="w-3.5 h-3.5 text-[#F28A2A]"
                              aria-hidden="true"
                            />
                          ) : (
                            <ChevronDown
                              className="w-3.5 h-3.5 text-[#F28A2A]"
                              aria-hidden="true"
                            />
                          )}
                        </button>

                        {isExpanded && (
                          <div
                            id={`details-${item.id}`}
                            className="mt-4 pt-4 border-t border-white/10 space-y-5"
                          >
                            <div>
                              <p className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#F7C69B] mb-2.5">
                                Key Roles & Responsibilities
                              </p>
                              <ul className="space-y-2 text-[13.5px] leading-[1.6] text-[#D4D4D6]">
                                {item.responsibilities.map((resp) => (
                                  <li
                                    key={resp}
                                    className="flex items-start gap-2.5"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#EE7F20] shrink-0"
                                    />
                                    <span>{resp}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="pt-4 border-t border-white/8">
                              <p className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#F7C69B] mb-2.5">
                                Professional Skills Developed
                              </p>
                              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[13px] text-[#BCBCBE]">
                                {item.skillsDeveloped.map((skill) => (
                                  <li
                                    key={skill}
                                    className="flex items-start gap-2 leading-snug"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F28A2A]/75 shrink-0"
                                    />
                                    <span>{skill}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Optional Certificate Actions (Hidden when no real certificate is configured) */}
                      <CertificateActions
                        title={item.role}
                        certificate={item.certificate}
                        onPreview={setCertificatePreview}
                      />
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>

      {/* Separate Compact Subsection: Virtual Experience Programs */}
      <div
        data-testid="virtual-experience-section"
        className="mt-16 pt-12 border-t border-white/10"
      >
        <div className="mb-6">
          <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#EE7F20] mb-1.5">
            Virtual Job Simulations
          </p>
          <h4 className="text-[20px] sm:text-[23px] font-bold tracking-[-0.02em] text-white">
            Additional Professional Learning
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {virtualExperience.map((item) => (
            <article
              key={item.id}
              className="eclipse-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium">
                  <span className="inline-flex items-center gap-1.5 text-[#F7C69B]">
                    <Award
                      className="w-3.5 h-3.5 text-[#F28A2A] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.platform}</span>
                  </span>
                  <span className="text-[#9A9AA0]">{item.category}</span>
                </div>
                <h5 className="mt-2.5 text-[16.5px] sm:text-[17.5px] font-semibold tracking-[-0.015em] text-white leading-snug">
                  {item.title}
                </h5>
                <p className="mt-2.5 text-[13.5px] sm:text-[14px] leading-[1.65] text-[#BCBCBE]">
                  {item.description}
                </p>
              </div>

              <CertificateActions
                title={item.title}
                certificate={item.certificate}
                onPreview={setCertificatePreview}
              />
            </article>
          ))}
        </div>
      </div>

      <CertificatePreviewModal
        preview={certificatePreview}
        onClose={() => setCertificatePreview(null)}
      />
    </div>
  );
};

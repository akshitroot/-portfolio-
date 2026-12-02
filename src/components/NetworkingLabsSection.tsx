import React from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type LearningLabItem,
} from '../config/portfolioConfig';
import { useReveal } from '../hooks/usePortfolioHooks';
import { LearningLabIcon } from './LearningLabModal';

interface NetworkingLabsSectionProps {
  onSelectLab: (lab: LearningLabItem) => void;
  onExpandImage: (image: {
    src: string;
    alt: string;
    caption?: string;
    title: string;
  }) => void;
}

export const NetworkingLabsSection: React.FC<NetworkingLabsSectionProps> = ({
  onSelectLab,
  onExpandImage,
}) => {
  const { learningLabs } = PORTFOLIO_CONFIG;
  const labsReveal = useReveal<HTMLDivElement>();

  return (
    <div
      id="networking-hardware-labs"
      ref={labsReveal.ref}
      aria-labelledby="networking-labs-heading"
      className={`mt-24 sm:mt-28 pt-20 border-t border-[rgba(255,190,140,0.14)] reveal-block ${
        labsReveal.isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-3xl">
        <p className="text-[13px] font-semibold tracking-[0.18em] text-[#EE7F20] mb-3">
          PRACTICAL LEARNING
        </p>
        <h3
          id="networking-labs-heading"
          className="text-[28px] sm:text-[38px] lg:text-[42px] font-bold tracking-[-0.028em] leading-[1.12] text-white"
        >
          Networking & Hardware Labs
        </h3>
        <p className="mt-3.5 text-[15px] sm:text-[16px] leading-[1.68] text-[#BCBCBE]">
          Exploring the foundations of network infrastructure, connected devices, microcontroller programming and hardware security through practical learning and technical experimentation.
        </p>
      </div>

      {/* Distinct Practical Learning Grid (1-col mobile, 2-col tablet, 3-col desktop) */}
      <div
        data-testid="learning-labs-grid"
        className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {learningLabs.map((lab, index) => {
          const hasIllustration = Boolean(lab.imagePath);

          return (
            <article
              key={lab.id}
              style={{ transitionDelay: `${index * 40}ms` }}
              className={`eclipse-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between border-[rgba(242,138,42,0.18)] ${
                hasIllustration ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <div
                className={
                  hasIllustration
                    ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center'
                    : 'flex flex-col flex-1 justify-between'
                }
              >
                {/* Uploaded Topology Illustration Preview (LAB 01 only, original aspect ratio) */}
                {hasIllustration && lab.imagePath && (
                  <figure className="lg:col-span-6 lg:order-2 rounded-xl border border-[rgba(255,190,140,0.18)] bg-black/80 p-2.5 sm:p-3">
                    <button
                      type="button"
                      onClick={() =>
                        onExpandImage({
                          src: lab.imagePath!,
                          alt: lab.imageAlt ?? lab.title,
                          caption: lab.imageCaption,
                          title: lab.title,
                        })
                      }
                      aria-label={`Expand full-size preview for ${lab.title}`}
                      className="group relative block w-full overflow-hidden rounded-lg bg-[#0E0E0E] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F28A2A]"
                    >
                      <img
                        src={lab.imagePath}
                        alt={lab.imageAlt ?? lab.title}
                        loading="lazy"
                        className="block w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                      />
                      <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,190,140,0.34)] bg-black/85 px-3 py-1.5 text-[11.5px] font-medium text-[#F7C69B] backdrop-blur-md transition-colors group-hover:border-[#F28A2A] group-hover:text-white">
                        <Maximize2 className="w-3 h-3" aria-hidden="true" />
                        <span>Expand Preview</span>
                      </span>
                    </button>
                    {lab.imageCaption && (
                      <figcaption className="mt-2.5 px-1 text-[12px] leading-[1.45] text-[#9A9AA0]">
                        {lab.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                <div
                  className={
                    hasIllustration
                      ? 'lg:col-span-6 lg:order-1 flex flex-col'
                      : 'flex flex-col flex-1'
                  }
                >
                  {/* Top Header: Icon + Lab Index */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EE7F20]/10 border border-[rgba(242,138,42,0.28)] flex items-center justify-center shrink-0">
                      <LearningLabIcon icon={lab.icon} />
                    </div>
                    <span className="font-mono-tech text-[11.5px] font-medium tracking-[0.08em] text-[#EE7F20]/90 pt-1 shrink-0">
                      {lab.number}
                    </span>
                  </div>

                  {/* Category + Amber Foundational Status Indicator (Never green Live badge) */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium">
                    <span className="text-[#F7C69B]/90">{lab.category}</span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#D8B48E]">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#F28A2A] shadow-[0_0_8px_rgba(242,138,42,0.75)] shrink-0"
                      />
                      <span>{lab.status}</span>
                    </span>
                  </div>

                  {/* Lab Title */}
                  <h4
                    className={`mt-2.5 font-bold tracking-[-0.02em] text-white leading-snug ${
                      hasIllustration
                        ? 'text-[22px] sm:text-[26px]'
                        : 'text-[19px] sm:text-[20px]'
                    }`}
                  >
                    {lab.title}
                  </h4>

                  {/* Short Professional Description */}
                  <p className="mt-3 text-[14px] sm:text-[14.5px] leading-[1.66] text-[#BCBCBE]">
                    {lab.description}
                  </p>

                  {/* Compact Learning Highlights for LAB 01 horizontal balance */}
                  {hasIllustration && (
                    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[13px] text-[#D4D4D6]">
                      {lab.learningAreas.slice(0, 6).map((area) => (
                        <li key={area} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#EE7F20] shrink-0"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Tool or Hardware Highlight */}
                  {(lab.tool || lab.hardware) && (
                    <p className="mt-3.5 text-[12.5px] text-[#9A9AA0]">
                      <span>{lab.tool ? 'Tool:' : 'Hardware:'} </span>
                      <span className="text-[#F7C69B]/95 font-medium">
                        {lab.tool ?? lab.hardware}
                      </span>
                    </p>
                  )}

                  {/* Footer: Technology Tags + View Details Action */}
                  <div className="mt-auto pt-5">
                    <div className="pt-4 border-t border-white/8">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] font-mono-tech text-[#A8A8AE]">
                        {lab.technologies.map((tech, idx) => (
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

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectLab(lab)}
                          aria-label={`View Details for ${lab.title}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,190,140,0.28)] bg-white/[0.04] px-4 py-2 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#F28A2A] hover:bg-[#EE7F20]/14 cursor-pointer"
                        >
                          <span>View Details</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 text-[#F28A2A]"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Mail,
  Microchip,
  Network,
  Radar,
  Radio,
  Shield,
  Terminal,
} from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type ExpertiseCategory,
} from '../config/portfolioConfig';
import { useReveal } from '../hooks/usePortfolioHooks';
import { EducationExperienceSection } from './EducationExperienceSection';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const ExpertiseIcon: React.FC<{ icon: ExpertiseCategory['icon'] }> = ({
  icon,
}) => {
  const cls = 'w-5 h-5 text-[#F28A2A]';
  switch (icon) {
    case 'shield':
      return <Shield className={cls} aria-hidden="true" />;
    case 'network':
      return <Network className={cls} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'radar':
      return <Radar className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'microchip':
      return <Microchip className={cls} aria-hidden="true" />;
    case 'radio':
      return <Radio className={cls} aria-hidden="true" />;
  }
};

export const AboutSection: React.FC = () => {
  const { profile, expertise, socials, contact } = PORTFOLIO_CONFIG;
  const [portraitErrored, setPortraitErrored] = useState(false);

  const introReveal = useReveal<HTMLDivElement>();
  const skillsReveal = useReveal<HTMLDivElement>();

  const showRealPortrait = Boolean(profile.portraitPath) && !portraitErrored;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-black py-24 sm:py-32 overflow-hidden"
    >
      {/* Subtle warm ambient transition glow from Home eclipse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(1100px,96vw)] h-64"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 0%, rgba(238,127,32,0.16) 0%, rgba(236,122,28,0.04) 48%, rgba(0,0,0,0) 78%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,190,140,0.22)] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header */}
        <div
          ref={introReveal.ref}
          className={`reveal-block ${introReveal.isVisible ? 'is-visible' : ''}`}
        >
          <p className="text-[13px] font-semibold tracking-[0.18em] text-[#EE7F20] mb-4">
            01 / ABOUT ME
          </p>
          <div className="max-w-3xl">
            <h2
              id="about-heading"
              className="text-[34px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.08] text-white"
            >
              Beyond the Screen.
            </h2>
            <p className="mt-3 text-[18px] sm:text-[22px] font-medium tracking-[-0.015em] text-[#F7C69B]/90">
              Driven by Curiosity. Defined by Security.
            </p>
          </div>

          {/* Two-Column Portrait + Biography Split */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Portrait Frame / Bespoke A Monogram */}
            <div className="lg:col-span-5 flex flex-col lg:self-start">
              <div className="relative rounded-2xl p-[1px] bg-gradient-to-b from-[rgba(242,138,42,0.45)] via-[rgba(255,190,140,0.16)] to-[rgba(255,190,140,0.06)] shadow-[0_24px_64px_rgba(0,0,0,0.75)]">
                {/* Ambient warm rim behind frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl opacity-50 blur-2xl"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 85%, rgba(238,127,32,0.22), transparent 65%)',
                  }}
                />
                <div className="relative w-full rounded-[15px] bg-[#090909] overflow-hidden flex flex-col justify-between">
                  {showRealPortrait ? (
                    <div className="relative w-full aspect-square overflow-hidden bg-[#16171A]">
                      <img
                        src={profile.portraitPath}
                        alt="Akshit — Professional Portrait"
                        width={1254}
                        height={1254}
                        loading="eager"
                        decoding="async"
                        onError={() => setPortraitErrored(true)}
                        className="block w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    /* Sophisticated A Monogram Portrait Fallback */
                    <div className="relative flex-1 flex flex-col items-center justify-center p-10 text-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 108%, rgba(238,127,32,0.26) 0%, rgba(236,122,28,0.06) 40%, rgba(9,9,9,0) 70%)',
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute w-64 h-64 rounded-full border border-[rgba(255,190,140,0.09)]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute w-48 h-48 rounded-full border border-[rgba(242,138,42,0.22)] shadow-[inset_0_0_32px_rgba(238,127,32,0.08)]"
                      />

                      <div className="relative z-10 flex flex-col items-center">
                        <span className="text-[84px] sm:text-[96px] font-bold tracking-[-0.04em] leading-none bg-gradient-to-b from-white via-white to-[#F7C69B] bg-clip-text text-transparent select-none">
                          {PORTFOLIO_CONFIG.brand.monogram}
                        </span>
                        <div className="mt-5 h-px w-16 bg-gradient-to-r from-transparent via-[#F28A2A]/70 to-transparent" />
                        <p className="mt-4 text-[15px] font-semibold tracking-[0.04em] text-white">
                          {profile.fullName}
                        </p>
                        <p className="mt-1 text-[13px] text-[#BCBCBE]">
                          {profile.location}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Minimal glass footer caption inside frame */}
                  <div className="relative z-10 border-t border-[rgba(255,190,140,0.12)] bg-black/65 backdrop-blur-md px-5 py-3.5 flex items-center justify-between text-[12.5px] text-[#BCBCBE]">
                    <span>{profile.fullName}</span>
                    <span className="text-[#F7C69B]/90">Himachal Pradesh, IN</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Biography + Professional Profile Area */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="space-y-4 text-[15.5px] sm:text-[16px] leading-[1.72] text-[#BCBCBE]">
                {profile.biography.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'text-white/95' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Professional Profile Information Grid */}
              <dl className="mt-8 pt-7 border-t border-[rgba(255,190,140,0.14)] grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {profile.details.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <dt className="text-[12px] font-medium tracking-[0.08em] text-[#9A9AA0]">
                      {item.label}
                    </dt>
                    <dd className="text-[14.5px] font-medium text-white leading-snug">
                      {item.label === 'Email' ? (
                        <a
                          href={`mailto:${contact.email}`}
                          className="inline-flex items-center gap-1.5 text-white hover:text-[#F7C69B] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#EE7F20]" aria-hidden="true" />
                          <span>{item.value}</span>
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Compact Professional Profile Action Buttons */}
              <div className="mt-7 pt-6 border-t border-white/8 flex flex-wrap items-center gap-3">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,190,140,0.26)] bg-white/[0.04] px-5 py-2.5 text-[14px] font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F28A2A] hover:bg-[#EE7F20]/14"
                >
                  <GitHubIcon className="w-4 h-4 text-white" />
                  <span>Explore My GitHub</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F28A2A]" aria-hidden="true" />
                </a>

                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-5 py-2.5 text-[14px] font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F28A2A] hover:bg-[#EE7F20]/10"
                >
                  <LinkedInIcon className="w-4 h-4 text-white" />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F28A2A]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Expertise — Dark-Glass Skill Cards */}
        <div
          ref={skillsReveal.ref}
          className={`mt-24 sm:mt-28 reveal-block ${
            skillsReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h3 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.025em] text-white">
                Technical Expertise
              </h3>
              <p className="mt-2 text-[15px] text-[#BCBCBE] max-w-2xl">
                Core cybersecurity disciplines, operating systems, software development, and foundational knowledge in networking, IoT, embedded systems and hardware security.
              </p>
            </div>
          </div>

          <div data-testid="expertise-grid" className="space-y-5">
            {/* Core Technical Expertise Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {expertise
                .filter((card) => !card.skillLevel)
                .map((card, index) => (
                  <article
                    key={card.id}
                    style={{ transitionDelay: `${index * 45}ms` }}
                    className="eclipse-card rounded-2xl p-6 sm:p-7 flex flex-col"
                  >
                    <div className="flex items-start gap-3.5 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#EE7F20]/10 border border-[rgba(242,138,42,0.25)] flex items-center justify-center shrink-0">
                        <ExpertiseIcon icon={card.icon} />
                      </div>
                      <h4 className="text-[17px] font-semibold tracking-[-0.015em] text-white leading-snug pt-1.5">
                        {card.title}
                      </h4>
                    </div>

                    <ul className="space-y-2 text-[14px] text-[#BCBCBE]">
                      {card.items.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-start gap-2.5 leading-snug"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-[#EE7F20]/80 shrink-0"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
            </div>

            {/* Foundational Networking, IoT & Hardware Security Cards — Balanced 3-Column Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {expertise
                .filter((card) => Boolean(card.skillLevel))
                .map((card, index) => (
                  <article
                    key={card.id}
                    style={{ transitionDelay: `${(index + 5) * 45}ms` }}
                    className="eclipse-card rounded-2xl p-6 sm:p-7 flex flex-col"
                  >
                    <div className="flex items-start gap-3.5 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#EE7F20]/10 border border-[rgba(242,138,42,0.25)] flex items-center justify-center shrink-0">
                        <ExpertiseIcon icon={card.icon} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-[17px] font-semibold tracking-[-0.015em] text-white leading-snug">
                          {card.title}
                        </h4>
                        {card.skillLevel && (
                          <p className="mt-1 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#F7C69B]/90">
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-[#F28A2A] shrink-0"
                            />
                            <span>{card.skillLevel}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {card.description && (
                      <p className="mb-4 text-[13.5px] leading-[1.6] text-[#A8A8AE]">
                        {card.description}
                      </p>
                    )}

                    <ul className="space-y-2 text-[14px] text-[#BCBCBE]">
                      {card.items.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-start gap-2.5 leading-snug"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-[#EE7F20]/80 shrink-0"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>

                    {card.subGroup && (
                      <div className="mt-auto pt-4">
                        <div className="pt-3.5 border-t border-white/8">
                          <p className="text-[11.5px] font-semibold tracking-[0.1em] uppercase text-[#F7C69B]/85 mb-2">
                            {card.subGroup.label}
                          </p>
                          <p className="text-[13px] font-mono-tech leading-relaxed text-[#D4D4D6]">
                            {card.subGroup.items.join(' · ')}
                          </p>
                        </div>
                      </div>
                    )}
                  </article>
                ))}
            </div>
          </div>
        </div>

        {/* Education & Professional Experience Subsection */}
        <EducationExperienceSection />
      </div>
    </section>
  );
};

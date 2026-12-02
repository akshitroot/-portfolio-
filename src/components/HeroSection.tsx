import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Box,
  Bug,
  CircuitBoard,
  Code2,
  Cpu,
  GitBranch,
  Globe,
  Lock,
  Microchip,
  Network,
  Radar,
  Radio,
  Shield,
  Terminal,
  Waves,
  Wifi,
} from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type MarqueeSkill,
} from '../config/portfolioConfig';
import { usePrefersReducedMotion } from '../hooks/usePortfolioHooks';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface HeroSectionProps {
  onOpenResumeModal: () => void;
  onDownloadResume: () => void;
  resumeDownloadNotice: string | null;
}

const SkillIcon: React.FC<{ icon: MarqueeSkill['icon'] }> = ({ icon }) => {
  const cls = 'w-4 h-4 text-[#F7C69B]/85 shrink-0';
  switch (icon) {
    case 'python':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'linux':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'kali':
      return <Shield className={cls} aria-hidden="true" />;
    case 'parrot':
      return <Lock className={cls} aria-hidden="true" />;
    case 'nmap':
      return <Radar className={cls} aria-hidden="true" />;
    case 'burp':
      return <Bug className={cls} aria-hidden="true" />;
    case 'wireshark':
      return <Waves className={cls} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={cls} aria-hidden="true" />;
    case 'docker':
      return <Box className={cls} aria-hidden="true" />;
    case 'networking':
    case 'packet-tracer':
      return <Network className={cls} aria-hidden="true" />;
    case 'arduino':
      return <Microchip className={cls} aria-hidden="true" />;
    case 'esp8266':
    case 'esp32':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'iot':
      return <Wifi className={cls} aria-hidden="true" />;
    case 'rfid':
      return <Radio className={cls} aria-hidden="true" />;
    case 'embedded':
      return <CircuitBoard className={cls} aria-hidden="true" />;
    case 'cybersecurity':
      return <Globe className={cls} aria-hidden="true" />;
    case 'ethical':
      return <Shield className={cls} aria-hidden="true" />;
  }
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenResumeModal,
  onDownloadResume,
  resumeDownloadNotice,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  // Pause eclipse video when Home section leaves viewport for performance
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video || reducedMotion || videoFailed) return;

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise.catch(() => {
                // Autoplay blocked; static eclipse image remains cleanly visible
              });
            }
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [reducedMotion, videoFailed]);

  const { profile, eclipseAssets, marqueeSkills, socials } = PORTFOLIO_CONFIG;

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label={`Home — ${profile.fullName} Introduction`}
      className="relative w-full min-h-[100dvh] md:h-[100dvh] md:min-h-[680px] bg-black overflow-hidden flex flex-col justify-between"
    >
      {/* Clipped Background Eclipse Layer — Exact Supplied Eclipsio Assets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black select-none"
      >
        {/* Static fallback eclipse image (1448 x 1086) */}
        {!imageFailed && (
          <img
            src={eclipseAssets.imageUrl}
            alt=""
            width={eclipseAssets.imageWidth}
            height={eclipseAssets.imageHeight}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            style={{
              height: 'var(--eclipse-h)',
              width: 'auto',
              aspectRatio: '1448 / 1086',
            }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 max-w-none object-cover object-bottom"
          />
        )}

        {/* Mirror-padded animated eclipse video (exact same rendered height, aspect-ratio 1930/1086) */}
        {!reducedMotion && !videoFailed && (
          <video
            ref={videoRef}
            src={eclipseAssets.videoUrl}
            poster={eclipseAssets.imageUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            onPlaying={() => setVideoPlaying(true)}
            onError={() => setVideoFailed(true)}
            style={{
              height: 'var(--eclipse-h)',
              width: 'auto',
              aspectRatio: '1930 / 1086',
            }}
            className={`absolute bottom-0 left-1/2 -translate-x-1/2 max-w-none object-cover object-bottom transition-opacity duration-1000 ease-out ${
              videoPlaying ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Top sky guarantee, soft mid-text readability scrim & bottom transition vignette */}
        <div
          className="absolute inset-x-0 top-0 h-[58%]"
          style={{
            background:
              'linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.86) 54%, rgba(0,0,0,0.35) 80%, rgba(0,0,0,0) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.88) 85%, #000000 100%)',
          }}
        />
      </div>

      {/* Main Hero Content Stack — Positioned cleanly in pure black upper sky above eclipse rim */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-start text-center px-5 sm:px-8 pt-[84px] sm:pt-[clamp(80px,calc(102*var(--u)),114px)] pb-4 max-w-[1160px] mx-auto w-full">
        {/* Warm-Glass Illuminated Hero Badge */}
        <div className="anim-hero-badge inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 sm:px-5 sm:py-2 eclipse-badge mb-[clamp(12px,calc(18*var(--u)),20px)]">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#F7C69B] shadow-[0_0_10px_2px_rgba(247,198,155,0.9),0_0_18px_rgba(238,127,32,0.8)] shrink-0"
          />
          <span className="text-[12px] sm:text-[13.5px] font-medium tracking-[0.015em] text-[#F7E5D4] whitespace-nowrap">
            {profile.heroBadge}
          </span>
        </div>

        {/* Two-Line Centered Dominant Headline */}
        <h1 className="hero-headline text-white max-w-[1040px]">
          <span className="block anim-hero-line-1">
            {profile.heroLine1}
          </span>
          <span className="block anim-hero-line-2 mt-1">
            <span className="bg-gradient-to-b from-white via-white to-[#F7C69B] bg-clip-text text-transparent">
              Securing the Digital{' '}
            </span>
            <span className="bg-gradient-to-r from-[#F7C69B] via-[#F28A2A] to-[#EC7A1C] bg-clip-text text-transparent">
              Future.
            </span>
          </span>
        </h1>

        {/* Professional Role Line */}
        <p className="anim-hero-role mt-[clamp(10px,calc(16*var(--u)),18px)] text-[13.5px] sm:text-[16px] lg:text-[clamp(15px,calc(18*var(--u)),18.5px)] font-medium tracking-[0.01em] text-[#F7C69B] drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
          {profile.roleLine}
        </p>

        {/* Hero Description */}
        <p className="anim-hero-desc mt-[clamp(8px,calc(10*var(--u)),12px)] max-w-[640px] text-[13.5px] sm:text-[15.5px] lg:text-[clamp(14px,calc(16*var(--u)),16.5px)] leading-[1.6] text-[#D2D2D6] drop-shadow-[0_2px_16px_rgba(0,0,0,0.98)]">
          {profile.heroDescription}
        </p>

        {/* Primary Resume CTA Buttons */}
        <div className="mt-[clamp(16px,calc(22*var(--u)),24px)] flex flex-col min-[360px]:flex-row items-center justify-center gap-3 sm:gap-4 w-full min-[360px]:w-auto">
          <button
            type="button"
            onClick={onDownloadResume}
            className="anim-hero-cta-1 btn-eclipse-primary inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 sm:px-7 sm:py-3 text-[13.5px] sm:text-[15px] font-semibold text-white whitespace-nowrap shrink-0 w-full min-[360px]:w-auto cursor-pointer"
          >
            <ArrowDown className="w-4 h-4 stroke-[2.3]" aria-hidden="true" />
            <span>Download Resume</span>
          </button>

          <button
            type="button"
            onClick={onOpenResumeModal}
            className="anim-hero-cta-2 btn-eclipse-secondary inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 sm:px-7 sm:py-3 text-[13.5px] sm:text-[15px] font-semibold text-white whitespace-nowrap shrink-0 w-full min-[360px]:w-auto cursor-pointer"
          >
            <span>View Resume</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.1] text-[#F28A2A]" aria-hidden="true" />
          </button>
        </div>

        {/* Social Profile Buttons (GitHub & LinkedIn) directly below Resume CTAs */}
        <div className="anim-hero-cta-2 mt-3 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/18 bg-black/68 px-4 py-2 text-[13px] sm:text-[13.5px] font-medium text-white backdrop-blur-md whitespace-nowrap shrink-0 transition-all duration-250 ease-out hover:-translate-y-0.5 hover:border-[#EE7F20]/70 hover:bg-black/82 hover:shadow-[0_8px_24px_rgba(0,0,0,0.6),0_0_20px_rgba(238,127,32,0.24)]"
          >
            <GitHubIcon className="w-3.5 h-3.5 text-white shrink-0" />
            <span>GitHub</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 text-[#BCBCBE] shrink-0"
              aria-hidden="true"
            />
          </a>

          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/18 bg-black/68 px-4 py-2 text-[13px] sm:text-[13.5px] font-medium text-white backdrop-blur-md whitespace-nowrap shrink-0 transition-all duration-250 ease-out hover:-translate-y-0.5 hover:border-[#EE7F20]/70 hover:bg-black/82 hover:shadow-[0_8px_24px_rgba(0,0,0,0.6),0_0_20px_rgba(238,127,32,0.24)]"
          >
            <LinkedInIcon className="w-3.5 h-3.5 text-white shrink-0" />
            <span>LinkedIn</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 text-[#BCBCBE] shrink-0"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Friendly inline notice if Download Resume is clicked before resume.pdf is uploaded */}
        {resumeDownloadNotice && (
          <p
            role="status"
            aria-live="polite"
            className="mt-2.5 max-w-md rounded-xl border border-[rgba(255,190,140,0.22)] bg-black/82 px-4 py-2 text-[12.5px] text-[#F7C69B] backdrop-blur-md"
          >
            {resumeDownloadNotice}
          </p>
        )}
      </div>

      {/* Bottom Glass Technical Skills Marquee Strip (over dark eclipse core) */}
      <div className="relative z-10 w-full px-4 sm:px-8 pb-[clamp(20px,calc(44*var(--u)),46px)] flex justify-center anim-hero-marquee">
        <div
          aria-label="Technical skills and cybersecurity tools"
          className="eclipse-marquee-strip flex items-center"
        >
          <div className="eclipse-marquee-mask w-full overflow-hidden">
            <div className="eclipse-marquee-track items-center">
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex items-center shrink-0"
                >
                  {marqueeSkills.map((skill) => (
                    <div
                      key={`${dupIndex}-${skill.id}`}
                      className="inline-flex items-center gap-2.5 px-5 sm:px-6 whitespace-nowrap shrink-0 text-white/90"
                    >
                      <SkillIcon icon={skill.icon} />
                      <span className="font-poppins text-[13px] sm:text-[14.5px] font-semibold tracking-[0.01em] text-white/92">
                        {skill.label}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

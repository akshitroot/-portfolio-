import React, { useMemo } from 'react';
import { ArrowUp, Instagram, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { getConfiguredSocialLinks } from '../utils/portfolioLogic';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const FooterSocialIcon: React.FC<{
  id: 'github' | 'linkedin' | 'email' | 'instagram';
}> = ({ id }) => {
  const cls = 'w-4 h-4';
  switch (id) {
    case 'github':
      return <GitHubIcon className={cls} />;
    case 'linkedin':
      return <LinkedInIcon className={cls} />;
    case 'email':
      return <Mail className={cls} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className={cls} aria-hidden="true" />;
  }
};

export const Footer: React.FC = () => {
  const { brand, profile, socials, contact } = PORTFOLIO_CONFIG;
  const currentYear = new Date().getFullYear();

  const configuredSocials = useMemo(
    () => getConfiguredSocialLinks(socials, contact.email),
    [socials, contact.email],
  );

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <footer className="relative bg-[#050505] border-t border-[rgba(255,190,140,0.14)] overflow-hidden">
      {/* Subtle orange horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(920px,95vw)] h-32"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 0%, rgba(238,127,32,0.18) 0%, rgba(236,122,28,0.04) 55%, rgba(0,0,0,0) 80%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 py-12 sm:py-14">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Left: Brand & Tagline */}
          <div>
            <a
              href="#home"
              className="text-[18px] font-bold tracking-[-0.02em] text-white"
            >
              {brand.wordmarkLeft}
              {brand.wordmarkRight && (
                <>
                  <span className="text-[#EE7F20]">.</span>
                  {brand.wordmarkRight}
                </>
              )}
            </a>
            <p className="mt-1.5 text-[13.5px] text-[#9A9AA0]">
              {brand.footerTagline}
            </p>
          </div>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 sm:gap-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[14px] font-medium text-[#BCBCBE] transition-colors hover:text-white whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Social Icons (when configured) + Back to Top */}
          <div className="flex items-center gap-3">
            {configuredSocials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/12 bg-black/70 text-[#BCBCBE] transition-colors hover:border-[#F28A2A] hover:text-white"
              >
                <FooterSocialIcon id={social.id} />
              </a>
            ))}

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,190,140,0.22)] bg-black/75 px-4 py-2 text-[13.5px] font-medium text-white whitespace-nowrap transition-colors hover:border-[#F28A2A] hover:bg-[#EE7F20]/10 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#F28A2A]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[13px] text-[#8E8E93]">
          <p>
            &copy; {currentYear} {profile.fullName}. All rights reserved.
          </p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  );
};

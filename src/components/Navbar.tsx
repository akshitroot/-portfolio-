import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import type { SectionId } from '../hooks/usePortfolioHooks';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  activeSection: SectionId;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarErrored, setAvatarErrored] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavigate = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: SectionId,
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 anim-hero-nav transition-all duration-300 ${
        scrolled
          ? 'bg-black/78 backdrop-blur-xl border-b border-[rgba(255,190,140,0.12)] py-3.5'
          : 'bg-transparent py-4 md:py-[clamp(18px,calc(34*var(--u)),34px)]'
      }`}
    >
      <div className="mx-auto flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-8 px-5 sm:px-8 md:px-[clamp(24px,calc(68*var(--u)),68px)] max-w-[1448px]">
        {/* Zone 1: Profile Photo Logo + Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavigate(e, 'home')}
          className="inline-flex items-center gap-3 text-white whitespace-nowrap shrink-0 justify-self-start group focus-visible:rounded-full"
          aria-label={`${PORTFOLIO_CONFIG.profile.fullName} — Back to Home`}
        >
          {!avatarErrored ? (
            <span className="relative inline-flex items-center justify-center w-9 h-9 md:w-[42px] md:h-[42px] rounded-full p-[1.5px] bg-gradient-to-b from-[rgba(242,138,42,0.72)] to-[rgba(255,190,140,0.22)] shadow-[0_0_12px_rgba(238,127,32,0.18)] transition-all duration-200 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(238,127,32,0.45)] shrink-0">
              <img
                src={PORTFOLIO_CONFIG.profile.portraitPath}
                alt="Akshit — Professional Portrait"
                width={42}
                height={42}
                decoding="async"
                onError={() => setAvatarErrored(true)}
                className="w-full h-full rounded-full object-cover object-[50%_22%] bg-[#0A0A0A]"
              />
            </span>
          ) : (
            <BrandMark className="w-8 h-8 transition-transform duration-200 group-hover:scale-105" />
          )}
          <span className="text-[16px] font-semibold tracking-[-0.02em]">
            {PORTFOLIO_CONFIG.brand.wordmarkLeft}
            {PORTFOLIO_CONFIG.brand.wordmarkRight && (
              <>
                <span className="text-[#EE7F20]">.</span>
                {PORTFOLIO_CONFIG.brand.wordmarkRight}
              </>
            )}
          </span>
        </a>

        {/* Zone 2: Center Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center justify-self-center gap-8 lg:gap-10"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavigate(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-[16px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#BCBCBE] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#F28A2A] to-[#EC7A1C] transition-all duration-300 ${
                    isActive
                      ? 'opacity-100 scale-x-100'
                      : 'opacity-0 scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Mobile Toggle (Desktop spacer keeps center nav balanced) */}
        <div className="flex items-center justify-end justify-self-end shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[rgba(255,190,140,0.2)] bg-black/70 text-white backdrop-blur-md transition-colors hover:border-[#EE7F20]/60"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        id="mobile-navigation-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          mobileMenuOpen
            ? 'max-h-[360px] opacity-100 border-b border-[rgba(255,190,140,0.16)] bg-black/95 backdrop-blur-2xl'
            : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="px-6 pt-3 pb-6 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavigate(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center justify-between py-3 px-3 rounded-xl text-[16px] font-semibold transition-colors ${
                  isActive
                    ? 'text-white bg-[#EE7F20]/12'
                    : 'text-[#BCBCBE] hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="text-xs font-medium text-[#F28A2A]">
                    Active
                  </span>
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

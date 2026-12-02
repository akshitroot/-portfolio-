import React, { useEffect, useRef } from 'react';
import {
  Cpu,
  Maximize2,
  Microchip,
  Network,
  Radio,
  Usb,
  Wifi,
  X,
} from 'lucide-react';
import type {
  LearningLabIconId,
  LearningLabItem,
} from '../config/portfolioConfig';

interface LearningLabModalProps {
  lab: LearningLabItem | null;
  onClose: () => void;
  onExpandImage: (image: { src: string; alt: string; caption?: string; title: string }) => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const LearningLabIcon: React.FC<{
  icon: LearningLabIconId;
  className?: string;
}> = ({ icon, className = 'w-5 h-5 text-[#F28A2A]' }) => {
  switch (icon) {
    case 'packet-tracer':
      return <Network className={className} aria-hidden="true" />;
    case 'arduino':
      return <Microchip className={className} aria-hidden="true" />;
    case 'esp':
      return <Cpu className={className} aria-hidden="true" />;
    case 'rfid':
      return <Radio className={className} aria-hidden="true" />;
    case 'wireless-nic':
      return <Wifi className={className} aria-hidden="true" />;
    case 'hid':
      return <Usb className={className} aria-hidden="true" />;
  }
};

export const LearningLabModal: React.FC<LearningLabModalProps> = ({
  lab,
  onClose,
  onExpandImage,
}) => {
  const modalCardRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!lab) return;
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
  }, [lab, onClose]);

  if (!lab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lab-modal-title"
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
                {lab.number}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#F7C69B]">
                <LearningLabIcon icon={lab.icon} className="w-3.5 h-3.5 text-[#F28A2A] shrink-0" />
                <span>{lab.category}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#F7C69B]">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#F28A2A] shadow-[0_0_8px_rgba(242,138,42,0.7)] shrink-0"
                />
                <span>{lab.status}</span>
              </span>
            </div>
            <h3
              id="lab-modal-title"
              className="mt-1.5 text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] text-white leading-snug"
            >
              {lab.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close lab details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] text-[#BCBCBE] transition-colors hover:border-[#F28A2A] hover:text-white shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Uploaded Topology Illustration for LAB 01 — preserved original aspect ratio */}
          {lab.imagePath && (
            <figure className="rounded-xl border border-[rgba(255,190,140,0.18)] bg-[#0A0A0A] p-3 sm:p-4">
              <div className="relative overflow-hidden rounded-lg bg-[#111111]">
                <img
                  src={lab.imagePath}
                  alt={lab.imageAlt ?? lab.title}
                  className="block w-full h-auto object-contain"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                {lab.imageCaption && (
                  <figcaption className="text-[12.5px] leading-relaxed text-[#9A9AA0] max-w-xl">
                    {lab.imageCaption}
                  </figcaption>
                )}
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(242,138,42,0.35)] bg-[#EE7F20]/10 px-3.5 py-1.5 text-[12.5px] font-medium text-[#F7C69B] transition-colors hover:border-[#F28A2A] hover:bg-[#EE7F20]/20 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View Full Size</span>
                </button>
              </div>
            </figure>
          )}

          {/* Overview */}
          <div>
            <h4 className="text-[13px] font-semibold tracking-[0.12em] text-[#EE7F20] mb-2">
              PRACTICAL LEARNING OVERVIEW
            </h4>
            <p className="text-[15px] leading-[1.72] text-[#D4D4D6]">
              {lab.overview}
            </p>
          </div>

          {/* Learning Scope & Tool/Hardware Context */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-white/10">
            <div>
              <h4 className="text-[13px] font-semibold tracking-[0.12em] text-[#F7C69B] mb-2">
                Learning Scope
              </h4>
              <p className="text-[14.5px] leading-[1.68] text-[#BCBCBE]">
                {lab.scopeNote}
              </p>
            </div>
            <div className="space-y-3.5">
              <div>
                <h4 className="text-[13px] font-semibold tracking-[0.12em] text-[#9A9AA0] mb-1.5">
                  Learning Status
                </h4>
                <p className="inline-flex items-center gap-2 text-[14.5px] font-medium text-[#F7C69B]">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#F28A2A] shadow-[0_0_8px_rgba(242,138,42,0.75)] shrink-0"
                  />
                  <span>{lab.status}</span>
                </p>
              </div>
              {lab.tool && (
                <div>
                  <h4 className="text-[13px] font-semibold tracking-[0.12em] text-[#9A9AA0] mb-1">
                    Primary Tool
                  </h4>
                  <p className="text-[14.5px] text-white/95">{lab.tool}</p>
                </div>
              )}
              {lab.hardware && (
                <div>
                  <h4 className="text-[13px] font-semibold tracking-[0.12em] text-[#9A9AA0] mb-1">
                    Hardware Explored
                  </h4>
                  <p className="text-[14.5px] text-white/95">{lab.hardware}</p>
                </div>
              )}
            </div>
          </div>

          {/* Learning Areas */}
          <div className="pt-5 border-t border-white/10">
            <h4 className="text-[13px] font-semibold tracking-[0.12em] text-[#F7C69B] mb-3">
              Key Learning Areas
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[14.5px] text-[#D4D4D6]">
              {lab.learningAreas.map((area) => (
                <li key={area} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#EE7F20] shrink-0"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Tags */}
          <div className="pt-5 border-t border-white/10">
            <h4 className="text-[13px] font-semibold tracking-[0.12em] text-[#9A9AA0] mb-2">
              Technologies & Concepts
            </h4>
            <p className="text-[14px] font-mono-tech text-white/90 leading-relaxed">
              {lab.technologies.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface TopologyLightboxModalProps {
  image: { src: string; alt: string; caption?: string; title: string } | null;
  onClose: () => void;
}

export const TopologyLightboxModal: React.FC<TopologyLightboxModalProps> = ({
  image,
  onClose,
}) => {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!image) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-image-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-lg"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-5xl max-h-[92dvh] flex flex-col rounded-2xl border border-[rgba(242,138,42,0.32)] bg-[#080808] shadow-[0_32px_100px_rgba(0,0,0,0.95)] overflow-hidden">
        <div className="flex items-center justify-between gap-4 border-b border-[rgba(255,190,140,0.14)] px-5 py-4 sm:px-6">
          <div>
            <p className="text-[11.5px] font-mono-tech tracking-[0.14em] text-[#EE7F20]">
              FULL-SIZE ILLUSTRATION PREVIEW
            </p>
            <h3
              id="lightbox-image-title"
              className="mt-0.5 text-[16px] sm:text-[18px] font-semibold text-white"
            >
              {image.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close full-size preview"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] text-[#BCBCBE] transition-colors hover:border-[#F28A2A] hover:text-white shrink-0 cursor-pointer"
          >
            <X className="w-4.5 h-4.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center bg-black">
          <img
            src={image.src}
            alt={image.alt}
            className="block max-w-full max-h-[72dvh] w-auto h-auto object-contain rounded-lg"
          />
        </div>

        {image.caption && (
          <div className="border-t border-[rgba(255,190,140,0.12)] bg-[#0A0A0A] px-5 py-3.5 sm:px-6 text-[13px] text-[#BCBCBE]">
            {image.caption}
          </div>
        )}
      </div>
    </div>
  );
};

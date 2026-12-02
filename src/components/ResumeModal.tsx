import React, { useEffect, useRef } from 'react';
import { ArrowDown, ExternalLink, FileText, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

interface ResumeModalProps {
  isOpen: boolean;
  resumeStatus: 'checking' | 'available' | 'unavailable';
  onClose: () => void;
  onDownload: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  resumeStatus,
  onClose,
  onDownload,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { resumePath, resumeDownloadFilename } = PORTFOLIO_CONFIG.profile;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/82 backdrop-blur-md"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[90dvh] flex flex-col rounded-2xl border border-[rgba(255,190,140,0.22)] bg-[#0B0B0B]/95 shadow-[0_32px_90px_rgba(0,0,0,0.88)] backdrop-blur-2xl overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(255,190,140,0.12)] px-6 py-4 sm:px-7">
          <div>
            <h3
              id="resume-modal-title"
              className="text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-white"
            >
              Resume Preview
            </h3>
            <p className="text-[13px] text-[#9A9AA0] mt-0.5">
              {resumeDownloadFilename}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {resumeStatus === 'available' && (
              <>
                <a
                  href={resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[13.5px] font-medium text-white whitespace-nowrap transition-colors hover:border-[#F28A2A]"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#F28A2A]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onDownload}
                  className="btn-eclipse-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13.5px] font-semibold text-white whitespace-nowrap cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download</span>
                </button>
              </>
            )}

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] text-[#BCBCBE] transition-colors hover:border-[#F28A2A] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          {resumeStatus === 'checking' && (
            <div className="py-20 text-center text-[#BCBCBE] text-[15px]">
              Checking resume availability…
            </div>
          )}

          {resumeStatus === 'available' &&
            (/\.(png|jpe?g|webp|jfif)$/i.test(resumePath) ? (
              <div className="w-full max-h-[70dvh] overflow-y-auto rounded-xl border border-white/10 bg-[#050505] p-3 sm:p-5">
                <img
                  src={resumePath}
                  alt={`${PORTFOLIO_CONFIG.profile.fullName} Resume`}
                  className="block mx-auto w-full max-w-[720px] h-auto rounded-lg shadow-[0_18px_48px_rgba(0,0,0,0.75)]"
                />
              </div>
            ) : (
              <div className="w-full h-[64dvh] min-h-[420px] rounded-xl overflow-hidden border border-white/10 bg-black">
                <iframe
                  src={resumePath}
                  title={`${PORTFOLIO_CONFIG.profile.fullName} Resume PDF Preview`}
                  className="w-full h-full border-0"
                />
              </div>
            ))}

          {resumeStatus === 'unavailable' && (
            <div className="mx-auto max-w-xl py-10 sm:py-14 text-center">
              <div className="mx-auto mb-5 w-14 h-14 rounded-2xl border border-[rgba(242,138,42,0.3)] bg-[#EE7F20]/10 flex items-center justify-center">
                <FileText className="w-6 h-6 text-[#F28A2A]" aria-hidden="true" />
              </div>
              <h4 className="text-[20px] font-semibold text-white">
                Resume PDF Not Uploaded Yet
              </h4>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#BCBCBE]">
                {PORTFOLIO_CONFIG.profile.fullName}&apos;s resume document is not currently available for direct preview or download. Please use the Contact section to request a copy directly.
              </p>
              <p className="mt-4 text-[13px] font-mono-tech text-[#9A9AA0]">
                Site owner setup: place your PDF at public/assets/resume.pdf
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#contact"
                  onClick={onClose}
                  className="btn-eclipse-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[14.5px] font-semibold text-white"
                >
                  <span>Request via Contact</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-2.5 text-[14px] font-medium text-[#BCBCBE] hover:text-white hover:border-white/30 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

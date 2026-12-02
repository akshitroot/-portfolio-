import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import {
  LearningLabModal,
  TopologyLightboxModal,
} from './components/LearningLabModal';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import {
  PORTFOLIO_CONFIG,
  type LearningLabItem,
  type ProjectItem,
} from './config/portfolioConfig';
import {
  useActiveSection,
  type SectionId,
} from './hooks/usePortfolioHooks';
import { checkAssetAvailable } from './utils/assetProbe';

const SECTION_IDS: SectionId[] = ['home', 'about', 'projects', 'contact'];

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [selectedLab, setSelectedLab] = useState<LearningLabItem | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption?: string;
    title: string;
  } | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [resumeStatus, setResumeStatus] = useState<
    'checking' | 'available' | 'unavailable'
  >('checking');
  const [resumeDownloadNotice, setResumeDownloadNotice] = useState<
    string | null
  >(null);

  const probeResume = useCallback(async () => {
    const available = await checkAssetAvailable(
      PORTFOLIO_CONFIG.profile.resumePath,
      ['application/pdf', 'image/'],
    );
    setResumeStatus(available ? 'available' : 'unavailable');
    return available;
  }, []);

  useEffect(() => {
    probeResume();
  }, [probeResume]);

  const handleDownloadResume = useCallback(async () => {
    const available =
      resumeStatus === 'checking'
        ? await probeResume()
        : resumeStatus === 'available';

    if (!available) {
      setResumeDownloadNotice(
        'Resume PDF is not uploaded yet. You can request a copy via the Contact section.',
      );
      return;
    }

    setResumeDownloadNotice(null);
    const link = document.createElement('a');
    link.href = PORTFOLIO_CONFIG.profile.resumePath;
    link.download = PORTFOLIO_CONFIG.profile.resumeDownloadFilename;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [probeResume, resumeStatus]);

  const handleOpenResumeModal = useCallback(() => {
    setResumeDownloadNotice(null);
    setResumeModalOpen(true);
    if (resumeStatus === 'checking') {
      probeResume();
    }
  }, [probeResume, resumeStatus]);

  return (
    <div className="min-h-screen bg-black text-white">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#EE7F20] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection
          onOpenResumeModal={handleOpenResumeModal}
          onDownloadResume={handleDownloadResume}
          resumeDownloadNotice={resumeDownloadNotice}
        />
        <AboutSection />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          onSelectLab={setSelectedLab}
          onExpandImage={setLightboxImage}
        />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <LearningLabModal
        lab={selectedLab}
        onClose={() => setSelectedLab(null)}
        onExpandImage={setLightboxImage}
      />

      <TopologyLightboxModal
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />

      <ResumeModal
        isOpen={resumeModalOpen}
        resumeStatus={resumeStatus}
        onClose={() => setResumeModalOpen(false)}
        onDownload={handleDownloadResume}
      />
    </div>
  );
}

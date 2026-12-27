import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGithub,
  FiExternalLink,
  FiArrowRight,
  FiX,
  FiCheckCircle,
  FiImage,
  FiPlayCircle,
  FiCompass,
  FiGitBranch,
} from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import DepthCarousel from '../ui/DepthCarousel';
import FolderFloat from '../ui/FolderFloat';
import ProjectArchitectureExplorer from '../projects/ProjectArchitectureExplorer';
import { projects } from '../../data/projects';
import { PROJECT_ARCHITECTURES } from '../../data/projectArchitectures';

const FOLDER_THEMES = {
  1: { back: '#312e81', front: '#4f46e5' }, // Friday — Indigo
  2: { back: '#1e3a8a', front: '#2563eb' }, // Taskora — Sapphire
  3: { back: '#0c4a6e', front: '#0284c7' }, // Smart Rank — Ocean
};

// Case Study & Interactive Media Modal (supports deep-jumping to Video or Screenshots)
const CaseStudyPanel = ({ project, initialSection = null, onClose, onOpenArchitecture }) => {
  const modalBodyRef = useRef(null);
  const videoRef = useRef(null);
  const screenshotsRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose]);

  useEffect(() => {
    if (!initialSection) return;
    const timer = setTimeout(() => {
      if (initialSection === 'video' && videoRef.current) {
        videoRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (initialSection === 'screenshots' && screenshotsRef.current) {
        screenshotsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 220);
    return () => clearTimeout(timer);
  }, [initialSection, project]);

  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      {/* Airy frosted backdrop */}
      <div className="absolute inset-0 bg-slate-900/35 backdrop-blur-md" />

      {/* Modal Dialog */}
      <motion.div
        ref={modalBodyRef}
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto z-[210] p-6 sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-label={`Case study: ${project.title}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dismiss Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors flex items-center justify-center z-20"
          aria-label="Close dialog"
        >
          <FiX size={16} />
        </button>

        {/* Modal Header */}
        <div className="mb-6 pr-10">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="text-accent font-mono text-[11px] font-semibold uppercase tracking-wider">
              {project.category}
            </span>
            <span className="text-slate-300 font-mono text-[11px]">•</span>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-mono font-medium">
              {project.status}
            </span>
            <span className="text-slate-300 font-mono text-[11px]">•</span>
            <span className="text-slate-500 font-mono text-[11px]">
              {project.timeline}
            </span>
          </div>

          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 leading-tight mb-2">
            {project.title}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Problem & Solution Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="rounded-2xl p-5 border border-slate-200/90 bg-slate-50">
            <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 font-mono block mb-1.5">
              The Problem
            </span>
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div className="rounded-2xl p-5 border border-blue-200/80 bg-blue-50/50">
            <span className="text-[10px] uppercase tracking-wider font-bold text-accent font-mono block mb-1.5">
              The Solution
            </span>
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Architectural Narrative */}
        <div className="mb-6">
          <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-slate-900 mb-2">
            Engineering Overview
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Key Features */}
        <div className="mb-6 p-5 rounded-2xl bg-slate-50 border border-slate-200/90">
          <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-slate-900 mb-3">
            Key Capabilities & Features
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-xs text-slate-700">
                <FiCheckCircle size={14} className="mt-0.5 text-accent shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Video Demonstration Player */}
        {project.video && (
          <div ref={videoRef} className="mb-6 scroll-mt-6">
            <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-slate-900 mb-3">
              Video Walkthrough & Demonstration
            </h3>
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm w-full min-h-[220px] flex items-center justify-center">
              <video
                src={project.video}
                controls
                playsInline
                poster={project.image}
                className="w-full h-auto max-h-[460px] object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.nextElementSibling;
                  if (fallback) fallback.classList.remove('hidden');
                }}
              />
              <div className="hidden flex-col items-center justify-center p-6 text-center bg-slate-100 font-mono text-slate-600 w-full min-h-[200px]">
                <FiExternalLink size={24} className="text-accent mb-2" />
                <span className="text-xs font-semibold text-slate-700 mb-1">Demo Video Stream</span>
                <a
                  href={project.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-accent hover:underline break-all max-w-md"
                >
                  Open video recording directly in new tab
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Implementation Views Gallery */}
        {project.screenshots && project.screenshots.length > 0 && (
          <div ref={screenshotsRef} className="mb-6 scroll-mt-6">
            <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-slate-900 mb-3">
              Implementation Views
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.screenshots.map((shot, idx) => (
                <div
                  key={idx}
                  className="relative rounded-2xl overflow-hidden aspect-video border border-slate-200/90 bg-slate-50 flex items-center justify-center group"
                >
                  <img
                    src={shot}
                    alt={`${project.title} screenshot - View ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const fallback = e.currentTarget.nextElementSibling;
                      if (fallback) fallback.classList.remove('hidden');
                    }}
                  />
                  <div className="hidden flex-col items-center justify-center p-4 text-center font-mono text-slate-500 select-none">
                    <FiImage size={20} className="text-slate-400 mb-1.5" />
                    <span className="text-[11px] font-medium text-slate-600">View {idx + 1} Preview</span>
                    <span className="text-[9px] text-slate-400 mt-0.5">{shot.replace('/images/', '')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full Tech Stack */}
        <div className="mb-6">
          <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-slate-900 mb-2.5">
            Technologies & Libraries
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="bg-slate-100 border border-slate-200/90 text-slate-700 text-xs font-mono font-medium px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-slate-200">
          {PROJECT_ARCHITECTURES[project.id] && (
            <button
              type="button"
              onClick={() => onOpenArchitecture?.(project)}
              className="btn-primary text-xs py-2.5 px-5 flex items-center gap-2"
            >
              <FiGitBranch size={14} />
              <span>System Architecture</span>
            </button>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-2.5 px-5 flex items-center gap-2"
            >
              <FiGithub size={14} />
              <span>View Source Code</span>
            </a>
          )}
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs py-2.5 px-5 flex items-center gap-2"
            >
              <FiExternalLink size={14} />
              <span>Live Demonstration</span>
            </a>
          ) : (
            <span className="text-xs text-slate-500 font-mono px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200/80">
              Direct Repository Access Available
            </span>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [modalState, setModalState] = useState({ project: null, section: null });
  const [architectureProject, setArchitectureProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const carouselItems = useMemo(
    () =>
      projects.map((p) => ({
        id: p.id,
        image: p.image,
        alt: p.title,
        project: p,
      })),
    []
  );

  const activeProject = projects[activeIndex] || projects[0];
  const shortTitle = activeProject.title.split(' — ')[0];
  const folderTheme = FOLDER_THEMES[activeProject.id] || { back: '#1e3a8a', front: '#2563eb' };

  const openProjectModal = useCallback((project, section = null) => {
    setModalState({ project, section });
  }, []);

  const closeModal = useCallback(() => {
    setModalState({ project: null, section: null });
  }, []);

  const handleCardSelect = useCallback(
    (_, item) => {
      if (item?.project) openProjectModal(item.project, null);
    },
    [openProjectModal]
  );

  // Connected floating folder items for the currently selected project
  const folderItems = useMemo(
    () => [
      { label: 'Explore', value: 'explore', icon: <FiCompass size={13} /> },
      { label: 'Architecture', value: 'architecture', icon: <FiGitBranch size={13} /> },
      { label: 'GitHub', value: 'github', icon: <FiGithub size={13} /> },
      {
        label: activeProject.live ? 'Live Link' : 'Live Preview',
        value: 'live',
        icon: <FiExternalLink size={13} />,
      },
      {
        label: `Screenshots (${activeProject.screenshots?.length || 0})`,
        value: 'screenshots',
        icon: <FiImage size={13} />,
      },
      {
        label: 'Videos',
        value: 'video',
        icon: <FiPlayCircle size={13} />,
      },
    ],
    [activeProject]
  );

  const handleFolderSelect = useCallback(
    (value) => {
      if (value === 'explore') {
        openProjectModal(activeProject, null);
      } else if (value === 'architecture') {
        setArchitectureProject(activeProject);
      } else if (value === 'github') {
        if (activeProject.github) {
          window.open(activeProject.github, '_blank', 'noopener,noreferrer');
        } else {
          openProjectModal(activeProject, null);
        }
      } else if (value === 'live') {
        if (activeProject.live) {
          window.open(activeProject.live, '_blank', 'noopener,noreferrer');
        } else {
          openProjectModal(activeProject, null);
        }
      } else if (value === 'screenshots') {
        openProjectModal(activeProject, 'screenshots');
      } else if (value === 'video') {
        openProjectModal(activeProject, 'video');
      }
    },
    [activeProject, openProjectModal]
  );

  const renderCardOverlay = useCallback((item, _idx, isActive) => {
    const p = item.project;
    return (
      <>
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full bg-white/95 text-slate-800 text-[10px] font-mono font-semibold uppercase tracking-wider shadow-sm">
            {p.status}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-slate-900/65 text-white text-[10px] font-mono backdrop-blur-sm">
            {p.year}
          </span>
        </div>

        <div className="text-white">
          <span className="block text-[10px] font-mono uppercase tracking-wider text-blue-200 font-semibold mb-1">
            {p.category}
          </span>
          <h3 className="font-display font-bold text-lg leading-snug mb-1">
            {p.title}
          </h3>
          <p className="text-slate-200 text-xs line-clamp-2 leading-relaxed">
            {p.tagline}
          </p>
          {isActive && (
            <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-white/95">
              <span>Tap card for case study</span>
              <FiArrowRight size={12} />
            </span>
          )}
        </div>
      </>
    );
  }, []);

  return (
    <section
      id="projects"
      aria-label="Featured projects by Jaithra Addepalli"
      className="section-padding relative"
    >
      <div className="max-w-[1360px] mx-auto px-6">
        <SectionHeader
          label="Selected Work"
          title={<>Engineered Systems & <span className="gradient-text">Featured Projects</span></>}
          subtitle="Cycle through projects on the left — the interactive folder on the right updates automatically with links, screenshots, and video demos."
        />

        {/* Connected two-column showcase: Left = Larger DepthCarousel, Right = Larger Synced FolderFloat */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* LEFT: 3D DepthCarousel Project Stack */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-center"
          >
            <div className="w-full h-[500px] sm:h-[560px] relative">
              <DepthCarousel
                items={carouselItems}
                depth={230}
                spread={108}
                tilt={22}
                tiltDirection="right"
                perspective={1400}
                visibleCards={4}
                falloff={0.2}
                blur={6}
                autoplay={false}
                loop
                cardWidth={340}
                cardHeight={440}
                radius={22}
                tint="#0f172a"
                duration={700}
                ease="power3.out"
                autoplayDelay={3200}
                showControls
                showIndicators
                onChange={setActiveIndex}
                onCardSelect={handleCardSelect}
                renderCardOverlay={renderCardOverlay}
              />
            </div>
          </motion.div>

          {/* RIGHT: Live-connected FolderFloat with Explore, GitHub, Live, Screenshots & Videos */}
          <div
            id="projects-right-slot"
            className="lg:col-span-5 w-full flex flex-col items-center justify-end min-h-[420px] sm:min-h-[480px] pt-40 pb-6 relative"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                <FolderFloat
                  items={folderItems}
                  label={shortTitle}
                  sublabel={`${activeProject.category} · 5 links`}
                  trigger="hover"
                  defaultOpen
                  closeOnSelect={false}
                  physics
                  drift={0.5}
                  onSelect={handleFolderSelect}
                  folderColor={folderTheme.back}
                  frontColor={folderTheme.front}
                  paperColor="#f8fafc"
                  itemColor="#ffffff"
                  itemTextColor="#0f172a"
                  labelColor="#ffffff"
                  width={260}
                  height={182}
                  radius={18}
                  spread={205}
                  lift={48}
                  tilt={7}
                  flapAngle={36}
                  restAngle={16}
                  openDuration={520}
                  stagger={50}
                  bounce={0.32}
                />

                {/* Minimal active project metadata caption beneath folder */}
                <div className="mt-7 text-center max-w-sm">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold mb-1">
                    {activeProject.timeline} · {activeProject.metrics}
                  </p>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {activeProject.tagline}
                  </p>
                  <p className="text-slate-400 font-mono text-[10px] mt-2">
                    Drag the floating pills or click any option to open
                  </p>
                  {PROJECT_ARCHITECTURES[activeProject.id] && (
                    <button
                      type="button"
                      onClick={() => setArchitectureProject(activeProject)}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium px-3.5 py-2 transition-colors shadow-sm"
                    >
                      <FiGitBranch size={13} />
                      <span>Explore System Architecture</span>
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Case Study Modal Dialog */}
      <AnimatePresence>
        {modalState.project && (
          <CaseStudyPanel
            project={modalState.project}
            initialSection={modalState.section}
            onClose={closeModal}
            onOpenArchitecture={(proj) => {
              closeModal();
              setArchitectureProject(proj);
            }}
          />
        )}
      </AnimatePresence>

      {/* Interactive System Architecture Explorer */}
      {architectureProject && PROJECT_ARCHITECTURES[architectureProject.id] && (
        <ProjectArchitectureExplorer
          architecture={PROJECT_ARCHITECTURES[architectureProject.id]}
          onClose={() => setArchitectureProject(null)}
        />
      )}
    </section>
  );
};

export default Projects;

import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGithub,
  FiExternalLink,
  FiArrowRight,
  FiX,
  FiCheckCircle,
  FiImage,
} from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import DepthCarousel from '../ui/DepthCarousel';
import { projects } from '../../data/projects';

// Case Study & Interactive Media Modal
const CaseStudyPanel = ({ project, onClose }) => {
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
          <div className="mb-6">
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
          <div className="mb-6">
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
  const [selected, setSelected] = useState(null);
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

  const handleCardSelect = useCallback((_, item) => {
    if (item?.project) setSelected(item.project);
  }, []);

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
      <div className="container-custom">
        <SectionHeader
          label="Selected Work"
          title={<>Engineered Systems & <span className="gradient-text">Featured Projects</span></>}
          subtitle="Drag, use arrows, or scroll over the stack to explore each project."
        />

        {/* Two-column layout: Left = DepthCarousel, Right = Open reserved space for upcoming animation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT: 3D DepthCarousel Project Stack */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-center"
          >
            <div className="w-full h-[460px] sm:h-[490px] relative">
              <DepthCarousel
                items={carouselItems}
                depth={220}
                spread={90}
                tilt={22}
                tiltDirection="right"
                perspective={1400}
                visibleCards={4}
                falloff={0.2}
                blur={6}
                autoplay={false}
                loop
                cardWidth={290}
                cardHeight={375}
                radius={20}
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

            {/* Compact action bar synced to active project */}
            {activeProject && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(activeProject)}
                  className="btn-primary text-xs py-2.5 px-5"
                >
                  <span>Explore {activeProject.title.split(' — ')[0]}</span>
                  <FiArrowRight size={13} />
                </button>

                {activeProject.github && (
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-xs py-2.5 px-5"
                  >
                    <FiGithub size={14} />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            )}
          </motion.div>

          {/* RIGHT: Clean open reserved space for user's upcoming animation */}
          <div
            id="projects-right-slot"
            className="lg:col-span-6 min-h-[260px] lg:min-h-[460px] w-full flex items-center justify-center"
            aria-label="Reserved space for project showcase panel"
          />
        </div>
      </div>

      {/* Case Study Modal Dialog */}
      <AnimatePresence>
        {selected && (
          <CaseStudyPanel
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;

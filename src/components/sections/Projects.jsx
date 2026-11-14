import { useState, useEffect } from 'react';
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
import { projects } from '../../data/projects';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

// Clean Light-Theme Project Card with Dual Action Triggers
const ProjectCard = ({ project, onSelect }) => {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onClick={() => onSelect(project)}
      className="group relative bg-white rounded-3xl border border-stone-200/90 shadow-sm hover:shadow-card-hover hover:border-stone-300 transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer"
    >
      {/* 16:9 Media Preview Frame */}
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
        <img
          src={project.image}
          alt={`${project.title} — ${project.tagline}`}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-102"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent pointer-events-none" />

        {/* Status indicator badge */}
        <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-stone-200/90 text-[10px] font-mono font-semibold tracking-wider uppercase text-stone-700 shadow-2xs">
          {project.status}
        </div>

        {/* Timeline badge */}
        <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-stone-900/75 backdrop-blur-xs text-[10px] font-mono text-white/95">
          {project.timeline}
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          {/* Category & Year */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-accent font-mono text-[11px] font-semibold uppercase tracking-wider">
              {project.category}
            </span>
            <span className="text-stone-400 font-mono text-[11px]">
              {project.year}
            </span>
          </div>

          <h3 className="font-display font-bold text-lg sm:text-xl text-stone-900 group-hover:text-accent transition-colors duration-200 leading-snug mb-2">
            {project.title}
          </h3>

          <p className="text-stone-600 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4">
            {project.tagline}
          </p>

          {/* Technology pills */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="bg-[#f7f5ee] border border-stone-200/80 text-stone-700 text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="text-stone-400 font-mono text-[10px] self-center ml-0.5">
                +{project.tags.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Dual Action Footer */}
        <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-stone-600 hover:text-accent text-xs font-semibold transition-colors"
              aria-label={`View ${project.title} source code on GitHub`}
            >
              <FiGithub size={14} />
              <span>Source Code</span>
            </a>
          ) : (
            <span className="text-stone-400 text-[11px] font-mono">Prototype</span>
          )}

          <span className="text-accent text-xs font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform duration-200">
            <span>Explore Details</span>
            <FiArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </motion.article>
  );
};

// Case Study & Interactive Media Modal
const CaseStudyPanel = ({ project, onClose }) => {
  // Lock body scroll and register Escape listener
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
      {/* Soft warm backdrop */}
      <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-md" />

      {/* Modal Dialog */}
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-white rounded-3xl border border-stone-200 shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto z-[210] p-6 sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-label={`Case study: ${project.title}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dismiss Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 hover:text-stone-900 transition-colors flex items-center justify-center z-20"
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
            <span className="text-stone-300 font-mono text-[11px]">•</span>
            <span className="px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 text-[10px] font-mono font-medium">
              {project.status}
            </span>
            <span className="text-stone-300 font-mono text-[11px]">•</span>
            <span className="text-stone-500 font-mono text-[11px]">
              {project.timeline}
            </span>
          </div>

          <h2 className="font-display font-bold text-2xl sm:text-3xl text-stone-900 leading-tight mb-2">
            {project.title}
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Problem & Solution Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="rounded-2xl p-5 border border-stone-200/90 bg-[#f7f5ee]">
            <span className="text-[10px] uppercase tracking-wider font-bold text-stone-500 font-mono block mb-1.5">
              The Problem
            </span>
            <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div className="rounded-2xl p-5 border border-amber-200/70 bg-amber-50/40">
            <span className="text-[10px] uppercase tracking-wider font-bold text-accent font-mono block mb-1.5">
              The Solution
            </span>
            <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Architectural Narrative */}
        <div className="mb-6">
          <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-stone-900 mb-2">
            Engineering Overview
          </h3>
          <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Key Features */}
        <div className="mb-6 p-5 rounded-2xl bg-[#f7f5ee] border border-stone-200/90">
          <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-stone-900 mb-3">
            Key Capabilities & Features
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-xs text-stone-700">
                <FiCheckCircle size={14} className="mt-0.5 text-accent shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Video Demonstration Player */}
        {project.video && (
          <div className="mb-6">
            <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-stone-900 mb-3">
              Video Walkthrough & Demonstration
            </h3>
            <div className="relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-900 shadow-sm w-full min-h-[220px] flex items-center justify-center">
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
              <div className="hidden flex-col items-center justify-center p-6 text-center bg-stone-100 font-mono text-stone-600 w-full min-h-[200px]">
                <FiExternalLink size={24} className="text-accent mb-2" />
                <span className="text-xs font-semibold text-stone-700 mb-1">Demo Video Stream</span>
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
            <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-stone-900 mb-3">
              Implementation Views
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.screenshots.map((shot, idx) => (
                <div
                  key={idx}
                  className="relative rounded-2xl overflow-hidden aspect-video border border-stone-200/90 bg-[#f7f5ee] flex items-center justify-center group"
                >
                  <img
                    src={shot}
                    alt={`${project.title} screenshot - View ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const fallback = e.currentTarget.nextElementSibling;
                      if (fallback) fallback.classList.remove('hidden');
                    }}
                  />
                  <div className="hidden flex-col items-center justify-center p-4 text-center font-mono text-stone-500 select-none">
                    <FiImage size={20} className="text-stone-400 mb-1.5" />
                    <span className="text-[11px] font-medium text-stone-600">View {idx + 1} Preview</span>
                    <span className="text-[9px] text-stone-400 mt-0.5">{shot.replace('/images/', '')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full Tech Stack */}
        <div className="mb-6">
          <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-stone-900 mb-2.5">
            Technologies & Libraries
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="bg-[#f7f5ee] border border-stone-200/90 text-stone-700 text-xs font-mono font-medium px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-stone-200">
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
            <span className="text-xs text-stone-500 font-mono px-3.5 py-2 rounded-xl bg-stone-100 border border-stone-200/80">
              Direct Repository Access Available
            </span>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

// Main Projects Section
const Projects = () => {
  const [selected, setSelected] = useState(null);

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
          subtitle="A curated showcase of production web applications, autonomous AI agents, and intelligent backend workflows."
        />

        {/* Balanced 3-Column Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelected}
            />
          ))}
        </motion.div>

        {/* Global GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <a
            href="https://github.com/Jaithra2104"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2 text-sm py-3 px-6 shadow-xs hover:shadow-sm"
          >
            <FiGithub size={16} />
            <span>Explore full repository archive on GitHub</span>
          </a>
        </motion.div>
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

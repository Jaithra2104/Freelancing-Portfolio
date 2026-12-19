import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiDownload,
  FiArrowUpRight,
  FiArrowRight,
} from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import LiquidDrag from '../ui/LiquidDrag';
import { navigationSlides } from '../../data/navigationSlides';

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/Jaithra2104', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/jaithra-addepalli-510292334', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/jaithra2106/', label: 'LeetCode' },
  { icon: FiMail, href: 'mailto:jaithraaddepalli17@gmail.com', label: 'Email' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

const Hero = ({ onNavigate }) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const carouselRef = useRef(null);
  const activeSlide = navigationSlides[activeSlideIndex] || navigationSlides[0];

  const navigate = (href, tint) => {
    if (onNavigate) {
      onNavigate(href, { color: tint });
      return;
    }
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      aria-label="Introduction — Jaithra Addepalli, Python & Full Stack Developer"
      className="relative min-h-screen flex flex-col justify-center pt-24 sm:pt-28 pb-14 px-4"
    >
      <div className="container-custom relative z-10 w-full">
        {/* Clean Editorial Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl mx-auto text-center mb-8 sm:mb-10"
        >
          {/* Availability Badge */}
          <motion.div variants={itemVariants} className="flex justify-center mb-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200/90 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
              <span className="text-slate-700 text-xs font-medium">
                Available for freelance projects & roles
              </span>
            </div>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-extrabold text-slate-900 text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.06] mb-3.5"
          >
            Jaithra Addepalli<span className="text-accent">.</span>
          </motion.h1>

          {/* Headline */}
          <motion.p
            variants={itemVariants}
            className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-6"
          >
            Python & Full Stack Developer crafting clean web applications, REST APIs, and intelligent automation workflows.
          </motion.p>

          {/* Primary Actions & Socials */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 justify-center items-center"
          >
            <button
              onClick={() => navigate('#projects', '#dfe3f7')}
              className="btn-primary text-sm py-2.5 px-6"
            >
              <span>View Projects</span>
              <FiArrowUpRight size={15} />
            </button>

            <button
              onClick={() => navigate('#contact', '#e0e6f5')}
              className="btn-secondary text-sm py-2.5 px-6"
            >
              <span>Let's Talk</span>
            </button>

            <a
              href="/resume.pdf"
              download="Jaithra_Addepalli_Resume.pdf"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-accent text-sm font-medium transition-colors px-3 py-2 rounded-full hover:bg-slate-100"
              aria-label="Download Jaithra Addepalli resume PDF"
            >
              <FiDownload size={14} />
              <span>Resume</span>
            </a>

            <div className="hidden sm:block w-px h-5 bg-slate-200 mx-1" />

            <div className="flex items-center gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white border border-slate-200/90 flex items-center justify-center text-slate-600 hover:text-accent hover:border-accent/50 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Interactive LiquidDrag Portfolio Page Navigator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto w-full"
        >
          <div className="rounded-3xl overflow-hidden border border-slate-200/90 shadow-capsule bg-white">
            <div className="h-[340px] sm:h-[420px] md:h-[480px] w-full">
              <LiquidDrag
                items={navigationSlides}
                controlRef={carouselRef}
                initialIndex={0}
                duration={0.85}
                dragSensitivity={1}
                distortion={1}
                dispersion={1}
                shine={1}
                titleSize={0.95}
                imageSize={1.0}
                rotateImages={false}
                fontFamily='"Plus Jakarta Sans", Inter, Helvetica Neue, Arial, sans-serif'
                fontWeight={600}
                maxDpr={2}
                draggable
                keyboard
                showArrows
                loop
                onIndexChange={setActiveSlideIndex}
                onItemClick={(slide) => navigate(slide.href, slide.background)}
                ariaLabel="Drag to navigate portfolio sections"
              />
            </div>
          </div>

          {/* Synced Navigator Bar */}
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 px-1">
            {/* Section quick-jump pills synced to LiquidDrag */}
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {navigationSlides.map((slide, idx) => {
                const isActive = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => carouselRef.current?.goTo(idx)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-white text-slate-600 border border-slate-200/90 hover:text-accent hover:border-blue-300'
                    }`}
                  >
                    {slide.title}
                  </button>
                );
              })}
            </div>

            {/* Active slide hint + Jump button */}
            <button
              type="button"
              onClick={() => navigate(activeSlide.href, activeSlide.background)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover transition-colors group"
            >
              <span className="text-slate-500 font-normal hidden md:inline">
                {activeSlide.subtitle} ·
              </span>
              <span>Open {activeSlide.title}</span>
              <FiArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
          <p className="text-center text-[11px] font-mono text-slate-400 mt-2">
            Drag horizontally, use arrows, or click any slide to explore
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

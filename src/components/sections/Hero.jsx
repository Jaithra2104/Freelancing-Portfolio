import { motion } from 'framer-motion';
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiDownload,
  FiArrowUpRight,
  FiArrowDown,
} from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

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
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const Hero = ({ onNavigate }) => {
  const navigate = (href) => {
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      aria-label="Introduction — Jaithra Addepalli, Python & Full Stack Developer"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 pt-24 pb-20"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        {/* Availability Status Pill */}
        <motion.div variants={itemVariants} className="flex justify-center mb-7">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-slate-200/90 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
            <span className="text-slate-700 text-xs sm:text-sm font-medium">
              Available for freelance projects & roles
            </span>
          </div>
        </motion.div>

        {/* Hero Greeting & Name */}
        <motion.p
          variants={itemVariants}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-accent font-semibold mb-4"
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="font-display font-extrabold text-slate-900 text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[1.03] mb-6"
        >
          Jaithra Addepalli<span className="text-accent">.</span>
        </motion.h1>

        {/* Crisp Role Headline */}
        <motion.h2
          variants={itemVariants}
          className="font-display font-semibold text-slate-800 text-xl sm:text-2xl lg:text-3xl max-w-2xl mx-auto mb-5 leading-snug tracking-tight"
        >
          Python & Full Stack Developer building intelligent web applications, automation systems, and clean digital products.
        </motion.h2>

        {/* Short Intro */}
        <motion.p
          variants={itemVariants}
          className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-10"
        >
          Based in Hyderabad, India. I turn complex ideas into fast Flask APIs, refined React interfaces, and practical AI automation workflows.
        </motion.p>

        {/* Primary Action CTAs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-3.5 justify-center items-center mb-10"
        >
          <button
            type="button"
            onClick={() => navigate('#projects')}
            className="btn-primary text-sm py-3 px-7 w-full sm:w-auto justify-center"
          >
            <span>View Selected Work</span>
            <FiArrowUpRight size={15} />
          </button>

          <button
            type="button"
            onClick={() => navigate('#contact')}
            className="btn-secondary text-sm py-3 px-7 w-full sm:w-auto justify-center"
          >
            <span>Let's Talk</span>
          </button>

          <a
            href="/resume.pdf"
            download="Jaithra_Addepalli_Resume.pdf"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-accent text-sm font-medium transition-colors px-4 py-2.5 rounded-full hover:bg-white/70"
            aria-label="Download Jaithra Addepalli resume PDF"
          >
            <FiDownload size={14} />
            <span>Resume</span>
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-3">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-full bg-white/90 border border-slate-200/90 flex items-center justify-center text-slate-600 hover:text-accent hover:border-accent/50 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              <Icon size={16} />
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Down Cue */}
      <button
        type="button"
        onClick={() => navigate('#about')}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-500 hover:text-accent transition-colors duration-200 group"
        aria-label="Scroll to full introduction"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-semibold">
          Scroll to explore
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown size={16} />
        </motion.span>
      </button>
    </section>
  );
};

export default Hero;

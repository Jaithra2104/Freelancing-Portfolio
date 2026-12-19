import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown, FiDownload, FiArrowUpRight } from 'react-icons/fi';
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
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      aria-label="Introduction — Jaithra Addepalli, Python & Full Stack Developer"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-28 sm:pt-36 pb-20 px-4"
    >
      <div className="container-custom relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl mx-auto text-center"
        >
          {/* Availability Status Badge */}
          <motion.div variants={itemVariants} className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
              <span className="text-zinc-300 text-xs font-medium font-sans">
                Available for freelance projects & roles
              </span>
            </div>
          </motion.div>

          {/* Personal Name */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-extrabold text-zinc-100 text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[1.05] mb-5"
          >
            Jaithra Addepalli<span className="text-accent-light font-black">.</span>
          </motion.h1>

          {/* Confident Static Headline */}
          <motion.h2
            variants={itemVariants}
            className="font-display font-semibold text-zinc-300 text-xl sm:text-2xl lg:text-3xl max-w-2xl mx-auto mb-5 tracking-tight leading-snug"
          >
            Python & Full Stack Developer building intelligent web applications, automation systems, and modern digital tools.
          </motion.h2>

          {/* Concise Bio */}
          <motion.p
            variants={itemVariants}
            className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-10"
          >
            Specializing in clean Flask & Node backends, responsive React frontends, and custom automation workflows. Transforming complex requirements into reliable, production-ready software.
          </motion.p>

          {/* Action CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-3.5 justify-center items-center mb-12"
          >
            <button
              onClick={scrollToProjects}
              className="btn-primary text-sm py-3 px-7 shadow-sm w-full sm:w-auto justify-center"
            >
              <span>View Selected Work</span>
              <FiArrowUpRight size={15} />
            </button>

            <button
              onClick={scrollToContact}
              className="btn-secondary text-sm py-3 px-7 shadow-sm w-full sm:w-auto justify-center"
            >
              <span>Let's Talk</span>
            </button>

            <a
              href="/resume.pdf"
              download="Jaithra_Addepalli_Resume.pdf"
              className="inline-flex items-center gap-2 text-zinc-400 hover:text-accent-light text-sm font-medium transition-colors px-4 py-2.5 rounded-full hover:bg-white/[0.05]"
              aria-label="Download Jaithra Addepalli resume PDF"
            >
              <FiDownload size={14} />
              <span>Resume</span>
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-3"
          >
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full bg-[#141418] border border-white/[0.1] flex items-center justify-center text-zinc-400 hover:text-accent-light hover:border-accent/60 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Hint */}
        <div
          onClick={scrollToAbout}
          className="absolute -bottom-4 sm:bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer text-zinc-500 hover:text-accent-light transition-colors duration-200"
          aria-label="Scroll to About section"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FiArrowDown size={17} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Journey', href: '#experience' },
  { label: 'Announcements', href: '#announcements' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/Jaithra2104', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/jaithra-addepalli-510292334', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/jaithra2106/', label: 'LeetCode' },
  { icon: FiMail, href: 'mailto:jaithraaddepalli17@gmail.com', label: 'Email' },
];

const Footer = ({ currentView, onNavigateToAnnouncements }) => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleNavClick = (href) => {
    if (href === '#announcements') {
      onNavigateToAnnouncements();
      return;
    }
    if (currentView === 'announcements') {
      window.location.assign(href);
    } else {
      const id = href.replace('#', '');
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#111115] text-zinc-400 mt-16 sm:mt-24">
      <div className="container-custom py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-display font-bold text-xs shadow-glow">
                <span>JA</span>
              </div>
              <span className="font-display font-bold text-zinc-100 text-lg tracking-tight">
                Jaithra<span className="text-accent-light font-black">.</span>
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              Python & Full Stack Developer building clean web applications, automation pipelines, and AI systems. Available for freelance projects and technical consulting.
            </p>
          </div>

          {/* Navigation Links Column */}
          <nav aria-label="Footer navigation">
            <p className="font-display font-bold text-xs text-zinc-100 uppercase tracking-wider mb-4">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {footerLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-zinc-400 text-sm hover:text-accent-light font-medium transition-colors duration-150 py-0.5"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </nav>

          {/* Connect Column */}
          <div aria-label="Social links and availability">
            <p className="font-display font-bold text-xs text-zinc-100 uppercase tracking-wider mb-4">
              Connect
            </p>
            <div className="flex gap-2.5 mb-5">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full bg-[#1a1a20] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-accent-light hover:border-accent/50 transition-colors"
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-xs font-semibold">Available for select projects</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-white/[0.07] gap-4">
          <p className="text-zinc-500 text-xs">
            © {new Date().getFullYear()} Jaithra Addepalli. Designed & built with care.
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 rounded-full bg-[#1a1a20] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-accent-light hover:border-accent/50 transition-colors"
            aria-label="Scroll to top"
          >
            <FiArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

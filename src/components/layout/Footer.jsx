import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const footerLinks = [
  { label: 'About', href: '#about', tint: '#d5e6f4' },
  { label: 'Skills', href: '#skills', tint: '#d9eee6' },
  { label: 'Projects', href: '#projects', tint: '#dfe3f7' },
  { label: 'Services', href: '#services', tint: '#dce7f5' },
  { label: 'Journey', href: '#experience', tint: '#f2e4d8' },
  { label: 'Announcements', href: '#announcements', tint: '#dbeafe' },
  { label: 'Contact', href: '#contact', tint: '#e0e6f5' },
];

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/Jaithra2104', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/jaithra-addepalli-510292334', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/jaithra2106/', label: 'LeetCode' },
  { icon: FiMail, href: 'mailto:jaithraaddepalli17@gmail.com', label: 'Email' },
];

const Footer = ({ currentView, onNavigate, onNavigateToAnnouncements, compact = false }) => {
  const scrollToTop = () => {
    if (onNavigate) {
      onNavigate('#', { color: '#d5e6f4', direction: -1 });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href, tint) => {
    if (onNavigate) {
      onNavigate(href, { color: tint });
      return;
    }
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
    <footer
      className={`relative border-t border-slate-200/80 ${
        compact ? 'bg-white/60 backdrop-blur-sm mt-4' : 'bg-[#f1f5f9] mt-16 sm:mt-24'
      } text-slate-600`}
    >
      <div className={`container-custom ${compact ? 'py-8 sm:py-10' : 'py-14 sm:py-16'}`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-display font-bold text-xs shadow-sm">
                <span>JA</span>
              </div>
              <span className="font-display font-bold text-slate-900 text-lg tracking-tight">
                Jaithra<span className="text-accent font-black">.</span>
              </span>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed max-w-sm">
              Python & Full Stack Developer building clean web applications, automation pipelines, and AI systems. Available for freelance projects and technical consulting.
            </p>
          </div>

          {/* Navigation Links Column */}
          <nav aria-label="Footer navigation">
            <p className="font-display font-bold text-xs text-slate-900 uppercase tracking-wider mb-4">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {footerLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href, link.tint)}
                  className="text-left text-slate-600 text-sm hover:text-accent font-medium transition-colors duration-150 py-0.5"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </nav>

          {/* Connect Column */}
          <div aria-label="Social links and availability">
            <p className="font-display font-bold text-xs text-slate-900 uppercase tracking-wider mb-4">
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
                  className="w-9 h-9 rounded-full bg-white border border-slate-200/90 shadow-sm flex items-center justify-center text-slate-600 hover:text-accent hover:border-accent/40 transition-colors"
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-emerald-800 text-xs font-semibold">Available for select projects</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-slate-200/80 gap-4">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Jaithra Addepalli. Designed & built with care.
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-accent hover:border-accent transition-colors shadow-sm"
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

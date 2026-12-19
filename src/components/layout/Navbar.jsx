import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Journey', href: '#experience' },
  { label: 'Announcements', href: '#announcements' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = ({ currentView }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Only track scroll section when on home page
      if (currentView !== 'home') return;

      const sections = navLinks
        .map((l) => l.href.replace('#', ''))
        .filter((s) => s !== 'announcements');

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (href === '#announcements') {
      window.location.assign('#announcements');
      return;
    }

    if (currentView === 'announcements') {
      window.location.assign(href);
    } else {
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      <header
        role="banner"
        className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none transition-all duration-300"
      >
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          role="navigation"
          aria-label="Main navigation"
          className={`max-w-4xl mx-auto w-full pointer-events-auto rounded-full transition-all duration-300 flex items-center justify-between px-3.5 sm:px-5 py-2 sm:py-2.5 ${
            scrolled
              ? 'bg-[#111115]/90 backdrop-blur-md border border-white/[0.1] shadow-capsule'
              : 'bg-[#111115]/70 backdrop-blur-sm border border-white/[0.08] shadow-sm'
          }`}
        >
          {/* Logo / Monogram Brand */}
          <button
            onClick={() => {
              if (currentView === 'announcements') {
                window.location.assign('#');
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full pr-2"
          >
            <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-display font-bold text-xs shadow-glow transition-transform duration-300 group-hover:scale-105">
              <span>JA</span>
            </div>
            <span className="font-display font-bold text-zinc-100 text-sm sm:text-base tracking-tight">
              Jaithra<span className="text-accent-light font-black">.</span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '');
              const isActive =
                currentView === 'announcements'
                  ? link.href === '#announcements'
                  : activeSection === id;

              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'text-accent-light font-semibold bg-accent-muted'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => handleNavClick('#contact')}
              className="btn-primary text-xs py-2 px-4 shadow-sm"
            >
              <span>Get in Touch</span>
              <FiArrowUpRight size={13} className="opacity-90" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-zinc-300 hover:text-white hover:bg-white/[0.06] rounded-full transition-colors focus:outline-none"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <FiX size={19} /> : <FiMenu size={19} />}
          </button>
        </motion.nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2 }}
            id="mobile-menu"
            role="menu"
            aria-label="Mobile navigation menu"
            className="fixed top-20 left-4 right-4 z-50 bg-[#141418]/95 backdrop-blur-xl rounded-2xl border border-white/[0.1] shadow-2xl p-4 md:hidden"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  role="menuitem"
                  className="w-full text-left px-3.5 py-2.5 text-zinc-300 hover:text-accent-light hover:bg-white/[0.05] rounded-xl text-sm font-medium transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-white/[0.08]">
              <button
                onClick={() => handleNavClick('#contact')}
                className="btn-primary w-full justify-center text-xs py-2.5"
              >
                <span>Get in Touch</span>
                <FiArrowUpRight size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

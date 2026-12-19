import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Announcements', href: '#announcements' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = ({ currentView, activePageId, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    if (href === '#announcements') {
      window.location.assign('#announcements');
      return;
    }
    window.location.assign(href);
  };

  const isHomeActive = (link) => {
    if (currentView === 'announcements') return link.href === '#announcements';
    if (!activePageId) return false;
    return link.href === `#${activePageId}`;
  };

  return (
    <>
      <header
        role="banner"
        className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none transition-all duration-300"
      >
        <motion.nav
          initial={{ y: -26, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          role="navigation"
          aria-label="Main navigation"
          className="max-w-4xl mx-auto w-full pointer-events-auto rounded-full flex items-center justify-between px-3.5 sm:px-5 py-2 sm:py-2.5 bg-white/86 backdrop-blur-lg border border-slate-200/85 shadow-capsule"
        >
          {/* Logo / Monogram Brand */}
          <button
            onClick={() => handleNavClick('#hero')}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full pr-2"
          >
            <div className="w-8 h-8 rounded-full bg-slate-900 group-hover:bg-accent text-white flex items-center justify-center font-display font-bold text-xs shadow-sm transition-colors duration-300">
              <span>JA</span>
            </div>
            <span className="font-display font-bold text-slate-900 text-sm sm:text-base tracking-tight">
              Jaithra<span className="text-accent font-black">.</span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isHomeActive(link);
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors duration-200 ${
                    active
                      ? 'text-accent font-semibold bg-accent-muted'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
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
            className="md:hidden p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors focus:outline-none"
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
            className="fixed top-20 left-4 right-4 z-50 bg-white/95 backdrop-blur-xl rounded-2xl border border-slate-200/90 shadow-2xl p-4 md:hidden"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const active = isHomeActive(link);
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    role="menuitem"
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'text-accent bg-blue-50 font-semibold'
                        : 'text-slate-700 hover:text-accent hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100">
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

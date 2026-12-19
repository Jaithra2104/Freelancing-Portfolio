import { useState, useEffect, useRef, useCallback } from 'react';
import './index.css';
import BackgroundEffects from './components/ui/BackgroundEffects';
import ScrollProgress from './components/ui/ScrollProgress';
import LiquidPageTransition from './components/ui/LiquidPageTransition';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Services from './components/sections/Services';
import Experience from './components/sections/Experience';
import LearningInPublic from './components/sections/LearningInPublic';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import Announcements from './components/sections/Announcements';
import AnnouncementPopup from './components/ui/AnnouncementPopup';
import JsonLd from './components/seo/JsonLd';
import SEOHead from './components/seo/SEOHead';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const transitionRef = useRef(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#announcements') {
        setCurrentView('announcements');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setCurrentView('home');
        if (hash && hash !== '#') {
          setTimeout(() => {
            const id = hash.replace('#', '');
            const el = document.getElementById(id);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 80);
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Unified page/section navigator with LiquidDrag-style WebGL2 wipe
  const handleNavigate = useCallback(
    (href = '#', opts = {}) => {
      const perform = () => {
        if (href === '#announcements') {
          window.history.pushState(null, '', '#announcements');
          setCurrentView('announcements');
          window.scrollTo({ top: 0, behavior: 'instant' });
          return;
        }

        const goingHome = currentView === 'announcements';
        if (goingHome) {
          window.history.pushState(null, '', href === '#' ? window.location.pathname : href);
          setCurrentView('home');
        }

        if (href === '#' || href === '#hero') {
          window.scrollTo({ top: 0, behavior: 'instant' });
          return;
        }

        const id = href.replace('#', '');
        const scrollToTarget = () => {
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({ behavior: 'instant', block: 'start' });
          }
        };

        if (goingHome) {
          requestAnimationFrame(() => setTimeout(scrollToTarget, 40));
        } else {
          scrollToTarget();
        }
      };

      if (transitionRef.current?.run) {
        transitionRef.current.run(perform, {
          color: opts.color || '#dbeafe',
          direction: opts.direction ?? 1,
          duration: opts.duration ?? 680,
        });
      } else {
        perform();
      }
    },
    [currentView]
  );

  const navigateToAnnouncements = useCallback(() => {
    handleNavigate('#announcements', { color: '#dbeafe', direction: 1 });
  }, [handleNavigate]);

  const navigateToHome = useCallback(() => {
    handleNavigate('#', { color: '#d5e6f4', direction: -1 });
  }, [handleNavigate]);

  return (
    <div className="relative min-h-screen bg-bg-primary text-text-primary overflow-x-hidden">
      {/* SEO — Structured Data & Dynamic Head */}
      <JsonLd />
      <SEOHead currentView={currentView} />

      {/* Skip Navigation — Accessibility */}
      <a href="#main-content" className="skip-nav">
        Skip to main content
      </a>

      {/* Global background effects */}
      <BackgroundEffects />

      {/* Scroll progress indicator */}
      <ScrollProgress />

      {/* Liquid-glass page navigation transition overlay */}
      <LiquidPageTransition triggerRef={transitionRef} />

      {/* Navigation */}
      <Navbar currentView={currentView} onNavigate={handleNavigate} />

      {/* Main content */}
      <main id="main-content" role="main" aria-label="Portfolio content">
        {currentView === 'home' ? (
          <>
            <Hero onNavigate={handleNavigate} />
            <About />
            <Skills />
            <Projects />
            <Services onNavigate={handleNavigate} />
            <Experience />
            <LearningInPublic />
            <Testimonials />
            <Contact />

            {/* Floating Announcement Popup */}
            <AnnouncementPopup onOpen={navigateToAnnouncements} />
          </>
        ) : (
          <Announcements onBack={navigateToHome} />
        )}
      </main>

      {/* Footer */}
      <Footer
        currentView={currentView}
        onNavigate={handleNavigate}
        onNavigateToAnnouncements={navigateToAnnouncements}
      />
    </div>
  );
}

export default App;

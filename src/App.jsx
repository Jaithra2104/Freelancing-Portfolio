import { useState, useEffect } from 'react';
import './index.css';
import BackgroundEffects from './components/ui/BackgroundEffects';
import ScrollProgress from './components/ui/ScrollProgress';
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

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#announcements') {
        setCurrentView('announcements');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setCurrentView('home');
        // If there's an anchor hash, scroll to it after rendering
        if (hash) {
          setTimeout(() => {
            const id = hash.replace('#', '');
            const el = document.getElementById(id);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 100);
        }
      }
    };

    // Initial check on mount
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToAnnouncements = () => {
    window.location.hash = '#announcements';
  };

  const navigateToHome = () => {
    window.location.hash = '#';
  };

  return (
    <div className="relative min-h-screen bg-bg-primary text-text-primary overflow-x-hidden">
      {/* SEO — Structured Data & Dynamic Head */}
      <JsonLd />
      <SEOHead currentView={currentView} />

      {/* Skip Navigation — Accessibility */}
      <a
        href="#main-content"
        className="skip-nav"
      >
        Skip to main content
      </a>

      {/* Global background effects */}
      <BackgroundEffects />

      {/* Scroll progress indicator */}
      <ScrollProgress />

      {/* Navigation */}
      <Navbar currentView={currentView} />

      {/* Main content */}
      <main id="main-content" role="main" aria-label="Portfolio content">
        {currentView === 'home' ? (
          <>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Services />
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
      <Footer currentView={currentView} onNavigateToAnnouncements={navigateToAnnouncements} />
    </div>
  );
}

export default App;


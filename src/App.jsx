import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import './index.css';
import LiquidVerticalDeck from './components/ui/LiquidVerticalDeck';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Services from './components/sections/Services';
import LearningInPublic from './components/sections/LearningInPublic';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import Announcements from './components/sections/Announcements';
import AnnouncementPopup from './components/ui/AnnouncementPopup';
import JsonLd from './components/seo/JsonLd';
import SEOHead from './components/seo/SEOHead';

const PAGE_ORDER = [
  'hero',
  'about',
  'experience',
  'skills',
  'projects',
  'services',
  'learning-in-public',
  'testimonials',
  'contact',
];

function getInitialPageIndex() {
  if (typeof window === 'undefined') return 0;
  const hash = window.location.hash.replace('#', '');
  const idx = PAGE_ORDER.indexOf(hash);
  return idx >= 0 ? idx : 0;
}

function getInitialView() {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#announcements' ? 'announcements' : 'home';
}

function App() {
  const [currentView, setCurrentView] = useState(getInitialView);
  const [activePageIndex, setActivePageIndex] = useState(getInitialPageIndex);
  const deckRef = useRef(null);

  // Keep browser hash in sync with active vertical page
  const handlePageIndexChange = useCallback((index) => {
    setActivePageIndex(index);
    const id = PAGE_ORDER[index];
    if (id && id !== 'hero') {
      window.history.replaceState(null, '', `#${id}`);
    } else {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  // Respond to browser back/forward hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#announcements') {
        setCurrentView('announcements');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setCurrentView('home');
        const id = hash.replace('#', '');
        const idx = PAGE_ORDER.indexOf(id);
        if (idx >= 0) {
          setActivePageIndex(idx);
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Unified navigator across full-screen vertical pages & Announcements view
  const handleNavigate = useCallback(
    (href = '#hero') => {
      if (href === '#announcements') {
        window.history.pushState(null, '', '#announcements');
        setCurrentView('announcements');
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      const id = href === '#' || !href ? 'hero' : href.replace('#', '');
      const targetIdx = PAGE_ORDER.indexOf(id);

      if (currentView === 'announcements') {
        window.history.pushState(
          null,
          '',
          id === 'hero' ? window.location.pathname : `#${id}`
        );
        setActivePageIndex(targetIdx >= 0 ? targetIdx : 0);
        setCurrentView('home');
        return;
      }

      if (targetIdx >= 0) {
        if (deckRef.current?.goTo) {
          deckRef.current.goTo(targetIdx);
        } else {
          setActivePageIndex(targetIdx);
        }
      }
    },
    [currentView]
  );

  const navigateToAnnouncements = useCallback(() => {
    handleNavigate('#announcements');
  }, [handleNavigate]);

  const navigateToHome = useCallback(() => {
    handleNavigate('#hero');
  }, [handleNavigate]);

  // Exact vertical full-screen page order requested:
  // 1. Intro -> 2. Complete Introduction -> 3. Educational Journey -> 4. Skills -> 5. Projects -> 6. Remaining sections
  const pages = useMemo(
    () => [
      {
        id: 'hero',
        label: 'Intro',
        background: '#d5e6f4',
        content: <Hero onNavigate={handleNavigate} />,
      },
      {
        id: 'about',
        label: 'About',
        background: '#f2f6fb',
        content: <About />,
      },
      {
        id: 'experience',
        label: 'Journey',
        background: '#f3e7dc',
        content: <Experience />,
      },
      {
        id: 'skills',
        label: 'Skills',
        background: '#d9eee6',
        content: <Skills />,
      },
      {
        id: 'projects',
        label: 'Projects',
        background: '#e0e3f7',
        content: <Projects />,
      },
      {
        id: 'services',
        label: 'Services',
        background: '#dce8f5',
        content: <Services onNavigate={handleNavigate} />,
      },
      {
        id: 'learning-in-public',
        label: 'Activity',
        background: '#edf2f7',
        content: <LearningInPublic />,
      },
      {
        id: 'testimonials',
        label: 'Feedback',
        background: '#e3e6f6',
        content: <Testimonials />,
      },
      {
        id: 'contact',
        label: 'Contact',
        background: '#eef2f7',
        content: (
          <div className="w-full">
            <Contact />
            <Footer
              currentView={currentView}
              onNavigate={handleNavigate}
              onNavigateToAnnouncements={navigateToAnnouncements}
              compact
            />
          </div>
        ),
      },
    ],
    [currentView, handleNavigate, navigateToAnnouncements]
  );

  const activePageId = PAGE_ORDER[activePageIndex] || 'hero';

  return (
    <div className="relative min-h-screen bg-bg-primary text-text-primary overflow-x-hidden">
      {/* SEO — Structured Data & Dynamic Head */}
      <JsonLd />
      <SEOHead currentView={currentView} />

      {/* Skip Navigation — Accessibility */}
      <a href="#main-content" className="skip-nav">
        Skip to main content
      </a>

      {/* Floating Navigation Capsule */}
      <Navbar
        currentView={currentView}
        activePageId={activePageId}
        onNavigate={handleNavigate}
      />

      {/* Main content */}
      <main id="main-content" role="main" aria-label="Portfolio content">
        {currentView === 'home' ? (
          <>
            <LiquidVerticalDeck
              pages={pages}
              activeIndex={activePageIndex}
              onIndexChange={handlePageIndexChange}
              controlRef={deckRef}
              duration={920}
              showRail
              showCounter
            />

            {/* Floating Announcement Popup */}
            <AnnouncementPopup onOpen={navigateToAnnouncements} />
          </>
        ) : (
          <div className="min-h-screen bg-[#e8f0fb]">
            <Announcements onBack={navigateToHome} />
            <Footer
              currentView={currentView}
              onNavigate={handleNavigate}
              onNavigateToAnnouncements={navigateToAnnouncements}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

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
import JsonLd from './components/seo/JsonLd';
import SEOHead from './components/seo/SEOHead';
import AirGestureButton from './components/air-gesture/AirGestureButton';
import AirGesturePanel from './components/air-gesture/AirGesturePanel';
import GestureGuideHUD from './components/air-gesture/GestureGuideHUD';
import VirtualCursor from './components/air-gesture/VirtualCursor';
import { useAirGesture } from './hooks/useAirGesture';
import AIAssistantWidget from './components/ai-assistant/AIAssistantWidget';
import { useAIAssistant } from './hooks/useAIAssistant';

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

function App() {
  const [activePageIndex, setActivePageIndex] = useState(getInitialPageIndex);
  const [isGesturePanelOpen, setIsGesturePanelOpen] = useState(false);
  const deckRef = useRef(null);

  // Keep browser hash in sync with active full-screen page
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
      const id = window.location.hash.replace('#', '');
      const idx = PAGE_ORDER.indexOf(id);
      if (idx >= 0) {
        setActivePageIndex(idx);
      } else {
        setActivePageIndex(0);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Unified page navigator using horizontal LiquidVerticalDeck wipe
  const handleNavigate = useCallback((href = '#hero') => {
    const id = href === '#' || !href ? 'hero' : href.replace('#', '');
    const targetIdx = PAGE_ORDER.indexOf(id);
    if (targetIdx >= 0) {
      if (deckRef.current?.goTo) {
        deckRef.current.goTo(targetIdx);
      } else {
        setActivePageIndex(targetIdx);
      }
    }
  }, []);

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
            <Footer onNavigate={handleNavigate} compact />
          </div>
        ),
      },
    ],
    [handleNavigate]
  );

  const activePageId = PAGE_ORDER[activePageIndex] || 'hero';

  const airGesture = useAirGesture({
    pageOrder: PAGE_ORDER,
    activePageIndex,
    onNavigate: handleNavigate,
  });

  const aiAssistant = useAIAssistant({
    onNavigate: handleNavigate,
  });

  return (
    <div className="relative min-h-screen bg-bg-primary text-text-primary overflow-x-hidden">
      {/* SEO — Structured Data & Dynamic Head */}
      <JsonLd />
      <SEOHead />

      {/* Skip Navigation — Accessibility */}
      <a href="#main-content" className="skip-nav">
        Skip to main content
      </a>

      {/* Floating Navigation Capsule */}
      <Navbar activePageId={activePageId} onNavigate={handleNavigate} />

      {/* Main full-screen liquid page deck */}
      <main id="main-content" role="main" aria-label="Portfolio content">
        <LiquidVerticalDeck
          pages={pages}
          activeIndex={activePageIndex}
          onIndexChange={handlePageIndexChange}
          controlRef={deckRef}
          duration={920}
          showRail
          showCounter
        />
      </main>

      {/* Air Gesture Control + Air Mouse (opt-in, local-only) */}
      <GestureGuideHUD
        isEnabled={airGesture.isEnabled}
        isPaused={airGesture.isPaused}
        handDetected={airGesture.handDetected}
        detectedGesture={airGesture.detectedGesture}
        statusMessage={airGesture.statusMessage}
        hoverLabel={airGesture.hoverLabel}
        onTogglePause={airGesture.togglePause}
        onStop={airGesture.stopAirGestureMode}
      />
      <VirtualCursor cursor={airGesture.cursor} />
      <AirGestureButton
        isEnabled={airGesture.isEnabled}
        isPaused={airGesture.isPaused}
        isInitializing={airGesture.isInitializing}
        isPanelOpen={isGesturePanelOpen}
        onClick={() => setIsGesturePanelOpen((prev) => !prev)}
      />
      <AirGesturePanel
        isOpen={isGesturePanelOpen}
        onClose={() => setIsGesturePanelOpen(false)}
        videoRef={airGesture.videoRef}
        isEnabled={airGesture.isEnabled}
        isPaused={airGesture.isPaused}
        isInitializing={airGesture.isInitializing}
        permissionState={airGesture.permissionState}
        detectedGesture={airGesture.detectedGesture}
        handDetected={airGesture.handDetected}
        lastAction={airGesture.lastAction}
        error={airGesture.error}
        perfWarning={airGesture.perfWarning}
        isSupported={airGesture.isSupported}
        onStart={airGesture.start}
        onStop={airGesture.stop}
        onTogglePause={airGesture.togglePause}
      />

      {/* Multilingual Conversational AI Portfolio Agent (opt-in) */}
      <AIAssistantWidget
        isOpen={aiAssistant.isOpen}
        onToggle={() => aiAssistant.setIsOpen((prev) => !prev)}
        status={aiAssistant.status}
        messages={aiAssistant.messages}
        transcript={aiAssistant.transcript}
        language={aiAssistant.language}
        error={aiAssistant.error}
        isSpeechSupported={aiAssistant.isSpeechSupported}
        onSendMessage={aiAssistant.sendMessage}
        onStartListening={aiAssistant.startListening}
        onStopListening={aiAssistant.stopListening}
        onClear={aiAssistant.clearConversation}
      />
    </div>
  );
}

export default App;

import { useState, useEffect, useCallback, useRef } from 'react';
import { FiMenu } from 'react-icons/fi';
import PillNav from '../ui/PillNav';

const NAV_ITEMS = [
  { label: 'Intro', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const LogoMark = (
  <svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true">
    <circle cx="16" cy="16" r="15" fill="#0f172a" />
    <text
      x="16"
      y="20.5"
      textAnchor="middle"
      fontFamily="Plus Jakarta Sans, Inter, sans-serif"
      fontWeight="800"
      fontSize="12"
      fill="#ffffff"
      letterSpacing="-0.5"
    >
      JA
    </text>
  </svg>
);

/**
 * Floating PillNav that:
 * - Shows on the Intro page by default
 * - Smoothly disappears after scrolling/navigating away so pages stay pure & unobstructed
 * - Summons back instantly when moving the cursor near the top edge, scrolling up,
 *   pressing Escape/Tab, or tapping the minimal top "Menu" trigger pill.
 */
const Navbar = ({ activePageId = 'hero', onNavigate }) => {
  const [revealed, setRevealed] = useState(activePageId === 'hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const hideTimerRef = useRef(null);
  const prevPageRef = useRef(activePageId);

  const scheduleHide = useCallback((delay = 900) => {
    clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setRevealed(false);
    }, delay);
  }, []);

  // Auto-hide shortly after transitioning to any non-hero page; show on Intro
  useEffect(() => {
    clearTimeout(hideTimerRef.current);
    if (prevPageRef.current !== activePageId) {
      prevPageRef.current = activePageId;
      if (activePageId === 'hero') {
        hideTimerRef.current = setTimeout(() => setRevealed(true), 0);
      } else {
        hideTimerRef.current = setTimeout(() => setRevealed(false), 1100);
      }
    }
    return () => clearTimeout(hideTimerRef.current);
  }, [activePageId]);

  // Summon on cursor near top edge or scrolling upward
  useEffect(() => {
    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      if (e.clientY <= 84) {
        clearTimeout(hideTimerRef.current);
        setRevealed(true);
      } else if (activePageId !== 'hero' && !hovered && !menuOpen && e.clientY > 120) {
        scheduleHide(700);
      }
    };

    const onWheel = (e) => {
      if (Math.abs(e.deltaY) < 6) return;
      if (e.deltaY < -14) {
        // Scrolling up summons the navbar briefly
        clearTimeout(hideTimerRef.current);
        setRevealed(true);
        if (activePageId !== 'hero' && !hovered && !menuOpen) {
          scheduleHide(2200);
        }
      } else if (e.deltaY > 18 && activePageId !== 'hero' && !hovered && !menuOpen) {
        // Scrolling down smoothly tucks the navbar away
        scheduleHide(260);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('wheel', onWheel);
    };
  }, [activePageId, hovered, menuOpen, scheduleHide]);

  const handleItemClick = useCallback(
    (item, _idx, event) => {
      event?.preventDefault();
      if (onNavigate) {
        onNavigate(item.href);
      } else {
        window.location.assign(item.href);
      }
      if (item.href !== '#hero') {
        scheduleHide(900);
      }
    },
    [onNavigate, scheduleHide]
  );

  const handleLogoClick = useCallback(
    (event) => {
      event?.preventDefault();
      if (onNavigate) {
        onNavigate('#hero');
      } else {
        window.location.assign('#hero');
      }
      setRevealed(true);
    },
    [onNavigate]
  );

  const isVisible = revealed || hovered || menuOpen || activePageId === 'hero';
  const activeHref = `#${activePageId}`;

  return (
    <>
      <header
        role="banner"
        onMouseEnter={() => {
          clearTimeout(hideTimerRef.current);
          setHovered(true);
          setRevealed(true);
        }}
        onMouseLeave={() => {
          setHovered(false);
          if (activePageId !== 'hero' && !menuOpen) {
            scheduleHide(750);
          }
        }}
        onFocusCapture={() => {
          clearTimeout(hideTimerRef.current);
          setRevealed(true);
        }}
        className={`fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 flex justify-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isVisible
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-[135%] opacity-0 pointer-events-none'
        }`}
      >
        <PillNav
          logo={LogoMark}
          logoAlt="Jaithra Addepalli — Home"
          logoHref="#hero"
          onLogoClick={handleLogoClick}
          items={NAV_ITEMS}
          activeHref={activeHref}
          onItemClick={handleItemClick}
          onMenuToggle={setMenuOpen}
          theme="light"
          itemStyle="pill"
          hoverEffect="fill"
          indicator="dot"
          layout="split"
          surface="glass"
          size="md"
          bounce={0.3}
          stretch={0.5}
          collapse="auto"
          intro
        />
      </header>

      {/* Minimal summon pill when navbar is tucked away (great for touch/mobile & quick call) */}
      <button
        type="button"
        onClick={() => {
          clearTimeout(hideTimerRef.current);
          setRevealed(true);
        }}
        aria-label="Show navigation bar"
        className={`fixed top-3.5 left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/90 shadow-sm text-slate-700 hover:text-accent hover:border-blue-300 font-mono text-[11px] font-semibold transition-all duration-300 ${
          !isVisible
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-10 opacity-0 pointer-events-none'
        }`}
      >
        <FiMenu size={12} />
        <span>Menu</span>
      </button>
    </>
  );
};

export default Navbar;

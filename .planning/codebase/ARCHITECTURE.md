# Application Architecture

**Project:** Jaithra Addepalli Portfolio  
**Mapped At:** 2026-11-14

---

## 1. Architectural Overview

The application is structured as a client-side Single-Page Application (SPA) prioritizing visual fluidity, low latency, and zero-overhead routing. Rather than utilizing heavy client routers (such as `react-router-dom`), it uses a lightweight **Hash-Based View Controller** integrated directly into `App.jsx`.

```
                    ┌─────────────────────────┐
                    │      index.html         │
                    └────────────┬────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │       main.jsx          │
                    └────────────┬────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │       App.jsx           │
                    │  (State: currentView)   │
                    └──────┬───────────┬──────┘
                           │           │
       ┌───────────────────┴──┐     ┌──┴───────────────────┐
       ▼                      ▼     ▼                      ▼
┌──────────────┐     ┌─────────────┐ ┌────────────────┐ ┌──────────────┐
│  Global UI   │     │  SEO/Meta   │ │  'home' View   │ │'announcements│
│- Background  │     │- SEOHead    │ │- Hero          │ │  View'       │
│- ScrollProg  │     │- JsonLd     │ │- About         │ │- Search      │
│- Navbar      │     └─────────────┘ │- Skills        │ │- Filter Tabs │
│- Footer      │                     │- Projects      │ │- Cards       │
└──────────────┘                     │- Services      │ └──────────────┘
                                     │- Experience    │
                                     │- LearningInPub │
                                     │- Testimonials  │
                                     │- Contact       │
                                     │- Popup Modal   │
                                     └────────────────┘
```

---

## 2. Component Hierarchy & Layout

### 2.1 Root Wrappers
- **`src/main.jsx`**: Initializes the React 19 root (`createRoot`) wrapped in `StrictMode`.
- **`src/App.jsx`**: Top-level coordinator. Maintains the active view state (`currentView`: `'home'` vs `'announcements'`), orchestrates background canvas layers, listens to window hash changes, and handles smooth scroll navigation.

### 2.2 Global Layers (Omnipresent)
- **`SEOHead.jsx`**: Imperatively updates `document.title`, canonical links, Open Graph, and Twitter metadata on view switches without external libraries.
- **`JsonLd.jsx`**: Injects Schema.org `Person` and `WebSite` JSON-LD structured data into the DOM head.
- **`BackgroundEffects.jsx`**: Renders fixed background blur orbs and a spring-interpolated ambient mouse follower.
- **`ScrollProgress.jsx`**: Fixed top progress bar reflecting document scroll percentage.
- **`Navbar.jsx`**: Fixed glassmorphism navigation header with active section spy, mobile drawer, and hash link handlers.
- **`Footer.jsx`**: Bottom branding, navigation shortcuts, and social links.

### 2.3 Main Content Views

#### View A: Home (`currentView === 'home'`)
1. **`Hero.jsx`**: Interactive hero presentation featuring:
   - Parallax mouse-driven spring layers (`useSpring`, `useTransform`).
   - TypeAnimation rotating roles (Python Developer, Full Stack Developer, AI Automation).
   - Quick action CTA buttons (View Work, Contact).
2. **`About.jsx`**: Bio summary, key career metrics, 3D interactive tilt image, and bullet points.
3. **`Skills.jsx`**: Categorized technical stacks (Frontend, Backend, Database, AI/Automation, Developer Tools) with icon accents.
4. **`Projects.jsx`**: 3D interactive spotlight cards featuring modal preview for video recordings, GitHub repositories, and feature breakdowns.
5. **`Services.jsx`**: 3D tilt cards outlining freelance service offerings (Full-stack apps, AI automation, APIs, College projects).
6. **`Experience.jsx`**: Timeline highlighting development journey and continuous learning.
7. **`LearningInPublic.jsx`**: Live developer dashboard fetching LeetCode API statistics, calendar heatmaps, and language usage.
8. **`Testimonials.jsx`**: Carousel review showcase with star ratings and client/student feedback.
9. **`Contact.jsx`**: Contact form communicating with Web3Forms API, social handles, and availability indicator.
10. **`AnnouncementPopup.jsx`**: Floating bottom-right announcement card with 2-second delay and `sessionStorage` dismiss memory.

#### View B: Announcements (`currentView === 'announcements'`)
- **`Announcements.jsx`**: Full-screen dedicated directory offering real-time search, category filtering (Courses, Notes, Resources), and resource links.

---

## 3. State Management Patterns

The codebase avoids heavy global stores (Redux, Zustand) in favor of localized, purpose-driven state:
1. **URL Hash Routing State (`App.jsx`):**
   - Listens to `window.addEventListener('hashchange', ...)`.
   - Synchronizes URL hash (`#announcements` vs `#`, `#about`, etc.) with `currentView`.
2. **Interactive Physics State (`framer-motion`):**
   - Coordinates `useMotionValue`, `useSpring`, and `useTransform` within individual components (`Hero`, `About`, `Projects`, `Services`, `Experience`, `BackgroundEffects`).
3. **Session Persistence (`AnnouncementPopup.jsx`):**
   - Reads and writes dismissal tokens to `sessionStorage` (`announcement-dismissed-${id}`) to prevent nuisance popups during active sessions.
4. **Form Lifecycle State (`Contact.jsx`):**
   - Finite state machine (`idle` -> `loading` -> `success` | `error` -> `idle`) managing form field data, validation, and submission feedback.

---

## 4. Performance & Rendering Strategy

- **Granular Manual Chunking:** `vite.config.js` splits React/ReactDOM core, Framer Motion, and React Icons into separate bundles.
- **Hardware Acceleration:** Framer Motion components utilize GPU-accelerated CSS properties (`transform`, `translate3d`, `opacity`).
- **Asset Loading Optimization:**
  - Critical fonts preconnected in `index.html`.
  - External CDNs (Cloudinary, Unsplash) pre-resolved via DNS prefetch.
  - Video previews streamed via external CDN rather than bundled locally.
- **Viewport-Triggered Animations:** `whileInView` with `viewport={{ once: true }}` guarantees animations only run when visible and do not re-trigger needlessly on subsequent scrolls.

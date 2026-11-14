# Phase 4 Plan: Projects Showcase & Modal Enhancements

**Phase:** 04 — Projects Showcase & Modal Enhancements  
**Status:** Ready to Execute  
**Date:** 2026-11-14  
**Dependencies:** Phase 01 (Design System & Shell), Phase 02 (Hero & About), Phase 03 (Skills & Experience)

---

## 1. Overview & Objectives

Transform the projects showcase (`src/components/sections/Projects.jsx`) and its interactive case study modal into an editorial-grade, human-designed portfolio centerpiece.

### Key Objectives:
1. **Light Editorial Card Design:** Replace dark glassmorphism and AI-tropes (3D mouse-tracking tilt, rotating spring transforms, neon radial spotlight gradient) with clean, tactile warm light cards (`bg-white rounded-3xl border border-stone-200/90 shadow-sm hover:shadow-card-hover`).
2. **Balanced 3-Column Grid:** Present the 3 flagship projects (**Friday**, **Taskora**, **Smart Rank**) side by side on desktop (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8`) with equal visual importance.
3. **Dual Action Triggers:** Enable users to either click directly on GitHub/Demo links in the card footer OR click the card / "Explore Details" trigger to open the in-depth Case Study modal.
4. **Integrated Media & Case Study Modal:** Overhaul the modal with a warm frosted backdrop (`bg-stone-900/40 backdrop-blur-md`), warm sand problem & solution cards (`bg-[#f7f5ee]`), terracotta feature checkmarks (`FiCheckCircle`), prominent responsive video demo player, and an implementation screenshots gallery grid.
5. **Accessibility & Usability:** Support keyboard `Escape` dismissal, focus capture, clean scroll lock handling, and responsive layout scaling across all devices.

---

## 2. Plan Execution Steps

### Step 1: Overhaul `ProjectCard` in `src/components/sections/Projects.jsx`
- Remove:
  - `useMotionValue`, `useTransform`, `useSpring`, `rotateX`, `rotateY` 3D tilt tracking.
  - Radial gradient spotlight hover element (`radial-gradient(200px circle at...)`).
  - Dark `glass-card`, `bg-bg-card`, and `text-text-*` legacy utility classes.
- Implement:
  - Container: `bg-white rounded-3xl border border-stone-200/90 shadow-sm hover:shadow-card-hover hover:border-stone-300 transition-all duration-300 overflow-hidden flex flex-col justify-between group cursor-pointer`.
  - Media banner:
    - 16:9 aspect ratio image frame with gentle hover zoom (`group-hover:scale-102 transition-transform duration-500 ease-out`).
    - Status pill top-left: `bg-white/95 border border-stone-200 text-stone-700 font-mono text-[10px] uppercase font-semibold px-2.5 py-1 rounded-full shadow-2xs`.
    - Timeline pill top-right: `bg-stone-900/75 text-white font-mono text-[10px] px-2.5 py-1 rounded-full backdrop-blur-xs`.
  - Content body:
    - Category & year: `text-accent font-mono text-[11px] font-semibold uppercase tracking-wider mb-1.5`.
    - Project title: `font-display font-bold text-stone-900 text-lg group-hover:text-accent transition-colors leading-snug mb-2`.
    - Tagline / Summary: `text-stone-600 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4`.
    - Technology tags: Clean warm sand pills (`bg-[#f7f5ee] border border-stone-200/80 text-stone-700 text-xs font-mono font-medium px-2.5 py-0.5 rounded-full`).
  - Card footer (Dual Action):
    - Left side: External GitHub link with `FiGithub` (`hover:text-accent text-stone-600 text-xs font-semibold inline-flex items-center gap-1.5`) with `e.stopPropagation()` so clicking GitHub directly navigates without opening the modal.
    - Right side: "Explore Details" trigger with `FiArrowRight` (`text-accent text-xs font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform`).

### Step 2: Overhaul `CaseStudyPanel` Modal in `src/components/sections/Projects.jsx`
- Replace dark modal with warm light dialog:
  - Backdrop: `fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6 bg-stone-900/40 backdrop-blur-md`.
  - Dialog container: `relative bg-white rounded-3xl border border-stone-200 shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto z-[210] p-6 sm:p-8`.
  - Close button: `absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 hover:text-stone-900 transition-colors flex items-center justify-center z-20`.
  - Add `useEffect` listener for `Escape` key and body scroll lock (`overflow: hidden`).
- Content hierarchy inside modal:
  1. Header: Status badge, category pill, project title in `Plus Jakarta Sans`, tagline, and timeline/metric badges.
  2. Problem & Solution split: Two warm sand cards (`bg-[#f7f5ee] rounded-2xl p-4 border border-stone-200/80`).
  3. Description narrative: `text-stone-700 text-sm leading-relaxed`.
  4. Key Features checklist: Grid of cards with `FiCheckCircle` in terracotta `#c2410c`.
  5. Video Demo player: Prominent `<video controls playsInline>` with poster image, rounded-2xl border, and fallback placeholder.
  6. Implementation Views Gallery: Grid of screenshots with clean rounded corners and zoom-on-hover.
  7. Full tech stack tags: Warm sand pills with stone borders.
  8. Action links: `.btn-primary` (Live Demo or GitHub) and `.btn-secondary` (Source Code) buttons.

### Step 3: Polish Section Header & Global GitHub CTA in `src/components/sections/Projects.jsx`
- Section container: `section-padding relative`.
- `SectionHeader`:
  - `label="Featured Work"`
  - `title={<>Engineered Systems & <span className="text-accent">Selected Projects</span></>}`
  - `subtitle="A curated showcase of production web applications, autonomous AI agents, and systems engineering."`
- Bottom CTA:
  - Minimal tactile button linking to `https://github.com/Jaithra2104` with `FiGithub` and text *"Explore full repository archive on GitHub"*.

### Step 4: Verification Gate
- Run `npm run build` in sandbox to verify clean Vite 8 production compilation.
- Run `npm run lint` in sandbox to verify 0 new ESLint errors.
- Commit all changes with `BypassSandbox: true`.
- Update `.planning/STATE.md` to mark Phase 4 as Completed.

---

## 3. Verification Criteria
- [ ] 3-column balanced grid displayed cleanly on desktop (`lg:grid-cols-3`).
- [ ] No residual dark glassmorphic styling or 3D tilt transforms.
- [ ] Both GitHub direct link and Case Study modal trigger work smoothly.
- [ ] Case study modal opens and displays project details, problem/solution, video, and screenshots in warm light theme.
- [ ] Keyboard `Escape` closes the modal.
- [ ] Production build (`npm run build`) succeeds.

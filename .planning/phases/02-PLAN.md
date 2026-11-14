# Phase 2 Execution Plan: Hero & About Me Redesign

**Phase:** 02 — Hero & About Me Redesign  
**Status:** Ready to Execute  
**Estimated Effort:** ~1 iteration  
**Context Reference:** [02-CONTEXT.md](file:///c:/Users/jaith/Desktop/Freelancing%20portfolio/.planning/phases/02-CONTEXT.md)  
**Parent Roadmap:** [ROADMAP.md](file:///c:/Users/jaith/Desktop/Freelancing%20portfolio/.planning/ROADMAP.md)

---

## 1. Objective

Transform the **Hero** and **About Me** sections from dark, animated cyberpunk layouts into an **ultra-minimal, human-crafted editorial presentation**. The new Hero focuses on high-impact typography with a confident static headline and tactile action buttons, eliminating all chaotic floating tech bubbles. The new About section features a sophisticated warm card with developer portrait, quick personal facts, and a structured narrative highlighting real-world engineering impact.

---

## 2. Target Files

| Action | File Path | Scope of Changes |
| :---: | :--- | :--- |
| **Modify** | `src/components/sections/Hero.jsx` | Implement ultra-minimal typographic hero, static headline, availability badge, high-contrast CTA buttons, circular social pills, and remove all floating badges/rings. |
| **Modify** | `src/components/sections/About.jsx` | Implement warm card with portrait and quick facts grid (Education, Location, Focus, Status), clean editorial narrative, 4 achievement checks, and remove 3D mouse tracking tilt. |

---

## 3. Step-by-Step Task Breakdown

### Task 1: Redesign Hero Section (`src/components/sections/Hero.jsx`)
- **File:** `src/components/sections/Hero.jsx`
- **Goal:** Replace legacy floating bubbles and typewriter with a spacious, centered typographic layout.
- **Specific Changes:**
  - Remove imports: `react-type-animation`, unused icons (`SiOpenai`, `SiQiskit`, `FiZap`), and mouse parallax spring hooks.
  - Retain imports: `motion`, `FiGithub`, `FiLinkedin`, `FiMail`, `FiArrowDown`, `FiDownload`, `FiArrowUpRight`, `SiLeetcode`.
  - Component Layout:
    - Root container: `relative min-h-[90vh] sm:min-h-screen flex items-center justify-center pt-24 sm:pt-28 pb-16 px-4`.
    - Availability status badge:
      ```jsx
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100/90 border border-stone-200/80 shadow-sm mb-6">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-stone-700 text-xs font-medium">Available for freelance projects & roles</span>
      </div>
      ```
    - Personal Name:
      ```jsx
      <h1 className="font-display font-extrabold text-stone-900 text-5xl sm:text-7xl lg:text-8xl tracking-tight mb-4">
        Jaithra Addepalli<span className="text-accent">.</span>
      </h1>
      ```
    - Confident Static Role / Subtitle:
      ```jsx
      <p className="font-display font-semibold text-stone-800 text-xl sm:text-2xl lg:text-3xl max-w-2xl mx-auto mb-4 tracking-tight">
        Python & Full Stack Developer building intelligent web applications, automation systems, and modern digital tools.
      </p>
      ```
    - Bio Summary:
      ```jsx
      <p className="text-stone-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-10">
        Specializing in clean Flask & Node backends, responsive React frontends, and custom automation workflows. Transforming complex requirements into reliable, production-ready software.
      </p>
      ```
    - CTA Action Buttons:
      - Primary button: `"View Selected Work"` (`.btn-primary` with `FiArrowUpRight`).
      - Secondary button: `"Let's Talk"` (`.btn-secondary`).
      - Resume link: `"Download Resume"` with `FiDownload`.
    - Social Links:
      - Circular buttons with clean hover lift: `w-10 h-10 rounded-full bg-white border border-stone-200 text-stone-600 hover:text-accent hover:border-accent shadow-sm flex items-center justify-center`.
    - Scroll hint:
      - Subtle down arrow linking smoothly to `#about`.

---

### Task 2: Redesign About Section (`src/components/sections/About.jsx`)
- **File:** `src/components/sections/About.jsx`
- **Goal:** Replace 3D tilt photo card with an elegant warm card holding developer portrait and quick facts, alongside an editorial narrative.
- **Specific Changes:**
  - Remove 3D mouse tracking hooks (`useMotionValue`, `rotateX`, `rotateY`, `glowX`).
  - Retain imports: `motion`, `FiCheck`, `FiMapPin`, `FiAward`, `FiCode`, `FiBookOpen`.
  - Two-Column Layout:
    - **Left Column (Developer Card & Quick Facts):**
      - Surface card: `bg-[#f7f5ee] rounded-3xl p-5 border border-stone-200/90 shadow-sm`.
      - Portrait frame: High-res image in a `rounded-2xl overflow-hidden border border-stone-200 shadow-sm aspect-[4/5] object-cover`.
      - Quick facts grid:
        ```jsx
        <div className="grid grid-cols-2 gap-2.5 mt-4 pt-4 border-t border-stone-200/80">
          <div className="bg-white rounded-xl p-3 border border-stone-200/70 shadow-xs">
            <span className="text-[11px] font-mono text-stone-500 uppercase block mb-0.5">Location</span>
            <span className="text-xs font-semibold text-stone-800">Hyderabad, IN</span>
          </div>
          <div className="bg-white rounded-xl p-3 border border-stone-200/70 shadow-xs">
            <span className="text-[11px] font-mono text-stone-500 uppercase block mb-0.5">Education</span>
            <span className="text-xs font-semibold text-stone-800">B.Tech CS / Eng</span>
          </div>
          <div className="bg-white rounded-xl p-3 border border-stone-200/70 shadow-xs">
            <span className="text-[11px] font-mono text-stone-500 uppercase block mb-0.5">Specialization</span>
            <span className="text-xs font-semibold text-stone-800">Python · Full Stack</span>
          </div>
          <div className="bg-white rounded-xl p-3 border border-stone-200/70 shadow-xs">
            <span className="text-[11px] font-mono text-stone-500 uppercase block mb-0.5">Status</span>
            <span className="text-xs font-semibold text-emerald-700">Open for Work</span>
          </div>
        </div>
        ```
    - **Right Column (Narrative & Achievements):**
      - Section header: Minimal line accent + uppercase `"ABOUT ME"` in `text-accent font-mono`.
      - Headline: `"I build software that solves practical problems."`
      - 3 clear narrative paragraphs:
        1. Passion for engineering from practical problem solving (Smart Rank college predictor, Friday voice assistant).
        2. Daily tech focus on clean Flask backends, responsive React frontends, and automation workflows.
        3. Mentorship & continuous learning: Active problem solver on LeetCode, mentoring students in Python and DSA.
      - 4 achievement highlights with Feather check icon (`FiCheck`):
        - Clean, production-ready Flask backends & React frontends
        - Custom automation scripts & AI workflow pipelines
        - Student & academic project mentorship with documented codebases
        - Transparent communication with predictable delivery timelines
      - Core Stack Tags:
        - Clean stone pills (`Python`, `Flask`, `React`, `MySQL`, `Tailwind CSS`, `REST APIs`, `n8n`).

---

### Task 3: Build Verification & Quality Gate
- **Commands:**
  ```bash
  npm run build
  npm run lint
  ```
- **Checks:**
  - [ ] Vite compiles cleanly with zero bundling errors.
  - [ ] No unused imports or variables introduced.
  - [ ] Hero and About sections render with high contrast, legible typography, and no layout shift.
  - [ ] Responsive stacking verified across mobile (<640px), tablet (768px), and desktop (>1024px).

---

## 4. Verification Criteria & Definition of Done

- **Visual Quality:** Hero looks clean, confident, and professional — zero floating bubble clichés.
- **About Card:** Developer photo looks integrated, clean, and warm; quick facts provide immediate credibility.
- **Clean Execution:** No new ESLint warnings or build regressions.
- **Ready for Phase 3:** Lays the ground for Phase 3 (Skills, Experience, Education & Achievements).

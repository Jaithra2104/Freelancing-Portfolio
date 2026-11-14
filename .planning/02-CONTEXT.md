# Phase 2 Context & Locked Decisions

**Phase:** 02 — Hero & About Me Redesign  
**Status:** Decisions Locked  
**Date:** 2026-11-14

---

## 1. Locked Design & Architectural Decisions

### 1.1 Hero Section: Ultra-Minimal Typographic Layout
- **Aesthetic:** Ultra-clean, modern, Swiss/editorial typography with generous whitespace.
- **Visual Clutter Elimination:**
  - Remove all 6 floating tech badges (Python, React, Flask, OpenAI, Zap, Qiskit) and their sine-wave parallax animations.
  - Remove concentric background rings and glowing gradient orbs.
  - Remove the rotating typewriter animation (`react-type-animation`).
- **Hero Content Structure:**
  1. **Availability Badge:** Clean, subtle pill badge at top:
     - Outer: `inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100 border border-stone-200/80`
     - Status: Gentle pulse green dot + `"Available for freelance projects & roles"` in stone-700 text.
  2. **Personal Name:**
     - `"Jaithra Addepalli"` in bold `font-display` (Plus Jakarta Sans) with crisp deep charcoal text (`text-stone-900`), large scale (`text-5xl sm:text-7xl lg:text-8xl`), with subtle terracotta accenting (`Jaithra Addepalli` with a refined dot or subtle gradient).
  3. **Role & Subtitle (Confident Static Headline):**
     - Permanent, bold headline:
       *"Python & Full Stack Developer building intelligent web applications, automation systems, and modern digital tools."*
     - Clear stone-700 text in `font-display font-semibold text-xl sm:text-2xl lg:text-3xl max-w-2xl mx-auto`.
  4. **Bio / Value Proposition:**
     - A concise 2-sentence summary:
       *"Specializing in clean Flask & Node backends, responsive React frontends, and custom automation workflows. Transforming complex requirements into reliable, production-ready software."*
     - Styled in `text-stone-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto`.
  5. **CTA Actions:**
     - High-contrast, tactile buttons:
       - Primary: `"View Selected Work"` (`.btn-primary` terracotta pill with subtle right arrow or external link icon).
       - Secondary: `"Let's Talk"` (`.btn-secondary` warm sand pill with stone border).
       - Tertiary: `"Download Resume"` (clean text button with download icon).
  6. **Social Connections:**
     - Minimal row of circular line icon buttons (GitHub, LinkedIn, LeetCode, Email) in clean white surfaces with subtle stone borders.
  7. **Scroll Indicator:**
     - Subtle down arrow line icon indicating scroll to About section.

---

### 1.2 About Section: Warm Card with Quick Details
- **Aesthetic:** Sophisticated editorial two-column layout.
- **Left Column: Developer Card with Quick Highlights:**
  - Warm sand surface card (`bg-surface rounded-3xl p-4 sm:p-5 border border-stone-200/90 shadow-sm`).
  - High-resolution photograph in a crisp rounded-2xl frame with warm border (no 3D mouse tracking or purple blur).
  - Quick detail pills/grid underneath the photo:
    - **Role:** Python & Full Stack Developer
    - **Location:** Hyderabad, India · Remote-friendly
    - **Focus:** Backend APIs, React, Automation & AI
    - **Availability:** Open for Select Engagements
- **Right Column: Personal Narrative & Capabilities:**
  - Section header: Minimal line accent + uppercase `"ABOUT ME"` in `text-accent font-mono`.
  - Headline: *"I build software that solves practical problems."*
  - Narrative paragraphs:
    - Origin story: Getting into coding by building real-world tools (Smart Rank college predictor, Friday desktop assistant).
    - Current engineering focus: Production Flask backends, clean React frontends, practical AI/automation workflows.
    - Mentorship & continuous learning: Active problem solver on LeetCode, mentoring students in Python and DSA.
  - Highlights list:
    - 4 structured achievement bullet points with clean Feather check icons (`FiCheck` in subtle stone/terracotta circle):
      - Clean, production-ready Flask backends & React frontends
      - Custom automation scripts & AI workflow pipelines
      - Student & academic project mentorship with documented codebases
      - Transparent communication with predictable delivery timelines
  - Core Stack Tags:
    - Minimalist pill badges: `Python`, `Flask`, `React`, `MySQL`, `Tailwind CSS`, `REST APIs`, `n8n`.

---

### 1.3 Iconography & Accents
- **Strictly Formal Line Icons:** Feather icons (`react-icons/fi`) exclusively.
- **No Emojis:** Zero emojis across Hero and About sections to preserve a crisp, high-end agency and professional engineering aesthetic.

---

## 2. Technical Implementation Boundaries

1. **`src/components/sections/Hero.jsx`:**
   - Remove unused imports: `react-type-animation`, unused Si icons (`SiOpenai`, `SiQiskit`, etc.), mouse parallax hooks.
   - Refactor into clean, lightweight component with Framer Motion entrance animations (`fade-in`, subtle `y` translate).
2. **`src/components/sections/About.jsx`:**
   - Remove 3D mouse tracking tilt logic (`useMotionValue`, `rotateX`, `rotateY`, `glowX`).
   - Implement clean warm card layout with quick detail metrics and narrative column.
3. **Verification:**
   - Run `npm run build` and `npm run lint` to confirm clean compilation and zero regressions.

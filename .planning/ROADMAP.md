# Project Roadmap: Premium Developer Portfolio Redesign

**Project:** Jaithra Addepalli Portfolio  
**Status:** In Progress (Planning Phase)  
**Methodology:** Standard GSD Phase Execution  
**Date:** 2026-11-14

---

## Roadmap Overview

```
Phase 1: Design System & Light Foundation
  └── Tailwind config, light tokens, typography, clean Navbar & Footer

Phase 2: Hero & About Me Redesign
  └── Human-crafted hero, typography, bio, CTA buttons, photo frame

Phase 3: Skills, Experience, Education & Achievements
  └── Categorized skills, timeline of milestones, academic credentials

Phase 4: Projects Showcase & Modal Enhancements
  └── Tactile project cards, tags, problem/solution copy, media modals

Phase 5: Contact Section, Announcements & Form Integration
  └── Clean light form, Web3Forms integration, social connections, announcements

Phase 6: Quality Gates, ESLint Resolution, CSP & Final Polish
  └── CSP fix in vercel.json, 0 lint errors, build verification, responsive QA
```

---

## Phase Details

### Phase 1: Design System & Light Foundation
- **Objective:** Establish the light-theme foundation, color palette, typography, and persistent shell components.
- **Key Deliverables:**
  - Update `tailwind.config.js` with warm off-white canvas (`#faf9f6`, `#f8f7f4`, `#ffffff`), zinc text scales, and soft natural shadows.
  - Refactor `src/index.css` to remove heavy dark glassmorphism and introduce clean light surface styles, accessible `.skip-nav`, and smooth scrollbars.
  - Redesign `src/components/layout/Navbar.jsx` with light frosted glass blur, refined links, and mobile drawer.
  - Redesign `src/components/layout/Footer.jsx` with minimalist typography and social links.
  - Update `src/components/ui/BackgroundEffects.jsx` to eliminate dark neon glows in favor of subtle, warm ambient accents.
- **Verification Gate:**
  - [ ] Page renders light theme without dark mode flashing or inverted text contrast.
  - [ ] Navbar sticky positioning, active section highlighting, and mobile menu function smoothly.
  - [ ] Footer renders properly across all viewport widths.

---

### Phase 2: Hero & About Me Redesign
- **Objective:** Re-engineer the Hero and About sections to deliver an authentic, human-designed first impression.
- **Key Deliverables:**
  - Redesign `src/components/sections/Hero.jsx`:
    - Clean typography with strong personal statement.
    - Availability status badge with subtle pulse indicator.
    - Tactile primary and secondary CTA buttons (View Work, Contact, Resume).
    - Subtle entrance animation (Framer Motion).
  - Redesign `src/components/sections/About.jsx`:
    - Clear narrative of software engineering journey and technical interests.
    - Highlights grid replacing legacy stat counters with meaningful insights.
    - Clean photo frame with warm shadow and border (removing aggressive 3D tilt).
- **Verification Gate:**
  - [ ] Hero visually communicates professional identity clearly and immediately.
  - [ ] CTAs scroll smoothly to `#projects` and `#contact`.
  - [ ] About section hierarchy and typography are comfortable to read.

---

### Phase 3: Skills, Experience, Education & Achievements
- **Objective:** Present technical competencies, career experience, and academic qualifications with high clarity.
- **Key Deliverables:**
  - Redesign `src/components/sections/Skills.jsx`:
    - Structured categories (Frontend, Backend & APIs, Databases, AI & Automation, Tools).
    - Clean pill/card layout emphasizing practical toolsets without neon progress bars.
  - Redesign `src/components/sections/Experience.jsx`:
    - Clean chronological cards detailing freelance work, internships, and student guidance.
  - Add/refine Education and Achievements components:
    - Display academic degree and technical milestones (e.g. Snowflake Cortex AI certification).
- **Verification Gate:**
  - [ ] All skill badges are cleanly aligned and legible.
  - [ ] Experience and Education milestones display clear chronological progression.
  - [ ] Layout stacks gracefully on mobile screens.

---

### Phase 4: Projects Showcase & Modal Enhancements
- **Objective:** Showcase key engineering projects with clean tactile cards, tags, and non-intrusive media previews.
- **Key Deliverables:**
  - Redesign `src/components/sections/Projects.jsx`:
    - Minimalist project cards for *Friday*, *Taskora*, *Smart Rank*, etc.
    - Clear problem/solution summaries, tech badges, and GitHub/Live links.
  - Refine modal viewing experience:
    - High-quality video/screenshot preview modal with clean exit controls and backdrop dimming.
- **Verification Gate:**
  - [ ] Project cards display all relevant metadata and external links.
  - [ ] Modal opens and closes smoothly with ESC key and backdrop click.
  - [ ] Cloudinary video streaming works without layout shift.

---

### Phase 5: Contact Section, Announcements & Form Integration
- **Objective:** Provide a seamless, professional contact channel and harmonize announcement features with the new design.
- **Key Deliverables:**
  - Redesign `src/components/sections/Contact.jsx`:
    - Clean light form inputs with subtle focus rings.
    - Web3Forms API dispatch with clear loading/success feedback.
    - Social links (Email, GitHub, LinkedIn, LeetCode) with refined hover states.
  - Redesign `src/components/sections/Announcements.jsx` & `AnnouncementPopup.jsx`:
    - Harmonize search, category filters, and modal popup with the warm light palette.
- **Verification Gate:**
  - [ ] Form submission dispatches correctly and shows success feedback.
  - [ ] Social links open target URLs in new tabs with security rel attributes.
  - [ ] Announcement popup honors session dismissal memory.

---

### Phase 6: Quality Gates, ESLint Resolution, CSP & Final Polish
- **Objective:** Address technical debt identified in codebase mapping, fix CSP headers, resolve all ESLint errors, and verify production deployment readiness.
- **Key Deliverables:**
  - Update `vercel.json` CSP header to allow `https://alfa-leetcode-api.onrender.com` in `connect-src`.
  - Fix ESLint errors (`react-hooks/immutability` with `window.location.hash`, unused variables, useEffect dependencies).
  - Execute `npm run lint` with 0 errors.
  - Execute `npm run build` and test production output with `npm run preview`.
  - Comprehensive responsive verification across mobile, tablet, laptop, and desktop viewports.
- **Verification Gate:**
  - [ ] `npm run lint` passes with 0 errors.
  - [ ] `npm run build` generates optimized chunks without errors.
  - [ ] No horizontal overflow or layout breakage on mobile devices.

# Phase 3 Execution Plan: Skills, Experience, Education & Achievements

**Phase:** 03 — Skills, Experience, Education & Achievements  
**Status:** Ready to Execute  
**Estimated Effort:** ~1 iteration  
**Context Reference:** [03-CONTEXT.md](file:///c:/Users/jaith/Desktop/Freelancing%20portfolio/.planning/phases/03-CONTEXT.md)  
**Parent Roadmap:** [ROADMAP.md](file:///c:/Users/jaith/Desktop/Freelancing%20portfolio/.planning/ROADMAP.md)

---

## 1. Objective

Elevate the **Skills**, **Experience**, and **Education** sections to the warm editorial light aesthetic. This replaces arbitrary fake skill percentage bars with categorized capability cards, re-architects the Experience section into a comprehensive two-column **Journey** layout (Work Experience on the left, Academic Education & Certifications on the right), highlights verified credentials (Snowflake Cortex AI), and integrates an active research callout.

---

## 2. Target Files

| Action | File Path | Scope of Changes |
| :---: | :--- | :--- |
| **Modify** | `src/data/skills.js` | Restructure skills into 5 practical domains; eliminate fake percentage numbers (`level: 90`). |
| **Modify** | `src/components/sections/Skills.jsx` | Build clean capability cards with domain icons, tags, and descriptive focus; resolve unused `index` ESLint error. |
| **Create** | `src/data/education.js` | Create structured dataset for academic education, coursework, and verified certifications. |
| **Modify** | `src/data/experience.js` | Refine professional and freelance milestones with clean bullets and tech stacks. |
| **Modify** | `src/components/sections/Experience.jsx` | Overhaul into two-column Journey section (Experience Left, Education & Certifications Right); eliminate 3D tilt. |

---

## 3. Step-by-Step Task Breakdown

### Task 1: Restructure Skills Data Model (`src/data/skills.js`)
- **File:** `src/data/skills.js`
- **Goal:** Group skills by domain and provide descriptive context instead of arbitrary progress bars.
- **Domains:**
  1. **Frontend Development:** React 19, JavaScript (ES6+), Tailwind CSS, HTML5 & CSS3, Framer Motion, Responsive UI.
  2. **Backend & APIs:** Python, Flask, RESTful APIs, Node.js Basics, Session Authentication, SQLite.
  3. **Databases & Data Modeling:** MySQL, SQLite, Relational Schema Design, Query Optimization.
  4. **Automation & AI Systems:** n8n Workflows, Python Scripting, SpeechRecognition, OpenAI API, Task Scheduling.
  5. **Developer Tooling:** Git & GitHub, Vite, Postman, Linux CLI, ESLint, Vercel Deployment.

---

### Task 2: Redesign Skills Component (`src/components/sections/Skills.jsx`)
- **File:** `src/components/sections/Skills.jsx`
- **Goal:** Overhaul the UI into warm capability cards without progress bars.
- **Specific Changes:**
  - Card style: `bg-[#f7f5ee] rounded-2xl p-6 border border-stone-200/90 shadow-xs`.
  - Icon badge: White circular container with domain Feather icon (`FiMonitor`, `FiServer`, `FiDatabase`, `FiCpu`, `FiTool`).
  - Tags layout: Clean white pills with subtle stone borders (`bg-white border border-stone-200/80 px-2.5 py-1 text-xs text-stone-700 font-medium rounded-md`).
  - Description: 1-sentence domain summary showing real-world capability.
  - Fix ESLint error: remove unused `index` prop.

---

### Task 3: Create Education & Certifications Dataset (`src/data/education.js`)
- **File:** `src/data/education.js`
- **Goal:** Provide structured data for academic qualifications and verified certificates.
- **Data Entities:**
  - `education`:
    - Degree: Bachelor of Technology (B.Tech) in Computer Science & Engineering
    - Institution: Engineering College, Hyderabad, India
    - Duration: 2021 — 2025
    - Focus: Core Computer Science, Software Engineering & Systems Development
    - Coursework: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks
  - `certifications`:
    - Snowflake Cortex AI — Agent Development Certification (July 2026, Link: `https://gfgcdn.com/tu/w02/`)
    - LeetCode 90+ Solved Milestone (Profile: `https://leetcode.com/u/jaithra2106/`)
    - Smart Rank EdTech Predictor (98% Cutoff Accuracy)

---

### Task 4: Refine Experience Dataset (`src/data/experience.js`)
- **File:** `src/data/experience.js`
- **Goal:** Present realistic freelance and project experience cleanly.
- **Milestones:**
  1. **Freelance Full-Stack & Automation Developer (2024 — Present):**
     - Building client web tools, custom Flask backends, and automation workflows.
  2. **AI & Desktop Automation Systems (2023 — 2024):**
     - Creating the *Friday* voice desktop assistant and n8n pipelines.
  3. **Student Project Mentorship & Demo Sessions (2023 — Present):**
     - Guiding engineering peers on Python, DSA fundamentals, and academic projects.

---

### Task 5: Re-architect Experience Component (`src/components/sections/Experience.jsx`)
- **File:** `src/components/sections/Experience.jsx`
- **Goal:** Overhaul into a comprehensive two-column Journey layout (`#experience`).
- **Specific Changes:**
  - Remove: 3D mouse tracking tilt, glowing radial background, and legacy card styles.
  - Section Header:
    - Label: `"Journey"`
    - Title: `"Experience & Academic Background"`
    - Subtitle: `"Professional milestones, freelance builds, academic education, and verified credentials."`
  - Two-Column Layout:
    - **Left Column (7 cols):** Work & Freelance Experience timeline.
      - Chronological cards with duration pill, role title, context, accomplishment check items, and tech tags.
    - **Right Column (5 cols):**
      - Academic Education card (B.Tech degree, location, core coursework).
      - Certifications & Credentials grid (Snowflake Cortex AI, LeetCode milestone with external verification links).
      - Compact Active Research callout (AI Agents, Quantum basics, Learning in Public).

---

### Task 6: Build Verification & Quality Gate
- **Commands:**
  ```bash
  npm run build
  npm run lint
  ```
- **Checks:**
  - [ ] Vite compiles cleanly with zero bundling errors.
  - [ ] The `Skills.jsx` unused `index` lint error is resolved.
  - [ ] Two-column Journey section stacks cleanly on mobile and displays side-by-side on desktop.
  - [ ] External credential links open target URLs in new tabs safely.

---

## 4. Verification Criteria & Definition of Done

- **No Fake Percentages:** Skills are represented through professional capability tags and domain descriptions.
- **Two-Column Journey:** Experience, Education, and Certifications coexist harmoniously under `#experience`.
- **Quality Gate:** Zero new lint errors, successful production build.
- **Ready for Phase 4:** Lays the ground for Phase 4 (Projects Showcase & Modal Enhancements).

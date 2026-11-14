# Phase 3 Context & Locked Decisions

**Phase:** 03 — Skills, Experience, Education & Achievements  
**Status:** Decisions Locked  
**Date:** 2026-11-14

---

## 1. Locked Design & Architectural Decisions

### 1.1 Skills Section: Categorized Capability Cards
- **Aesthetic:** Clean, editorial design removing all artificial progress percentage bars (`90%`, `85%`) and glowing neon bars.
- **Categorization:**
  1. **Frontend Engineering:** React 19, JavaScript (ES6+), Tailwind CSS, HTML5/CSS3, Framer Motion, Responsive UI systems.
  2. **Backend & API Architecture:** Python, Flask, RESTful API Design, Node.js basics, Authentication & Sessions, Error Handling.
  3. **Databases & Data Modeling:** MySQL, SQLite, Relational Schema Design, Query Optimization, Database Migrations.
  4. **Automation & AI Integration:** n8n Workflow Automation, Web Scraping, SpeechRecognition, OpenAI API integration, Task Schedulers.
  5. **Developer Environment & Tooling:** Git & GitHub, Vite, Postman, Linux CLI, ESLint, Vercel Deployment.
- **Card Styling:**
  - Warm sand surface (`bg-[#f7f5ee]` with `border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-xs`).
  - Header: Domain icon (Feather icon `FiMonitor`, `FiServer`, `FiDatabase`, `FiCpu`, `FiTool` in a clean white circular badge) + Title in `font-display font-bold text-stone-900`.
  - Content: Contextual tags in clean white pills with subtle stone borders, accompanied by practical capability highlights.

---

### 1.2 Two-Column Journey Layout (Experience & Education)
- **Section ID:** `#experience` (accessible via navbar Journey link).
- **Layout Architecture:**
  - **Left Column: Professional & Freelance Experience:**
    - Clean chronological cards detailing roles:
      1. **Freelance Full-Stack & Automation Developer (2024 — Present):**
         - Building full-stack web applications, custom API integrations, and automation systems for clients with direct communication and predictable timelines.
      2. **AI & Desktop Automation Systems (2023 — 2024):**
         - Engineering desktop voice assistant prototypes (*Friday*), n8n workflow triggers, and background scraping scripts.
      3. **Student Project Lead & Technical Mentorship (2023 — Present):**
         - Mentoring engineering students in Python, Data Structures & Algorithms, and full-stack project architectures.
    - Card features: Role title, duration pill (`2024 — Present`), organization/context, bulleted accomplishments with clean stone markers, and tech stack tags.
  - **Right Column: Academic Education & Foundations:**
    - Structured academic card:
      - **Degree:** Bachelor of Technology (B.Tech) in Computer Science & Engineering
      - **Institution / Location:** Hyderabad, India
      - **Timeline:** 2021 — 2025 / Present
      - **Core Academics:** Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, Software Engineering.
      - **Academic Focus:** Application development, distributed systems, algorithmic problem solving.

---

### 1.3 Achievements & Certifications Grid
- **Showcase Format:** Clean credential card grid highlighting verified achievements:
  1. **Snowflake Cortex AI — Agent Development Certification:**
     - Issuer: Snowflake / Free Certification Program
     - Focus: Cortex AI, Generative AI applications, Agentic workflows, and Data Engineering.
     - Action: Verification / Credential link (`https://gfgcdn.com/tu/w02/`).
  2. **LeetCode Problem Solving Milestone:**
     - Metric: 90+ Problems Solved across Arrays, Hash Maps, Strings, Trees, and Algorithmic Logic.
     - Profile Link: `https://leetcode.com/u/jaithra2106/`.
  3. **Smart Rank — EdTech Admission Predictor Impact:**
     - Metric: 98% Cutoff Prediction Match assisting engineering admission applicants.
     - Repo: `https://github.com/Jaithra2104/college-predictor`.
- **Card Styling:** Clean white cards with issuer badge, date, credential title, verification link with external arrow icon.

---

### 1.4 Active Technical Interests (Compact Callout)
- A focused, elegant sub-card embedded in the Journey section highlighting active research areas:
  - **AI Agent Orchestration:** Exploring multi-agent patterns, n8n tool nodes, and LLM tool-calling.
  - **Quantum Computing Basics:** Introductory Qiskit circuits, gate operations, and quantum algorithms study.
  - **Learning in Public:** Consistent technical writing, GitHub open-source repositories, and study notes.

---

## 2. Technical Implementation Boundaries

1. **`src/data/skills.js`:** Update data model to remove arbitrary percentage numbers and structure around practical capabilities.
2. **`src/components/sections/Skills.jsx`:** Overhaul into clean capability cards with domain icons, tags, and zero progress bars. Fix unused `index` lint error.
3. **`src/data/experience.js` & `src/data/education.js`:** Organize experience, education, and certification datasets cleanly.
4. **`src/components/sections/Experience.jsx`:** Re-architect into a two-column Journey section (Experience Left, Education & Certifications Right) with technical exploration callout.
5. **Quality & Build Verification:** Run `npm run build` and `npm run lint`.

# Phase 4 Context & Locked Decisions

**Phase:** 04 — Projects Showcase & Modal Enhancements  
**Status:** Decisions Locked  
**Date:** 2026-11-14

---

## 1. Locked Design & Architectural Decisions

### 1.1 Project Cards & Showcase Grid
- **Layout:** Clean 3-Column Grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8`) giving balanced visual weight to the 3 featured works:
  1. **Friday — AI Voice Assistant:** Voice-driven desktop assistant with SpeechRecognition, Tkinter interface, and n8n workflow triggers.
  2. **Taskora — Productivity Platform:** Full-stack task management web app with Flask REST backend, MySQL database, and minimal React frontend.
  3. **Smart Rank — College Predictor:** EdTech cutoff matching engine using Flask, MySQL, and JavaScript with 98% prediction accuracy.
- **Card Styling:**
  - Surface: `bg-white rounded-3xl border border-stone-200/90 shadow-sm hover:shadow-card-hover hover:border-stone-300 transition-all duration-300 overflow-hidden flex flex-col justify-between group`.
  - Preview Image Frame:
    - 16:9 aspect ratio image frame (`rounded-t-3xl overflow-hidden relative`).
    - Subtle zoom on hover (`group-hover:scale-102 transition-transform duration-500 ease-out`).
    - Status Badge: Top-left pill (`bg-white/95 border border-stone-200 text-stone-700 font-mono text-[10px] uppercase font-semibold px-2.5 py-1 rounded-full shadow-2xs`).
    - Timeline Pill: Top-right pill (`bg-stone-900/70 text-white font-mono text-[10px] px-2.5 py-1 rounded-full backdrop-blur-xs`).
  - Card Body:
    - Category Tag: `text-accent font-mono text-[11px] font-semibold uppercase tracking-wider mb-1.5`.
    - Project Title: `font-display font-bold text-stone-900 text-lg group-hover:text-accent transition-colors leading-snug mb-2`.
    - Concise Summary: `text-stone-600 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4`.
    - Technology Tags: Clean warm sand pills (`bg-[#f7f5ee] border border-stone-200/80 text-stone-700 text-xs font-mono font-medium px-2.5 py-0.5 rounded-full`).
  - Card Footer (Dual Action):
    - Left Action: External GitHub link with icon (`hover:text-accent text-stone-600 text-xs font-semibold inline-flex items-center gap-1.5`).
    - Right Action: Case Study trigger button (`text-accent text-xs font-semibold inline-flex items-center gap-1 group/btn hover:translate-x-0.5 transition-transform`).

---

### 1.2 Case Study & Media Modal
- **Backdrop:** Soft warm dimming (`bg-stone-900/40 backdrop-blur-md fixed inset-0 z-[200]`).
- **Modal Container:**
  - `bg-white rounded-3xl border border-stone-200 shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative z-[210] p-6 sm:p-8`.
  - Close Button: `w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 hover:text-stone-900 transition-colors flex items-center justify-center absolute top-5 right-5 z-20`.
- **Integrated Media Flow:**
  1. **Header Banner & Metrics:** Project title, category, year, and live/GitHub buttons.
  2. **Problem & Solution Cards:** Two warm sand cards (`bg-[#f7f5ee] rounded-2xl p-4 border border-stone-200/80`) breaking down the core engineering problem and implemented solution.
  3. **Key Features Checklist:** Grid of bullet points with Feather check icons (`FiCheckCircle` in terracotta).
  4. **Prominent Video Demonstration:** Native `<video>` player with rounded-2xl border, controls, playsInline, streaming from Cloudinary.
  5. **Implementation Views Gallery:** Grid of screenshot thumbnails with clean hover zoom.
  6. **Tech Stack Pills:** Full list of utilized tools and libraries.
  7. **Footer Actions:** Prominent `.btn-primary` and `.btn-secondary` buttons linking directly to code repository.

---

## 2. Technical Implementation Boundaries

1. **`src/components/sections/Projects.jsx`:**
   - Remove 3D mouse tracking tilt (`rotateX`, `rotateY`, `useMotionValue`) and dark glassmorphic spotlight glow.
   - Implement clean light-theme cards and responsive modal with keyboard ESC listener and backdrop dismissal.
2. **`src/data/projects.js`:**
   - Retain all rich project metadata (Friday, Taskora, Smart Rank), descriptions, features, Cloudinary video URLs, and screenshot paths.
3. **Quality & Build Verification:**
   - Run `npm run build` and `npm run lint`.

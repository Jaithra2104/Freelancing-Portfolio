# Phase 1 Context & Locked Decisions

**Phase:** 01 — Design System & Light Foundation  
**Status:** Decisions Locked  
**Date:** 2026-11-14

---

## 1. Locked Design & Architectural Decisions

### 1.1 Color Palette & Theme Tokens
- **Theme:** Primary Light Theme (warm, human-crafted, editorial feel).
- **Canvas / Background:** Warm Ivory (`#fdfcf7`).
- **Cards / Surfaces:** Warm Sand (`#f7f5ee`) and secondary surface (`#f3f0e6`).
- **Hover / Elevated Surfaces:** Pure Crisp White (`#ffffff`) with subtle warm shadow.
- **Borders:** Ultra-subtle stone border (`rgba(41, 37, 36, 0.08)` / `border-stone-200`).
- **Typography Colors:**
  - Primary: Deep Warm Charcoal (`#1c1917` — stone-900)
  - Secondary: Muted Warm Stone (`#57534e` — stone-600)
  - Subtle / Muted: Soft Stone (`#a8a29e` — stone-400)
- **Accent Tones:**
  - Primary Accent: Terracotta / Burnt Orange (`#c2410c`)
  - Accent Hover / Highlight: Warm Amber (`#ea580c` / `#d97706`)
  - Soft Accent Wash: Translucent Amber (`rgba(194, 65, 12, 0.08)`)

### 1.2 Typography System
- **Headings & Display (`font-display`):** `Plus Jakarta Sans`, sans-serif (weights 600, 700, 800) for a modern, contemporary studio look.
- **Body & Prose (`font-sans`):** `Inter`, system-ui, sans-serif (weights 400, 500) for high legibility.
- **Code & Metadata (`font-mono`):** `JetBrains Mono`, monospace (weights 400, 500).
- **Google Fonts Implementation:** Update `index.html` font preconnect and stylesheet link to fetch `Plus Jakarta Sans` alongside `Inter` and `JetBrains Mono`.

### 1.3 Background & Ambient Canvas
- **Visual Style:** Pure Minimal with Soft Warm Tint.
- **Execution:** Remove all dark floating neon orbs, high-contrast radial rings, and CPU-heavy parallax loops.
- **Ambient Tone:** A clean warm ivory canvas with an ultra-subtle warm amber/terracotta radial tint at the top header (`rgba(194, 65, 12, 0.025)` decaying smoothly to `transparent`). Zero distracting animations or artificial particle clutter.

### 1.4 Global Header (Navbar)
- **Style:** Floating Capsule Navbar.
- **Structure:**
  - Centered floating pill/island container (`max-w-4xl mx-auto top-5 px-5 py-3 rounded-full`).
  - Frosted translucent warm background (`bg-white/85` or `bg-[#fdfcf7]/85` with `backdrop-blur-md`).
  - Crisp delicate border (`border border-stone-200/80`) and soft floating shadow (`shadow-sm shadow-stone-200/50`).
  - Brand Mark: Minimal monogram badge + `Jaithra.` in display font.
  - Links: Clean stone text links with warm terracotta hover indicators and active section tracking.
  - Action Button: Compact, tactile "Get in Touch" / "Resume" pill button with terracotta accent styling.
  - Mobile Menu: Smooth responsive drawer/capsule optimized for one-hand tap interaction.

### 1.5 Global Footer
- **Style:** Minimal Warm Ivory / Sand Footer.
- **Structure:**
  - Soft top border (`border-t border-stone-200/80`).
  - Clear personal brand identity, social links (Email, GitHub, LinkedIn, LeetCode) with subtle hover transitions.
  - Minimalist copyright and smooth "Back to Top" pill button.

---

## 2. Technical Implementation Boundaries

1. **Tailwind Configuration (`tailwind.config.js`):**
   - Redefine custom theme color scales to use the warm ivory, sand, stone, and terracotta palette.
   - Update `fontFamily` to link `display` to `'Plus Jakarta Sans'`.
   - Remove legacy neon shadows (`glow`, `glow-lg`) in favor of natural soft warm drop shadows.
2. **Global CSS (`src/index.css`):**
   - Replace dark root CSS variables (`--bg-primary`, etc.) with light tokens.
   - Replace dark glassmorphism `.glass` and `.glass-card` classes with clean light frosted card utilities.
   - Update `.btn-primary` and `.btn-secondary` to warm terracotta and subtle stone styles.
   - Retain accessible `.skip-nav` adjusted for light theme contrast.
3. **Component Refactors in Phase 1:**
   - `src/components/layout/Navbar.jsx`
   - `src/components/layout/Footer.jsx`
   - `src/components/ui/BackgroundEffects.jsx`
   - `index.html` (Google Fonts & theme color `#fdfcf7`)

---

## 3. Downstream Plan Requirements

When `/gsd-plan-phase 1` runs:
- Researcher/Planner can rely directly on these locked decisions.
- Do NOT re-prompt the user regarding color palettes, font pairings, background styles, or navbar layouts.
- Target plan must break Phase 1 into distinct, verifiable tasks leading to a complete design system & shell setup.

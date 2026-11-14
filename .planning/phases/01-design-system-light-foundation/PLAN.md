# Phase 1 Execution Plan: Design System & Light Foundation

**Phase:** 01 — Design System & Light Foundation  
**Status:** Ready to Execute  
**Estimated Effort:** ~1 iteration  
**Context Reference:** [01-CONTEXT.md](file:///c:/Users/jaith/Desktop/Freelancing%20portfolio/.planning/phases/01-CONTEXT.md)  
**Parent Roadmap:** [ROADMAP.md](file:///c:/Users/jaith/Desktop/Freelancing%20portfolio/.planning/ROADMAP.md)

---

## 1. Objective

Establish the core design system and light-theme foundation for the entire portfolio. This transforms the global styling from a dark cybernetic neon aesthetic into a **warm, minimal, human-crafted editorial palette (Warm Ivory & Terracotta/Amber)** with **Plus Jakarta Sans** typography, a **Floating Capsule Navbar**, an **ultra-subtle ambient background**, and a **minimalist warm footer**.

---

## 2. Scope & Target Files

| Action | File Path | Scope of Changes |
| :---: | :--- | :--- |
| **Modify** | `tailwind.config.js` | Configure warm ivory/sand/stone color palette, Plus Jakarta Sans display font, and soft warm drop shadows. |
| **Modify** | `index.html` | Preconnect & import `Plus Jakarta Sans` Google Font; set `theme-color` to `#fdfcf7`. |
| **Modify** | `src/index.css` | Update `:root` variables, replace dark glassmorphism with light frosted surfaces, redesign button utilities. |
| **Modify** | `src/components/ui/BackgroundEffects.jsx` | Remove dark neon floating glow orbs; implement ultra-subtle warm ambient gradient wash. |
| **Modify** | `src/components/layout/Navbar.jsx` | Build Floating Capsule Navbar with frosted glass blur, clean brand mark, text links, and mobile drawer. |
| **Modify** | `src/components/layout/Footer.jsx` | Build Minimal Warm Ivory Footer with refined social links, copyright, and smooth back-to-top button. |

---

## 3. Step-by-Step Task Breakdown

### Task 1: Update Tailwind Configuration (`tailwind.config.js`)
- **File:** `tailwind.config.js`
- **Goal:** Replace dark mode color tokens and neon glow shadows with the locked Warm Ivory & Terracotta palette.
- **Specific Changes:**
  - `colors.bg`:
    - `primary`: `'#fdfcf7'` (Warm Ivory canvas)
    - `secondary`: `'#f7f5ee'` (Warm Sand)
    - `card`: `'#ffffff'` (Crisp white elevated card)
    - `elevated`: `'#f3f0e6'` (Soft cream accent card)
    - `glass`: `'rgba(255, 255, 255, 0.85)'`
  - `colors.text`:
    - `primary`: `'#1c1917'` (Deep Warm Charcoal / Stone 900)
    - `secondary`: `'#57534e'` (Warm Stone 600)
    - `muted`: `'#a8a29e'` (Soft Stone 400)
    - `accent`: `'#c2410c'` (Terracotta / Burnt Orange)
  - `colors.accent`:
    - `DEFAULT`: `'#c2410c'` (Terracotta)
    - `light`: `'#ea580c'` (Vibrant Amber / Orange)
    - `hover`: `'#9a3412'` (Deep Terracotta)
    - `muted`: `'rgba(194, 65, 12, 0.08)'` (Soft Amber Wash)
    - `border`: `'rgba(194, 65, 12, 0.2)'`
  - `colors.surface`:
    - `DEFAULT`: `'#f7f5ee'`
    - `hover`: `'#ffffff'`
    - `border`: `'rgba(41, 37, 36, 0.08)'` (Delicate warm stone border)
    - `borderHover`: `'rgba(194, 65, 12, 0.3)'`
  - `fontFamily`:
    - `display`: `['"Plus Jakarta Sans"', 'Inter', 'sans-serif']`
    - `sans`: `['Inter', 'system-ui', 'sans-serif']`
    - `mono`: `['"JetBrains Mono"', 'monospace']`
  - `boxShadow`:
    - `card`: `'0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)'`
    - `card-hover`: `'0 10px 25px -5px rgba(28,25,23,0.08), 0 8px 10px -6px rgba(28,25,23,0.04)'`
    - `capsule`: `'0 4px 20px -2px rgba(28,25,23,0.06), 0 2px 6px -1px rgba(28,25,23,0.04)'`
    - `inner-soft`: `'inset 0 1px 0 rgba(255,255,255,0.6)'`
  - Remove dark keyframes (`float`, `pulseGlow`, `gradientShift`) that powered legacy neon glowing shapes.

---

### Task 2: Update HTML Entrypoint (`index.html`)
- **File:** `index.html`
- **Goal:** Import `Plus Jakarta Sans` Google Font, set `#fdfcf7` theme color, and align fallback styling.
- **Specific Changes:**
  - Update Google Fonts stylesheet link to:
    ```html
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
    ```
  - Set `<meta name="theme-color" content="#fdfcf7" />`.
  - Update `<noscript>` fallback styles from dark `#080c14` to warm ivory `#fdfcf7` and `#1c1917` text.

---

### Task 3: Modernize Global CSS (`src/index.css`)
- **File:** `src/index.css`
- **Goal:** Redesign root variables, base body rules, utility classes, and buttons for a crisp light theme.
- **Specific Changes:**
  - Update `:root` variables:
    ```css
    :root {
      --bg-primary: #fdfcf7;
      --bg-secondary: #f7f5ee;
      --accent: #c2410c;
      --accent-light: #ea580c;
      --text-primary: #1c1917;
      --text-secondary: #57534e;
      --border: rgba(41, 37, 36, 0.08);
    }
    ```
  - Body styles: `background-color: var(--bg-primary); color: var(--text-primary);`
  - Update custom scrollbar thumb: subtle stone thumb (`#d6d3d1`) hovering to terracotta (`#c2410c`).
  - Redesign `.glass` and `.glass-card`:
    - Replace dark glassmorphism with crisp light frosted surfaces:
      ```css
      .glass {
        background: rgba(255, 255, 255, 0.85);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid rgba(41, 37, 36, 0.08);
      }
      .glass-card {
        background: #ffffff;
        border: 1px solid rgba(41, 37, 36, 0.08);
        box-shadow: 0 1px 3px rgba(0,0,0,0.03);
      }
      ```
  - Redesign `.gradient-text`:
    ```css
    .gradient-text {
      background: linear-gradient(135deg, #c2410c 0%, #ea580c 50%, #d97706 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    ```
  - Redesign `.btn-primary`:
    - Clean terracotta pill button with subtle gradient (`linear-gradient(135deg, #c2410c, #ea580c)`), white bold text, soft shadow, and gentle lift on hover.
  - Redesign `.btn-secondary`:
    - Warm sand background (`#f7f5ee`), stone-800 text, crisp stone border (`border-stone-300`), soft hover fill (`#ffffff`).
  - Redesign `.skip-nav`:
    - Clean white button with terracotta border and dark text on focus.

---

### Task 4: Refactor Ambient Background (`BackgroundEffects.jsx`)
- **File:** `src/components/ui/BackgroundEffects.jsx`
- **Goal:** Replace heavy neon purple/indigo blur orbs and mouse-follower particles with an ultra-subtle, elegant warm ambient tint.
- **Specific Changes:**
  - Create a clean fixed background container with zero CPU-intensive mouse tracking.
  - Apply an ultra-subtle warm radial gradient at the top:
    ```jsx
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] pointer-events-none opacity-40 blur-[80px]"
      style={{
        background: 'radial-gradient(ellipse at top, rgba(194, 65, 12, 0.08) 0%, rgba(247, 245, 238, 0) 70%)',
      }}
    />
    ```
  - Optional: Faint micro-mesh background pattern for subtle texture without distraction.

---

### Task 5: Implement Floating Capsule Navbar (`Navbar.jsx`)
- **File:** `src/components/layout/Navbar.jsx`
- **Goal:** Transform the header into a centered, floating pill/capsule navbar with frosted glass blur, refined links, and responsive mobile drawer.
- **Specific Changes:**
  - Container: Fixed top-4 or top-5, centered `max-w-4xl mx-auto w-[92%] sm:w-auto`.
  - Visual styling: `rounded-full bg-white/85 backdrop-blur-md border border-stone-200/80 shadow-capsule px-5 py-2.5`.
  - Brand: Terracotta monogram badge (`JA`) with display font `Jaithra.` title.
  - Desktop Navigation links: Clean stone-600 typography with smooth hover transitions to stone-900 / terracotta indicator.
  - CTA Button: Compact, rounded-full "Get in Touch" or "Resume" button.
  - Mobile Menu: Smooth dropdown drawer adapted to the light theme with crisp borders and clean tap targets.
  - Fix ESLint warning: Wrap `window.location.hash` assignment safely or handle via smooth scroll.

---

### Task 6: Implement Minimal Warm Footer (`Footer.jsx`)
- **File:** `src/components/layout/Footer.jsx`
- **Goal:** Build a clean, warm ivory footer reflecting the new brand identity.
- **Specific Changes:**
  - Background: Warm sand / ivory (`bg-[#f7f5ee] border-t border-stone-200/80`).
  - Content: Refined personal brand logo, concise bio phrase, clean social links (Email, GitHub, LinkedIn, LeetCode) with subtle hover lift.
  - Navigation: Quick link directory and smooth "Back to Top" pill button with arrow icon.
  - Fix ESLint warning: Clean up hash assignment in navigation handler.

---

### Task 7: Build Verification & Quality Gate
- **Commands:**
  ```bash
  npm run build
  npm run lint
  ```
- **Checks:**
  - [ ] Vite compiles cleanly with zero bundling errors.
  - [ ] Google Fonts (`Plus Jakarta Sans`) load without layout shifts.
  - [ ] Light theme background (`#fdfcf7`) and text contrast meet WCAG AA standards.
  - [ ] Floating capsule navbar behaves predictably across desktop and mobile screens.
  - [ ] Mobile hamburger drawer opens, closes, and navigates cleanly.
  - [ ] No regression in application functionality.

---

## 4. Verification Criteria & Definition of Done

- **Code Quality:** Zero regressions in Vite build, clean component structure.
- **Visual Harmony:** The page instantly presents a warm, professional, light aesthetic; no rogue dark-mode artifacts or neon glows remain in the shell.
- **Responsiveness:** Floating capsule gracefully adapts between desktop pill and mobile sticky bar with drawer.
- **Ready for Phase 2:** The foundation is locked so Phase 2 can immediately redesign the Hero & About sections on top of this light theme.

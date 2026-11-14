# Tech Stack

**Project:** Jaithra Addepalli Portfolio  
**Repository Type:** Brownfield Frontend SPA  
**Mapped At:** 2026-11-14

---

## 1. Executive Summary
The project is a high-performance, single-page developer portfolio and interactive showcase built with **React 19**, **Vite 8**, **Tailwind CSS 3**, and **Framer Motion 12**. It compiles to optimized static assets deployed on **Vercel** with custom security headers and asset caching policies.

---

## 2. Core Technologies

| Category | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Language** | JavaScript (ESM / JSX) | ES2020 target | Application logic and UI definition |
| **Framework** | React | `^19.2.6` | Component model, reconciliation, and rendering (`StrictMode`) |
| **DOM Renderer** | React DOM | `^19.2.6` | Client-side mounting (`createRoot`) |
| **Build Tool / Bundler** | Vite | `^8.0.12` | Dev server and Rolldown-backed build pipeline |
| **React Vite Plugin** | `@vitejs/plugin-react` | `^6.0.1` | Fast Refresh and JSX transformation |
| **CSS Framework** | Tailwind CSS | `^3.4.19` | Utility-first responsive design system |
| **PostCSS** | PostCSS / Autoprefixer | `^8.5.15` / `^10.5.0` | CSS preprocessing and vendor prefixing |
| **Animation Engine** | Framer Motion | `^12.39.0` | Physics-based mouse tracking, 3D tilt, and viewport animations |

---

## 3. UI & Utility Libraries

- **`@headlessui/react` (`^2.2.10`)**: Accessible UI component primitives.
- **`react-icons` (`^5.6.0`)**: Comprehensive icon set importing from Feather Icons (`fi`) and Simple Icons (`si`).
- **`react-type-animation` (`^3.2.0`)**: Typewriter animation in the hero banner cycling developer titles.
- **`react-scroll` (`^1.9.3`)**: Smooth navigation scrolling (used alongside native `scrollIntoView` and CSS `scroll-smooth`).

---

## 4. Build & Bundling Architecture

### Bundler Configuration (`vite.config.js`)
- **Compilation Target:** `es2020` for modern JavaScript runtimes without legacy polyfill bloat.
- **CSS Minification:** Enabled (`cssMinify: true`).
- **Chunk Warning Limit:** Raised to 600 kB.
- **Code Splitting (`manualChunks`):**
  - `vendor`: Isolates `react` and `react-dom` into a shared cached bundle.
  - `animations`: Separates `framer-motion` to isolate animation footprint (~142 kB).
  - `icons`: Isolates `react-icons` packages.

### Build Output Profile
- `dist/index.html`: ~5.5 kB (1.85 kB gzip)
- `dist/assets/index-*.css`: ~38.7 kB (7.9 kB gzip)
- `dist/assets/vendor-*.js`: ~218 kB (69.1 kB gzip)
- `dist/assets/animations-*.js`: ~142 kB (46.7 kB gzip)
- `dist/assets/index-*.js`: ~103 kB (24.8 kB gzip)

---

## 5. Development & Code Quality Tooling

- **Linter:** ESLint 10.3.0 with modern flat configuration (`eslint.config.js`).
- **Plugins:**
  - `eslint-plugin-react-hooks` (`^7.1.1`): Enforces hook rules and dependency arrays.
  - `eslint-plugin-react-refresh` (`^0.5.2`): Enforces component export rules for HMR.
  - `@eslint/js` (`^10.0.1`): Recommended standard linting rules.
- **Typography / Web Fonts:**
  - `Inter`: Primary sans-serif UI font.
  - `Space Grotesk`: Display and headline typography.
  - `JetBrains Mono`: Code labels and technical metadata tags.

---

## 6. Hosting & Runtime Infrastructure

- **Platform:** Vercel Static Hosting.
- **Rewrites & Routing:** Handled via `vercel.json` SPA rewrite rules.
- **Asset Delivery:** Fast global CDN caching with immutable headers for `/assets/` and 30-day caching for images/icons.
- **External CDN Integrations:**
  - Cloudinary: Video asset streaming.
  - Google Fonts: Web font stylesheets and woff2 files.
  - Google Tag Manager: Analytics script runtime.

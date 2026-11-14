# Codebase Concerns & Technical Debt

**Project:** Jaithra Addepalli Portfolio  
**Mapped At:** 2026-11-14

---

## 1. High-Priority Concerns & Bugs

### 1.1 Content Security Policy (CSP) Blocks LeetCode API in Production
- **Location:** `vercel.json` (line 50) vs `src/components/sections/LearningInPublic.jsx` (lines 55, 76, 96).
- **Issue:** `vercel.json` sets:
  ```json
  "connect-src 'self' https://api.web3forms.com https://*.google-analytics.com"
  ```
  However, `LearningInPublic.jsx` sends client-side `fetch` requests to `https://alfa-leetcode-api.onrender.com`.
- **Impact:** On production deployments enforcing this CSP, modern browsers will block the network requests to Render. The dashboard will always fall back to default values or trigger console CSP violation errors.
- **Remediation:** Add `https://alfa-leetcode-api.onrender.com` to `connect-src` in `vercel.json`.

### 1.2 ESLint Validation Failures
- **Location:** `src/components/layout/Navbar.jsx`, `Footer.jsx`, `LearningInPublic.jsx`, `Skills.jsx`, `Testimonials.jsx`.
- **Issue:** Running `npm run lint` produces **5 errors and 1 warning**:
  - `Navbar.jsx` (lines 45, 50) and `Footer.jsx` (line 30): `react-hooks/immutability` flagged for direct mutation of `window.location.hash` during render/event handling.
  - `LearningInPublic.jsx` (line 142): `'e' is defined but never used` (`no-unused-vars`).
  - `Skills.jsx` (line 26): `'index' is defined but never used` (`no-unused-vars`).
  - `Testimonials.jsx` (line 72): `react-hooks/exhaustive-deps` missing `next` dependency.
- **Impact:** CI/CD pipelines enforcing `npm run lint` will fail builds.
- **Remediation:** Clean up unused arguments, wrap hash updates or navigation properly, and resolve the dependency in `Testimonials.jsx`.

---

## 2. Architecture & Reliability Risks

### 2.1 Reliance on Unofficial Third-Party API on Free Tier
- **Location:** `src/components/sections/LearningInPublic.jsx`
- **Issue:** The portfolio pulls live stats from `alfa-leetcode-api.onrender.com`, an unofficial community proxy hosted on a free Render instance.
- **Impact:** Free Render instances spin down after inactivity, causing initial fetch requests to take 30–60 seconds to respond or fail with HTTP 502/504 errors.
- **Remediation:** Implement a build-time script or GitHub Action that caches LeetCode stats to a static JSON file daily, or deploy an edge function with stale-while-revalidate caching.

### 2.2 Hardcoded Metrics Overrides
- **Location:** `src/components/sections/LearningInPublic.jsx` (line 81)
- **Issue:** The calendar streak is hardcoded:
  ```javascript
  streak: 43 // Overridden to match real active login streak shown in profile (public API only returns max submission streak of 12)
  ```
- **Impact:** The displayed streak will quickly become stale and diverge from the developer's actual LeetCode profile without manual code edits.
- **Remediation:** Fetch the actual login streak using GraphQL or update the display label to "Active Submissions Streak".

---

## 3. Security & Operational Hygiene

### 3.1 Working Directory `.env` File
- **Location:** `c:\Users\jaith\Desktop\Freelancing portfolio\.env`
- **Issue:** A physical `.env` file containing `VITE_WEB3FORMS_KEY` exists in the project root. While `.gitignore` correctly lists `.env`, there is no `.env.example` file checked into Git to document required variables for other contributors or clean repository clones.
- **Remediation:** Create a `.env.example` containing `VITE_WEB3FORMS_KEY=your_key_here`.

### 3.2 Direct DOM Querying in Component Tree
- **Location:** `src/components/seo/SEOHead.jsx` and `src/App.jsx`
- **Issue:** Components query and mutate the global document (`document.querySelector('meta[name="description"]')`, `document.getElementById(...)`).
- **Impact:** While functional in a simple client-side SPA, imperative DOM mutations can cause synchronization glitches during concurrent React 19 reconciliation or transitions.

---

## 4. Technical Debt & Repository Footprint

| Item | Location | Severity | Notes |
| :--- | :--- | :--- | :--- |
| **Heavy Source Media** | `photos and videos/` | Low (Ignored) | Contains raw MP4 screen captures (~100MB+ total) locally. |
| **No Automated Testing** | Root | Medium | 0 test coverage across all components and business data layers. |
| **Duplicate Image Formats** | `public/` | Low | Contains both `.jpg` and `.png` versions of profile images without modern WebP/AVIF variants. |
| **Outdated Browserslist** | Bundler warning | Low | `caniuse-lite` database is >6 months old; run `npx update-browserslist-db@latest`. |

# Testing Strategy & Quality Assurance

**Project:** Jaithra Addepalli Portfolio  
**Mapped At:** 2026-11-14

---

## 1. Current State Assessment

| Metric | Status | Details |
| :--- | :--- | :--- |
| **Unit Test Coverage** | 0% | No unit tests configured |
| **Integration Test Coverage** | 0% | No integration tests configured |
| **E2E Test Coverage** | 0% | No Cypress / Playwright installed |
| **Test Runner** | None | No `test` script defined in `package.json` |
| **Current CI/CD Quality Gates** | Manual | Local verification via `npm run build` and `npm run lint` |

---

## 2. Current Verification Workflow

At present, quality and regressions are verified manually using the following commands:

1. **Static Analysis & Linting:**
   ```bash
   npm run lint
   ```
   *Runs ESLint 10 with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`.*

2. **Production Compilation:**
   ```bash
   npm run build
   ```
   *Runs Vite build with Rollup chunking to verify bundling, asset resolution, and syntax validity.*

3. **Production Artifact Preview:**
   ```bash
   npm run preview
   ```
   *Serves the compiled `dist/` directory locally to test browser behavior, CSS loading, and chunk execution.*

---

## 3. Coverage Gaps & Risk Areas

1. **Hash Navigation & View Switching:**
   - Hash changes (`#announcements` vs `#`) control view toggling in `App.jsx`. There is no automated test confirming smooth transitions, scroll positioning, or history changes.
2. **Contact Form Submission:**
   - `src/components/sections/Contact.jsx` interacts with Web3Forms. Regressions in JSON payload formatting, state machine transitions (`loading` -> `success` / `error`), or fallback simulation are not verified.
3. **External API Degradation:**
   - `src/components/sections/LearningInPublic.jsx` fetches data from `alfa-leetcode-api.onrender.com`. No tests verify graceful fallback rendering when the API is down or times out.
4. **Announcements Search & Filtering:**
   - Real-time search and category filtering in `Announcements.jsx` rely on string inclusion logic with zero automated regression tests.
5. **SEO & Structured Data:**
   - Dynamic meta updates in `SEOHead.jsx` and Schema.org generation in `JsonLd.jsx` lack snapshot verification.

---

## 4. Recommended Test Setup

To establish automated quality assurance, the following lightweight testing infrastructure is recommended:

### 4.1 Required Dependencies
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

### 4.2 Configuration (`vite.config.js` test block)
```javascript
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
  // ... existing build configs
})
```

### 4.3 Scripts Addition (`package.json`)
```json
"scripts": {
  "test": "vitest run",
  "test:watch": "vitest",
  "test:coverage": "vitest run --coverage"
}
```

---

## 5. Priority Test Matrix

| Priority | Test Target | Test Type | Purpose |
| :--- | :--- | :--- | :--- |
| **P1** | `Contact.jsx` | Integration | Verify input binding, Web3Forms fetch dispatch, and error/success alerts |
| **P1** | `App.jsx` | Unit / Router | Verify view switching between `home` and `announcements` based on hash |
| **P2** | `Announcements.jsx` | Unit / Functional | Verify text search filtering, category pill selection, and empty state |
| **P2** | `LearningInPublic.jsx` | Unit / Mock | Verify fallback stats render when API fails or errors |
| **P3** | `SEOHead.jsx` | Unit | Verify title and meta tag updates on view transitions |
| **P3** | All Sections | Smoke | Ensure each section renders without throwing unhandled exceptions |

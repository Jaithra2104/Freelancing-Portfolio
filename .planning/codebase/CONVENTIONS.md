# Code Conventions & Standards

**Project:** Jaithra Addepalli Portfolio  
**Mapped At:** 2026-11-14

---

## 1. General Principles & Language Standards

- **Language Level:** Modern ECMAScript (ES2020+) using ES Modules (`import` / `export`).
- **File Extensions:** `.jsx` for files containing JSX elements; `.js` for pure JavaScript modules, hooks, and configuration files.
- **Strict Mode:** React 19 `StrictMode` is enabled globally in `main.jsx`.
- **Formatting:** 2-space indentation, single quotes for JavaScript strings, double quotes for JSX attributes, trailing commas in multi-line structures.

---

## 2. Component Design & Architecture

### 2.1 Functional Components
All components are functional components. Export default syntax is used for all section and UI components:
```jsx
// src/components/ui/SectionHeader.jsx
const SectionHeader = ({ label, title, subtitle, align = 'center' }) => {
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {/* ... */}
    </div>
  );
};

export default SectionHeader;
```

### 2.2 Props & State Conventions
- Props are destructured directly in parameter signatures with sensible default fallbacks.
- State is declared with primitive types or small objects via `useState`.
- Event handlers are prefixed with `handle` (e.g., `handleMouseMove`, `handleNavClick`, `handleSubmit`).

### 2.3 Side Effects & Event Listeners
When attaching event listeners (`scroll`, `mousemove`, `hashchange`), components must always return an explicit cleanup function in `useEffect`:
```jsx
useEffect(() => {
  const handleScroll = () => { /* ... */ };
  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

---

## 3. Styling & Design System (Tailwind CSS)

### 3.1 Color & Surface Tokens
The project establishes a dark cybernetic palette configured in `tailwind.config.js`:
- Backgrounds: `bg-primary` (`#080c14`), `bg-secondary` (`#0d1322`), `bg-card` (`#111827`)
- Accents: `accent` (`#7c3aed`), `accent-light` (`#a78bfa`), `accent-glow` (`rgba(124, 58, 237, 0.3)`)
- Text: `text-primary` (`#f1f5f9`), `text-secondary` (`#94a3b8`), `text-muted` (`#4b5563`)
- Surfaces: `surface` (`#1e293b`), `surface-hover` (`#253347`)

### 3.2 Glassmorphism Utilities (`src/index.css`)
Consistent translucent backdrops are applied via utility classes:
- `.glass`: Translucent background (`rgba(17, 24, 39, 0.6)`) with `backdrop-filter: blur(16px)` and subtle white border.
- `.glass-card`: Gradient surface with `backdrop-filter: blur(20px)` and hover border highlights.
- `.gradient-text`: Text clipped to violet-indigo-blue gradient.

### 3.3 Buttons & Interactive Elements
- `.btn-primary`: Gradient filled button with scale/elevation hover transitions and shimmer effects.
- `.btn-secondary`: Outlined translucent button with subtle border glow on hover.

---

## 4. Animation & Physics (Framer Motion)

### 4.1 Spring Configuration Constants
Physics calculations standardize on tuned spring stiffness and damping configurations:
```javascript
const springConfig = { stiffness: 180, damping: 28 };
// Or for slower ambient movements:
const ambientSpring = { stiffness: 60, damping: 20, mass: 0.5 };
```

### 4.2 Staggered Variants Pattern
Parent lists and grids define staggered container variants:
```javascript
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};
```

### 4.3 Viewport Animations
Scroll-triggered elements use `viewport={{ once: true, amount: 0.2 }}` to avoid repeat triggers that degrade scrolling performance.

---

## 5. Accessibility & SEO Standards

- **Semantic Landmarks:** Primary containers use `<main id="main-content" role="main">`, `<section aria-label="...">`, `<nav role="navigation">`, `<footer role="...">`.
- **Keyboard Navigation:** Includes an accessible skip-nav link (`.skip-nav`) visible on keyboard focus.
- **Images:** All `<img>` tags supply descriptive `alt` attributes.
- **Form Controls:** All form elements link explicit `<label htmlFor="...">` to corresponding input `id` attributes.
- **Metadata Management:** `SEOHead.jsx` dynamically updates `document.title`, description, Open Graph, and Twitter metadata tags on hash route changes.

---

## 6. Linter Rules & Known Divergences

The codebase uses ESLint 10 flat configuration (`eslint.config.js`). A standard `npm run lint` run highlights the following existing deviations:
1. **Direct `window.location.hash` assignment:** Flagged by `react-hooks/immutability` rule in `Navbar.jsx` and `Footer.jsx`. (Recommended pattern: invoke hash routing in a controlled effect or state dispatch).
2. **Unused variables:** Detected in `LearningInPublic.jsx` (`e`) and `Skills.jsx` (`index`).
3. **Missing hook dependency:** `useEffect` in `Testimonials.jsx` omits `next` function in dependency array.

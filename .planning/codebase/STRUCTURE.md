# Directory & Codebase Structure

**Project:** Jaithra Addepalli Portfolio  
**Mapped At:** 2026-11-14

---

## 1. Directory Tree Overview

```
c:\Users\jaith\Desktop\Freelancing portfolio\
├── .env                                # Environment variables (local keys)
├── .gitignore                          # Git exclusion definitions
├── eslint.config.js                    # ESLint flat configuration
├── index.html                          # Root HTML entry point & static SEO
├── package.json                        # Node dependencies & project scripts
├── package-lock.json                   # Dependency lockfile
├── postcss.config.js                   # PostCSS plugin registration
├── README.md                           # Repository documentation
├── tailwind.config.js                  # Tailwind theme, typography & animation
├── vercel.json                         # Vercel deployment headers & rewrites
├── vite.config.js                      # Vite & Rollup code splitting configuration
├── Jaithra Srivaatsava Resume.pdf      # Root PDF resume reference
├── WhatsApp Image 2026-06-14...        # Reference profile photography
│
├── photos and videos/                  # Raw reference recordings & source captures
│   ├── College predictor/             # Screenshots & recordings for Smart Rank
│   ├── Friday/                        # Screenshots & recordings for Friday
│   └── Taskora/                       # Screenshots & recordings for Taskora
│
├── public/                             # Public static assets copied directly to dist
│   ├── 404.html                        # Fallback error page
│   ├── favicon.ico                     # Legacy ICO favicon
│   ├── favicon.svg                     # Modern SVG vector favicon
│   ├── jaithra_profile.jpg             # High-res profile photograph (OG / JSON-LD)
│   ├── jaithra_profile.png             # Transparent profile portrait
│   ├── manifest.json                   # Web application manifest
│   ├── resume.pdf                      # Downloadable resume PDF
│   ├── robots.txt                      # Crawler directives
│   ├── sitemap.xml                     # Search engine index map
│   ├── icons/                          # PWA and Apple Touch icons
│   │   ├── apple-touch-icon.png
│   │   ├── icon-192x192.png
│   │   └── icon-512x512.png
│   ├── images/                         # Project screenshot assets
│   │   ├── college_predictor_*.png     # Screenshots 1-6
│   │   ├── friday_*.png                # Screenshots 1-4
│   │   └── taskora_*.png               # Screenshots 1-4
│   └── videos/                         # Local video backups (excluded via gitignore)
│       ├── college_predictor_demo.mp4
│       ├── friday_demo.mp4
│       └── taskora_demo.mp4
│
└── src/                                # Application source code
    ├── App.css                         # App-specific legacy styles (minimal)
    ├── App.jsx                         # Main component & hash view controller
    ├── index.css                       # Global styles, Tailwind directives & utilities
    ├── main.jsx                        # React root entry point
    │
    ├── assets/                         # Bundled static assets
    │   ├── hero.png                    # Hero graphics
    │   ├── react.svg                   # React brand icon
    │   └── vite.svg                    # Vite brand icon
    │
    ├── components/                     # Reusable React components
    │   ├── layout/                     # Global persistent shell components
    │   │   ├── Footer.jsx              # Footer navigation and brand links
    │   │   └── Navbar.jsx              # Fixed navigation bar & mobile menu
    │   │
    │   ├── sections/                   # Page view sections
    │   │   ├── About.jsx               # Bio, stats, photo tilt
    │   │   ├── Announcements.jsx       # Dedicated announcements & resources view
    │   │   ├── Contact.jsx             # Contact form & social connections
    │   │   ├── Experience.jsx          # Learning journey & timeline
    │   │   ├── Hero.jsx                # Interactive hero header & CTA
    │   │   ├── LearningInPublic.jsx    # Live LeetCode stats & activity heatmap
    │   │   ├── Projects.jsx            # Project gallery & interactive cards
    │   │   ├── Services.jsx            # Freelance services showcase
    │   │   ├── Skills.jsx              # Tech stack categorization
    │   │   └── Testimonials.jsx        # Client reviews & testimonials
    │   │
    │   ├── seo/                        # Meta tags and structured data
    │   │   ├── JsonLd.jsx              # Schema.org structured data script
    │   │   └── SEOHead.jsx             # Dynamic head title and meta tags
    │   │
    │   └── ui/                         # Atomic and design system UI primitives
    │       ├── AnnouncementPopup.jsx   # Floating announcement toast
    │       ├── BackgroundEffects.jsx   # Ambient glow and mouse follower
    │       ├── GradientBadge.jsx       # Reusable gradient pill badge
    │       ├── ScrollProgress.jsx      # Top reading/scroll progress bar
    │       └── SectionHeader.jsx       # Standardized section heading + badge
    │
    ├── data/                           # Static data models and site copy
    │   ├── announcements.js            # Announcements, courses, and certifications
    │   ├── experience.js               # Work & education history
    │   ├── exploring.js                # Current exploration topics & cards
    │   ├── projects.js                 # Project metadata, tags, images, videos
    │   ├── services.js                 # Freelance service packages & descriptions
    │   ├── skills.js                   # Skill categories, icons, proficiency levels
    │   └── testimonials.js             # Client & peer testimonials
    │
    └── hooks/                          # Custom reusable React hooks
        └── useMousePosition.js         # Window mouse coordinate listener
```

---

## 2. Organization Principles

### Components vs Data Separation
All copy, project summaries, testimonials, services, and skill listings are decoupled from component render logic and housed in `src/data/`. This enables zero-JSX content updates.

### Asset Strategy
- **`public/`**: Static files accessed by deterministic root paths (`/resume.pdf`, `/favicon.ico`, `/images/...`).
- **`src/assets/`**: Images imported directly in JavaScript that benefit from Vite asset hashing and optimization.
- **`photos and videos/`**: Raw unoptimized media used during development; excluded from Git commits to prevent repository bloat.

### Component Categorization
- `layout/`: Shell elements persistent across views.
- `sections/`: High-level domain sections corresponding to page blocks.
- `ui/`: Stateless or localized interactive components without business domain dependencies.
- `seo/`: Head tag and structured metadata managers.

---

## 3. Naming Conventions

- **React Components:** `PascalCase.jsx` (e.g., `BackgroundEffects.jsx`, `LearningInPublic.jsx`).
- **Data & Modules:** `camelCase.js` (e.g., `projects.js`, `announcements.js`).
- **Custom Hooks:** `camelCase.js` with `use` prefix (e.g., `useMousePosition.js`).
- **Static Public Files:** `kebab-case` or `snake_case` (e.g., `apple-touch-icon.png`, `college_predictor_1.png`).
- **CSS Utility Classes:** Follows standard Tailwind kebab-case conventions with custom domain prefixes (`bg-primary`, `glass-card`, `gradient-text`).

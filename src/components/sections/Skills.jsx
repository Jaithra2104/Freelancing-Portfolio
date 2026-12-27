import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import TiltedCard, { TiltedCardLayer } from '../ui/TiltedCard';
import AccordionGallery from '../ui/AccordionGallery';
import {
  FiCode,
  FiServer,
  FiLayout,
  FiCpu,
  FiDatabase,
  FiTool,
  FiArrowRight,
} from 'react-icons/fi';

const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: FiCode,
    color: '#2563eb',
    description: 'Core languages for backend services, data pipelines, and interactive web apps.',
    items: [
      {
        name: 'Python',
        detail: 'Used for backend development, machine learning, automation, and AI-powered applications.',
      },
      {
        name: 'JavaScript',
        detail: 'Used to build interactive React interfaces, client-side logic, and browser integrations.',
      },
      {
        name: 'SQL',
        detail: 'Used for relational schema design, analytical queries, and backend data persistence.',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: FiServer,
    color: '#059669',
    description: 'Designing reliable APIs, service architectures, and data-driven server workflows.',
    items: [
      {
        name: 'Flask',
        detail: 'Used to build backend services, REST APIs, and machine learning applications.',
      },
      {
        name: 'REST API Development',
        detail: 'Designing clean, structured endpoints with validation and predictable JSON responses.',
      },
      {
        name: 'API Integration',
        detail: 'Connecting third-party AI, automation, and data services into unified workflows.',
      },
      {
        name: 'Backend Architecture',
        detail: 'Structuring modular services, separation of concerns, and scalable request handling.',
      },
      {
        name: 'Database Design',
        detail: 'Modeling normalized tables, relationships, and efficient query patterns.',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: FiLayout,
    color: '#0284c7',
    description: 'Crafting responsive, accessible interfaces with modern React and utility CSS.',
    items: [
      {
        name: 'React.js',
        detail: 'Used to develop responsive interfaces and interactive web applications.',
      },
      {
        name: 'HTML5',
        detail: 'Semantic markup for accessibility, SEO, and clean document structure.',
      },
      {
        name: 'CSS3',
        detail: 'Modern layouts, transitions, and responsive styling across screen ratios.',
      },
      {
        name: 'Tailwind CSS',
        detail: 'Rapid, consistent UI styling with utility-first design tokens.',
      },
      {
        name: 'Responsive Web Design',
        detail: 'Adaptive layouts tested across desktop, tablet, and mobile viewports.',
      },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    icon: FiCpu,
    color: '#4f46e5',
    description: 'Building predictive models, LLM-powered assistants, and intelligent workflows.',
    items: [
      {
        name: 'Machine Learning',
        detail: 'End-to-end training, evaluation, and deployment of supervised learning models.',
      },
      {
        name: 'Scikit-learn',
        detail: 'Feature preprocessing, model pipelines, and classification/regression evaluation.',
      },
      {
        name: 'XGBoost',
        detail: 'Gradient-boosted decision trees for high-accuracy tabular predictions.',
      },
      {
        name: 'Random Forest',
        detail: 'Ensemble modeling for robust classification and feature importance analysis.',
      },
      {
        name: 'LLM Integration',
        detail: 'Integrating Groq and Gemini APIs with structured routing and fallbacks.',
      },
      {
        name: 'Generative AI',
        detail: 'Building conversational agents and context-aware assistant experiences.',
      },
      {
        name: 'Prompt Engineering',
        detail: 'Designing grounded system prompts with strict output validation.',
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: FiDatabase,
    color: '#0d9488',
    description: 'Managing structured application data across local and cloud-hosted databases.',
    items: [
      {
        name: 'SQLite',
        detail: 'Lightweight embedded relational storage for rapid prototypes and local apps.',
      },
      {
        name: 'MySQL',
        detail: 'Structured relational database management for web applications.',
      },
      {
        name: 'PostgreSQL',
        detail: 'Production-grade relational storage and complex querying.',
      },
      {
        name: 'Supabase',
        detail: 'Backend-as-a-service for Postgres data, auth, and API integrations.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: FiTool,
    color: '#475569',
    description: 'Version control, API testing, workflow automation, and deployment tooling.',
    items: [
      { name: 'Git', detail: 'Branching, version history, and collaborative source control.' },
      { name: 'GitHub', detail: 'Repository hosting, code review, and CI/CD integration.' },
      { name: 'VS Code', detail: 'Primary development environment for Python and JavaScript.' },
      { name: 'Postman', detail: 'API endpoint testing, payload inspection, and debugging.' },
      { name: 'n8n', detail: 'Visual workflow automation and multi-service orchestration.' },
      { name: 'Power BI', detail: 'Interactive data visualization and business reporting.' },
      { name: 'Docker', detail: 'Containerizing applications for consistent environments.' },
    ],
  },
];

const SKILL_CONNECTIONS = [
  { skill: 'Python', projects: 'Friday · Career Compass · Customer Churn' },
  { skill: 'Flask', projects: 'Career Compass · Taskora · SmartRank' },
  { skill: 'React.js', projects: 'Portfolio · Taskora' },
  { skill: 'XGBoost', projects: 'Career Compass · Customer Churn' },
  { skill: 'Supabase', projects: 'Taskora · Friday' },
];

const GALLERY_ITEMS = [
  { image: 'https://picsum.photos/id/1015/900/1200', label: 'Friday AI', link: '#projects' },
  { image: 'https://picsum.photos/id/1018/900/1200', label: 'Career Compass', link: '#projects' },
  { image: 'https://picsum.photos/id/1039/900/1200', label: 'Taskora', link: '#projects' },
  { image: 'https://picsum.photos/id/1043/900/1200', label: 'SmartRank', link: '#projects' },
  { image: 'https://picsum.photos/id/1044/900/1200', label: 'Customer Churn', link: '#projects' },
];

const Skills = () => {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <SectionHeader
        badge="Technical Capabilities"
        title="Skills & Technologies"
        subtitle="Organized by how I design, build, and deploy software—without arbitrary percentage bars."
      />

      {/* Selected skill detail banner */}
      {selectedSkill && (
        <div
          role="status"
          className="mb-6 rounded-2xl bg-white border border-accent/25 shadow-card px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
        >
          <div>
            <span className="font-semibold text-accent">{selectedSkill.name}: </span>
            <span className="text-text-secondary">{selectedSkill.detail}</span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedSkill(null)}
            className="text-xs text-text-muted hover:text-text-primary underline"
          >
            Clear
          </button>
        </div>
      )}

      {/* Left: Skills Categories | Right: Project Usage Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5">
        {SKILL_CATEGORIES.map((cat, idx) => {
          const Icon = cat.icon;
          const frontContent = (
            <div className="w-full h-full min-h-[240px] bg-white relative rounded-2xl border border-surface-border shadow-card">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-24 pointer-events-none rounded-t-2xl"
                style={{ background: `linear-gradient(180deg, ${cat.color}12 0%, transparent 100%)` }}
              />
              <TiltedCardLayer depth={14} className="p-5 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-3 mb-2.5">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: `${cat.color}14`, border: `1px solid ${cat.color}2a` }}
                    >
                      <Icon size={17} style={{ color: cat.color }} aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-slate-900 text-base leading-snug">
                      {cat.title}
                    </h3>
                  </div>

                  <p className="text-xs text-text-secondary leading-relaxed mb-4">
                    {cat.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((item) => {
                      const isSelected = selectedSkill?.name === item.name;
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setSelectedSkill(isSelected ? null : item)}
                          title={item.detail}
                          className={`rounded-lg px-2.5 py-1 text-xs font-medium border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                            isSelected
                              ? 'bg-accent text-white border-accent'
                              : 'bg-bg-secondary/80 text-text-primary border-surface-border hover:border-accent/40 hover:bg-white'
                          }`}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </TiltedCardLayer>
            </div>
          );

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <TiltedCard frontContent={frontContent} className="h-full min-h-[240px]" />
            </motion.div>
          );
        })}
        </div>

        {/* Right Side: Project Usage Showcase (AccordionGallery) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl bg-white border border-surface-border shadow-card p-4">
            <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base mb-3">
              Where I use these skills
            </h3>
            <AccordionGallery
              items={GALLERY_ITEMS}
              defaultIndex={2}
              expandRatio={0.52}
              trigger="hover"
              accentColor="#ffffff"
              overlayColor="#0b0b0c"
              textColor="#ffffff"
              grayscale
              showLabels
              duration={0.6}
              ease="power3.out"
              parallax={0.5}
              tilt={8}
              stagger={0.06}
              height={360}
              gap={10}
              radius={16}
              orientation="horizontal"
            />
          </div>

          <div className="rounded-2xl bg-white border border-surface-border shadow-card p-4">
            <div className="grid grid-cols-1 gap-2">
              {SKILL_CONNECTIONS.map((row) => (
                <div
                  key={row.skill}
                  className="flex items-center gap-2 rounded-xl bg-bg-secondary/70 border border-surface-border px-3 py-2 text-xs"
                >
                  <span className="font-semibold text-accent shrink-0">{row.skill}</span>
                  <FiArrowRight className="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true" />
                  <span className="text-text-secondary truncate">{row.projects}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

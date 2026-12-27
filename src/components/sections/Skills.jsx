import { useState } from 'react';
import { FiArrowRight, FiLayers } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import AccordionGallery from '../ui/AccordionGallery';

const SKILL_CATEGORIES = [
  {
    image: 'https://picsum.photos/id/1015/900/1200',
    label: 'Programming Languages',
    link: '#projects',
    description: 'Core languages powering backend services, ML pipelines, and interactive web apps.',
    skills: ['Python', 'JavaScript', 'SQL'],
    workflow: [
      { project: 'Friday AI', usage: 'Python for voice/automation logic & API orchestration' },
      { project: 'Career Compass', usage: 'Python & SQL for ML scoring and data queries' },
      { project: 'Portfolio', usage: 'JavaScript (React) for interactive UI & gestures' },
    ],
  },
  {
    image: 'https://picsum.photos/id/1018/900/1200',
    label: 'Backend Development',
    link: '#projects',
    description: 'Designing modular Flask REST APIs, service architectures, and data workflows.',
    skills: ['Flask', 'REST API Development', 'API Integration', 'Backend Architecture', 'Database Design'],
    workflow: [
      { project: 'Taskora', usage: 'Flask REST APIs & structured backend architecture' },
      { project: 'Career Compass', usage: 'Flask endpoints serving ML predictions' },
      { project: 'SmartRank', usage: 'Backend ranking logic & API integration' },
    ],
  },
  {
    image: 'https://picsum.photos/id/1039/900/1200',
    label: 'Frontend Development',
    link: '#projects',
    description: 'Building responsive, accessible interfaces with React.js and Tailwind CSS.',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Web Design'],
    workflow: [
      { project: 'Portfolio', usage: 'React 19 + Tailwind CSS + GSAP/Framer Motion deck' },
      { project: 'Taskora', usage: 'Responsive React UI components & state management' },
    ],
  },
  {
    image: 'https://picsum.photos/id/1043/900/1200',
    label: 'AI & Machine Learning',
    link: '#projects',
    description: 'Training predictive models and integrating LLMs with structured validation.',
    skills: ['Machine Learning', 'Scikit-learn', 'XGBoost', 'Random Forest', 'LLM Integration', 'Generative AI', 'Prompt Engineering'],
    workflow: [
      { project: 'Customer Churn', usage: 'XGBoost & Random Forest classification pipelines' },
      { project: 'Career Compass', usage: 'Scikit-learn & XGBoost recommendation engine' },
      { project: 'AI Portfolio Guide', usage: 'Dual-provider Groq + Gemini LLM integration' },
    ],
  },
  {
    image: 'https://picsum.photos/id/1044/900/1200',
    label: 'Databases',
    link: '#projects',
    description: 'Managing structured application data across local and cloud databases.',
    skills: ['SQLite', 'MySQL', 'PostgreSQL', 'Supabase'],
    workflow: [
      { project: 'Taskora', usage: 'Supabase Postgres storage & authentication' },
      { project: 'Friday AI', usage: 'Supabase & SQLite for task/session persistence' },
    ],
  },
  {
    image: 'https://picsum.photos/id/1047/900/1200',
    label: 'Tools & Platforms',
    link: '#projects',
    description: 'Version control, API testing, workflow automation, and containerization.',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'n8n', 'Power BI', 'Docker'],
    workflow: [
      { project: 'Friday AI', usage: 'n8n multi-step automation workflows' },
      { project: 'API Builds', usage: 'Postman endpoint testing & Git/GitHub CI deploys' },
    ],
  },
];

const Skills = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCategory = SKILL_CATEGORIES[activeIndex] || SKILL_CATEGORIES[0];

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <SectionHeader
        badge="Technical Capabilities"
        title="Skills & Technologies"
        subtitle="Hover or select a category on the left to explore how those skills power my projects."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Interactive AccordionGallery */}
        <div className="lg:col-span-7">
          <AccordionGallery
            items={SKILL_CATEGORIES}
            defaultIndex={0}
            expandRatio={0.48}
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
            height={460}
            gap={10}
            radius={16}
            orientation="horizontal"
            onActiveChange={setActiveIndex}
          />
        </div>

        {/* Right Side: Live Project Workflow & Skill Usage */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-surface-border shadow-card p-6 space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-accent">
              <FiLayers className="w-3.5 h-3.5" aria-hidden="true" />
              Category {activeIndex + 1} of {SKILL_CATEGORIES.length}
            </span>
            <h3 className="font-display font-bold text-slate-900 text-xl mt-1">
              {activeCategory.label}
            </h3>
            <p className="text-xs sm:text-sm text-text-secondary mt-1.5 leading-relaxed">
              {activeCategory.description}
            </p>
          </div>

          {/* Technologies */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
              Technologies
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {activeCategory.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-bg-secondary/80 border border-surface-border px-2.5 py-1 text-xs font-medium text-text-primary"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Project Workflow */}
          <div className="pt-4 border-t border-surface-border">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2.5">
              Project Workflow &amp; Usage
            </h4>
            <div className="space-y-2.5">
              {activeCategory.workflow.map((item) => (
                <div
                  key={item.project}
                  className="rounded-xl bg-bg-secondary/60 border border-surface-border p-3 text-xs"
                >
                  <div className="flex items-center gap-1.5 font-semibold text-accent">
                    <span>{item.project}</span>
                    <FiArrowRight className="w-3 h-3" aria-hidden="true" />
                  </div>
                  <p className="text-text-secondary mt-1 leading-relaxed">
                    {item.usage}
                  </p>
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

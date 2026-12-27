import { useState } from 'react';
import { FiArrowRight, FiLayers } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import AccordionGallery from '../ui/AccordionGallery';
import AgentRelay from '../ui/AgentRelay';

const SKILL_CATEGORIES = [
  {
    image: 'https://picsum.photos/id/1015/900/1200',
    label: 'Programming Languages',
    link: '#projects',
    description: 'Core languages powering backend services, ML pipelines, and interactive web apps.',
    skills: ['Python', 'JavaScript', 'SQL'],
  },
  {
    image: 'https://picsum.photos/id/1018/900/1200',
    label: 'Backend Development',
    link: '#projects',
    description: 'Designing modular Flask REST APIs, service architectures, and data workflows.',
    skills: ['Flask', 'REST API Development', 'API Integration', 'Backend Architecture', 'Database Design'],
  },
  {
    image: 'https://picsum.photos/id/1039/900/1200',
    label: 'Frontend Development',
    link: '#projects',
    description: 'Building responsive, accessible interfaces with React.js and Tailwind CSS.',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Web Design'],
  },
  {
    image: 'https://picsum.photos/id/1043/900/1200',
    label: 'AI & Machine Learning',
    link: '#projects',
    description: 'Training predictive models and integrating LLMs with structured validation.',
    skills: ['Machine Learning', 'Scikit-learn', 'XGBoost', 'Random Forest', 'LLM Integration', 'Generative AI', 'Prompt Engineering'],
  },
  {
    image: 'https://picsum.photos/id/1044/900/1200',
    label: 'Databases',
    link: '#projects',
    description: 'Managing structured application data across local and cloud databases.',
    skills: ['SQLite', 'MySQL', 'PostgreSQL', 'Supabase'],
  },
  {
    image: 'https://picsum.photos/id/1047/900/1200',
    label: 'Tools & Platforms',
    link: '#projects',
    description: 'Version control, API testing, workflow automation, and containerization.',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'n8n', 'Power BI', 'Docker'],
  },
];

const PROJECT_AGENTS = [
  {
    id: 'friday',
    name: 'Friday AI',
    task: 'Voice & Automation',
    color: '#2563eb',
    stack: ['Python', 'n8n', 'Supabase', 'LLM Integration'],
    steps: [
      'Python handles voice command routing and local automation triggers.',
      'n8n orchestrates multi-step background workflows and API calls.',
      'Supabase stores session state and task history.',
    ],
  },
  {
    id: 'career-compass',
    name: 'Career Compass',
    task: 'ML Recommendations',
    color: '#059669',
    stack: ['Python', 'Flask', 'Scikit-learn', 'XGBoost', 'SQL'],
    steps: [
      'Scikit-learn & XGBoost evaluate user profiles for career-path scoring.',
      'Flask exposes REST APIs to serve real-time predictions.',
      'SQL manages structured skill and role datasets.',
    ],
  },
  {
    id: 'taskora',
    name: 'Taskora',
    task: 'Full-Stack App',
    color: '#4f46e5',
    stack: ['React.js', 'Tailwind CSS', 'Flask', 'Supabase'],
    steps: [
      'React.js & Tailwind CSS power the responsive task-management UI.',
      'Flask REST APIs handle business logic and validation.',
      'Supabase provides Postgres persistence and authentication.',
    ],
  },
  {
    id: 'smartrank',
    name: 'SmartRank',
    task: 'Ranking Engine',
    color: '#0284c7',
    stack: ['Python', 'Flask', 'REST API Development', 'PostgreSQL'],
    steps: [
      'Flask backend processes ranking queries and scoring logic.',
      'REST APIs return structured, sorted results with low latency.',
    ],
  },
  {
    id: 'customer-churn',
    name: 'Customer Churn',
    task: 'Predictive ML',
    color: '#0d9488',
    stack: ['Python', 'Scikit-learn', 'XGBoost', 'Random Forest'],
    steps: [
      'Random Forest & XGBoost models predict customer retention risk.',
      'Scikit-learn pipelines handle preprocessing and evaluation.',
    ],
  },
];

const Skills = () => {
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState('friday');

  const activeCategory = SKILL_CATEGORIES[activeCategoryIdx] || SKILL_CATEGORIES[0];
  const activeProject =
    PROJECT_AGENTS.find((p) => p.id === selectedProjectId) || PROJECT_AGENTS[0];

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <SectionHeader
        badge="Technical Capabilities"
        title="Skills & Technologies"
        subtitle="Explore my technical stack on the left and see how each skill powers real projects on the right."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Interactive Skills AccordionGallery + Category Details */}
        <div className="lg:col-span-6 space-y-4">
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
            height={360}
            gap={10}
            radius={16}
            orientation="horizontal"
            onActiveChange={setActiveCategoryIdx}
          />

          <div className="rounded-2xl bg-white border border-surface-border shadow-card p-5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-accent">
              <FiLayers className="w-3.5 h-3.5" aria-hidden="true" />
              {activeCategory.label}
            </span>
            <p className="text-xs sm:text-sm text-text-secondary mt-1 mb-3 leading-relaxed">
              {activeCategory.description}
            </p>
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
        </div>

        {/* Right Side: AgentRelay Project Selector + Live Workflow */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl bg-white border border-surface-border shadow-card p-5 flex justify-center overflow-x-auto">
            <AgentRelay
              agents={PROJECT_AGENTS}
              value={selectedProjectId}
              onChange={setSelectedProjectId}
              label="Projects"
              width={420}
              spacing={10}
              duration={720}
              showTasks
              colored
            />
          </div>

          <div className="rounded-2xl bg-white border border-surface-border shadow-card p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-bold text-slate-900 text-base">
                {activeProject.name} — Skill Workflow
              </h3>
              <span className="text-[11px] font-mono text-accent">
                {activeProject.task}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {activeProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-accent/10 text-accent px-2 py-0.5 text-[11px] font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ul className="space-y-2 pt-2 border-t border-surface-border">
              {activeProject.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-text-secondary leading-relaxed"
                >
                  <FiArrowRight className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

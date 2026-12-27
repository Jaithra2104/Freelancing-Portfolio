import { useState, useMemo } from 'react';
import {
  SiPython,
  SiJavascript,
  SiFlask,
  SiReact,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiScikitlearn,
  SiSupabase,
  SiPostgresql,
  SiSqlite,
  SiMysql,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
} from 'react-icons/si';
import {
  FiCode,
  FiServer,
  FiLayout,
  FiDatabase,
  FiCpu,
  FiTool,
  FiLayers,
  FiArrowDownRight,
} from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import AccordionGallery from '../ui/AccordionGallery';
import ProjectWorkflow from '../skills/ProjectWorkflow';
import {
  PROJECT_WORKFLOWS,
  getProjectAgentsFromRepo,
} from '../../data/skillsExplorerData';

const SKILL_CATEGORIES = [
  {
    id: 'languages',
    label: 'Programming Languages',
    CategoryIcon: FiCode,
    accent: '#2563eb',
    bg: 'linear-gradient(145deg, #f8fafc 0%, #eff6ff 100%)',
    proficiency: 'Strong working knowledge',
    description: 'Core languages powering backend services, ML pipelines, and interactive UIs.',
    skills: [
      { name: 'Python', Icon: SiPython, color: '#2563eb' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#d97706' },
      { name: 'SQL', Icon: FiDatabase, color: '#0d9488' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Tech',
    CategoryIcon: FiServer,
    accent: '#059669',
    bg: 'linear-gradient(145deg, #f8fafc 0%, #ecfdf5 100%)',
    proficiency: 'Strong working knowledge',
    description: 'Modular Flask REST APIs, service architecture, and third-party API integrations.',
    skills: [
      { name: 'Flask', Icon: SiFlask, color: '#059669' },
      { name: 'REST APIs', Icon: FiLayers, color: '#0284c7' },
      { name: 'API Integration', Icon: FiCpu, color: '#4f46e5' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    CategoryIcon: FiLayout,
    accent: '#0284c7',
    bg: 'linear-gradient(145deg, #f8fafc 0%, #f0f9ff 100%)',
    proficiency: 'Strong working knowledge',
    description: 'Responsive, accessible React.js applications styled with Tailwind CSS.',
    skills: [
      { name: 'React.js', Icon: SiReact, color: '#0284c7' },
      { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06b6d4' },
      { name: 'HTML5', Icon: SiHtml5, color: '#ea580c' },
      { name: 'CSS3', Icon: SiCss, color: '#2563eb' },
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI & ML',
    CategoryIcon: FiCpu,
    accent: '#4f46e5',
    bg: 'linear-gradient(145deg, #f8fafc 0%, #eef2ff 100%)',
    proficiency: 'Strong working knowledge',
    description: 'Predictive ML modeling and dual-provider LLM agent orchestration.',
    skills: [
      { name: 'Scikit-learn', Icon: SiScikitlearn, color: '#f97316' },
      { name: 'XGBoost', Icon: FiCpu, color: '#4f46e5' },
      { name: 'Random Forest', Icon: FiCpu, color: '#059669' },
      { name: 'LLMs', Icon: FiLayers, color: '#7c3aed' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    CategoryIcon: FiDatabase,
    accent: '#0d9488',
    bg: 'linear-gradient(145deg, #f8fafc 0%, #f0fdfa 100%)',
    proficiency: 'Practical experience',
    description: 'Structured relational persistence across cloud Postgres and embedded SQL.',
    skills: [
      { name: 'Supabase', Icon: SiSupabase, color: '#059669' },
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#2563eb' },
      { name: 'SQLite', Icon: SiSqlite, color: '#0284c7' },
      { name: 'MySQL', Icon: SiMysql, color: '#0369a1' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    CategoryIcon: FiTool,
    accent: '#475569',
    bg: 'linear-gradient(145deg, #f8fafc 0%, #f1f5f9 100%)',
    proficiency: 'Practical experience',
    description: 'Version control, API testing, containerization, and workflow automation.',
    skills: [
      { name: 'Git', Icon: SiGit, color: '#ea580c' },
      { name: 'GitHub', Icon: SiGithub, color: '#0f172a' },
      { name: 'Docker', Icon: SiDocker, color: '#0284c7' },
      { name: 'Postman', Icon: SiPostman, color: '#f97316' },
      { name: 'n8n', Icon: FiTool, color: '#e11d48' },
    ],
  },
];

const Skills = () => {
  const projectAgents = useMemo(() => getProjectAgentsFromRepo(), []);
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState(
    projectAgents[0]?.id || 'friday'
  );

  const activeCategory = SKILL_CATEGORIES[activeCategoryIdx] || SKILL_CATEGORIES[0];
  const activeWorkflow =
    PROJECT_WORKFLOWS[selectedProjectId] || PROJECT_WORKFLOWS.friday;

  const galleryItems = useMemo(
    () =>
      SKILL_CATEGORIES.map((cat, idx) => {
        const CatIcon = cat.CategoryIcon;
        return {
          ...cat,
          renderContent: (isActive) =>
            isActive ? (
              <div className="w-full flex flex-col items-center gap-3">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-slate-200/80 px-2.5 py-0.5 text-[10px] font-mono text-slate-500 shadow-sm">
                  <span>0{idx + 1}</span>
                  <span>·</span>
                  <span>{cat.skills.length} Technologies</span>
                </div>
                <div className="flex flex-wrap justify-center gap-2 max-w-[300px]">
                  {cat.skills.map(({ name, Icon, color }) => (
                    <div
                      key={name}
                      className="flex items-center gap-2 rounded-xl bg-white border border-slate-200/90 px-3 py-2 text-slate-900 text-xs font-semibold shadow-sm"
                    >
                      <Icon className="w-4 h-4 shrink-0" style={{ color }} aria-hidden="true" />
                      <span>{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-slate-500">
                <span className="text-[10px] font-mono font-semibold text-slate-400">
                  0{idx + 1}
                </span>
                <div
                  className="w-8 h-8 rounded-xl bg-white/90 border border-slate-200/80 flex items-center justify-center shadow-sm"
                  style={{ color: cat.accent }}
                >
                  <CatIcon className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
            ),
        };
      }),
    []
  );

  const uniqueStack = useMemo(() => {
    const seen = new Set();
    const list = [];
    for (const node of activeWorkflow.nodes) {
      for (const s of node.relatedSkills || []) {
        if (!seen.has(s)) {
          seen.add(s);
          list.push(s);
        }
      }
    }
    return list;
  }, [activeWorkflow]);

  return (
    <section
      id="skills"
      aria-label="Technical Skills & Project Explorer"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto space-y-6"
    >
      <SectionHeader
        badge="Interactive Explorer"
        title="Skills &amp; Project Architecture"
        subtitle="Explore skill categories with technology logos on the left, select a project on the right, and trace its live workflow below."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Light-Theme AccordionGallery with Tech Logos */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-2xl bg-white border border-surface-border shadow-card p-5">
          <AccordionGallery
            items={galleryItems}
            defaultIndex={0}
            expandRatio={0.5}
            trigger="hover"
            accentColor="#2563eb"
            overlayColor="#f8fafc"
            textColor="#0f172a"
            grayscale={false}
            showLabels
            duration={0.55}
            ease="power3.out"
            parallax={0.3}
            tilt={6}
            stagger={0.05}
            height={300}
            gap={10}
            radius={16}
            orientation="horizontal"
            onActiveChange={setActiveCategoryIdx}
          />

          <div className="rounded-xl bg-bg-secondary/70 border border-surface-border px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-text-primary">
                {activeCategory.label}
              </div>
              <p className="text-[11px] text-text-secondary mt-0.5">
                {activeCategory.description}
              </p>
            </div>
            <span className="rounded-full bg-accent/10 text-accent px-3 py-1 text-[11px] font-medium shrink-0">
              {activeCategory.proficiency}
            </span>
          </div>
        </div>

        {/* Right: Global Project Selector + Selected Project Summary */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-surface-border shadow-card p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-accent">
                Global Project Selector
              </span>
              <h3 className="font-display font-bold text-slate-900 text-base mt-0.5">
                Select a Project
              </h3>
              <p className="text-xs text-text-muted mt-0.5">
                Choose a project from your portfolio to inspect its architecture below.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {projectAgents.map((proj) => {
                const isSelected = proj.id === selectedProjectId;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedProjectId(proj.id)}
                    aria-pressed={isSelected}
                    className={`rounded-xl px-3 py-1.5 text-xs font-medium border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isSelected
                        ? 'bg-accent text-white border-accent shadow-sm'
                        : 'bg-bg-secondary/80 text-text-primary border-surface-border hover:bg-white hover:border-accent/40'
                    }`}
                  >
                    {proj.name}
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-bg-secondary/60 border border-surface-border p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-slate-900 text-sm">
                  {activeWorkflow.name}
                </span>
                <span className="text-[11px] font-mono text-accent">
                  {activeWorkflow.nodes.length} Steps
                </span>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                {activeWorkflow.subtitle}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {uniqueStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-white border border-surface-border px-2 py-0.5 text-[11px] font-medium text-text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-text-muted pt-2 border-t border-surface-border">
            <span>Live signal workflow displayed below</span>
            <FiArrowDownRight className="w-4 h-4 text-accent" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Bottom: Full-Width AgentRelay Project Workflow */}
      <ProjectWorkflow workflow={activeWorkflow} />
    </section>
  );
};

export default Skills;

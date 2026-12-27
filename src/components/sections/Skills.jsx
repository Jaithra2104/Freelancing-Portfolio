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
  FiCpu,
  FiDatabase,
  FiTool,
  FiLayers,
  FiTerminal,
  FiBarChart2,
  FiRefreshCw,
  FiCheckCircle,
} from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import TiltedCard, { TiltedCardLayer } from '../ui/TiltedCard';

const FILTER_TABS = [
  { id: 'all', label: 'All Skills' },
  { id: 'programming', label: 'Programming' },
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'databases', label: 'Databases' },
  { id: 'tools', label: 'Tools' },
];

const SKILL_CARDS = [
  {
    id: 'programming',
    title: 'Programming Languages',
    CategoryIcon: FiCode,
    color: '#2563eb',
    proficiency: 'Strong working knowledge',
    summary: 'Core languages for backend APIs, machine learning pipelines, and interactive web apps.',
    techs: [
      { name: 'Python', Icon: SiPython, color: '#2563eb' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#d97706' },
      { name: 'SQL', Icon: FiDatabase, color: '#0d9488' },
    ],
    applications: [
      'Python for Flask APIs, ML models & automation',
      'JavaScript for React UIs & browser APIs',
      'SQL for relational schemas & filtered queries',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    CategoryIcon: FiServer,
    color: '#059669',
    proficiency: 'Strong working knowledge',
    summary: 'Modular Flask REST APIs, authentication sessions, and third-party API integrations.',
    techs: [
      { name: 'Flask', Icon: SiFlask, color: '#059669' },
      { name: 'REST APIs', Icon: FiLayers, color: '#0284c7' },
      { name: 'API Integration', Icon: FiCpu, color: '#4f46e5' },
    ],
    applications: [
      'RESTful CRUD services & route validation',
      'Session authentication & database orchestration',
      'Serving ML & LLM responses securely',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    CategoryIcon: FiLayout,
    color: '#0284c7',
    proficiency: 'Strong working knowledge',
    summary: 'Responsive, accessible React interfaces built with semantic HTML5 and Tailwind CSS.',
    techs: [
      { name: 'React.js', Icon: SiReact, color: '#0284c7' },
      { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06b6d4' },
      { name: 'HTML5', Icon: SiHtml5, color: '#ea580c' },
      { name: 'CSS3', Icon: SiCss, color: '#2563eb' },
    ],
    applications: [
      'Reusable component systems & interactive UIs',
      'Responsive layouts across desktop & mobile',
      'Reduced-motion & ARIA accessibility support',
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    CategoryIcon: FiCpu,
    color: '#4f46e5',
    proficiency: 'Strong working knowledge',
    summary: 'Supervised ML pipelines and dual-provider LLM integrations with structured validation.',
    techs: [
      { name: 'Machine Learning', Icon: FiCpu, color: '#4f46e5' },
      { name: 'Scikit-learn', Icon: SiScikitlearn, color: '#f97316' },
      { name: 'XGBoost', Icon: FiLayers, color: '#059669' },
      { name: 'Random Forest', Icon: FiLayers, color: '#0d9488' },
      { name: 'LLM Integration', Icon: FiTerminal, color: '#2563eb' },
    ],
    applications: [
      'Feature preprocessing & model evaluation',
      'XGBoost & Random Forest tabular classifiers',
      'Grounded Generative AI & prompt engineering',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    CategoryIcon: FiDatabase,
    color: '#0d9488',
    proficiency: 'Practical experience',
    summary: 'Structured relational persistence across cloud Postgres and local SQL engines.',
    techs: [
      { name: 'MySQL', Icon: SiMysql, color: '#0369a1' },
      { name: 'Supabase', Icon: SiSupabase, color: '#059669' },
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#2563eb' },
      { name: 'SQLite', Icon: SiSqlite, color: '#0284c7' },
    ],
    applications: [
      'Indexed relational queries & schema design',
      'Cloud Postgres storage via Supabase',
      'Lightweight SQLite state for local Python apps',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    CategoryIcon: FiTool,
    color: '#475569',
    proficiency: 'Practical experience',
    summary: 'Version control, API testing, visual workflow automation, and BI reporting.',
    techs: [
      { name: 'Git', Icon: SiGit, color: '#ea580c' },
      { name: 'GitHub', Icon: SiGithub, color: '#0f172a' },
      { name: 'VS Code', Icon: FiCode, color: '#2563eb' },
      { name: 'Postman', Icon: SiPostman, color: '#f97316' },
      { name: 'Docker', Icon: SiDocker, color: '#0284c7' },
      { name: 'n8n', Icon: FiTool, color: '#059669' },
      { name: 'Power BI', Icon: FiBarChart2, color: '#d97706' },
    ],
    applications: [
      'Git/GitHub version control & CI deployments',
      'Postman REST API testing & Docker setup',
      'n8n automation workflows & Power BI dashboards',
    ],
  },
];

const Skills = () => {
  const [selectedTab, setSelectedTab] = useState('all');

  const visibleCards = useMemo(() => {
    if (selectedTab === 'all') return SKILL_CARDS;
    return SKILL_CARDS.filter((c) => c.id === selectedTab);
  }, [selectedTab]);

  return (
    <section
      id="skills"
      aria-label="Skills and Technologies"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto space-y-6"
    >
      <SectionHeader
        badge="Technical Capabilities"
        title="Skills &amp; Technologies"
        subtitle="Hover to explore depth and click any card to flip for practical applications."
      />

      {/* Category Navigation */}
      <nav aria-label="Skill categories" className="flex flex-wrap justify-center gap-2">
        {FILTER_TABS.map((tab) => {
          const isSelected = tab.id === selectedTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedTab(tab.id)}
              aria-pressed={isSelected}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isSelected
                  ? 'bg-accent text-white border-accent shadow-sm'
                  : 'bg-white text-text-secondary border-surface-border hover:text-text-primary hover:border-accent/40'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* 3D TiltedCard Grid */}
      <div
        className={`grid gap-6 ${
          visibleCards.length === 1
            ? 'grid-cols-1 max-w-md mx-auto'
            : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {visibleCards.map((card, idx) => {
          const CatIcon = card.CategoryIcon;

          const backContent = (
            <div className="w-full h-full bg-white p-5 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-20 pointer-events-none"
                style={{ background: `linear-gradient(180deg, ${card.color}12 0%, transparent 100%)` }}
              />
              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-mono font-semibold uppercase tracking-wider"
                    style={{ color: card.color }}
                  >
                    Practical Usage
                  </span>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[10px] font-medium"
                    style={{ background: `${card.color}14`, color: card.color }}
                  >
                    {card.proficiency}
                  </span>
                </div>

                <h4 className="font-display font-bold text-slate-900 text-base">
                  {card.title}
                </h4>

                <ul className="space-y-2 pt-1">
                  {card.applications.map((app) => (
                    <li
                      key={app}
                      className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                    >
                      <FiCheckCircle
                        className="w-3.5 h-3.5 shrink-0 mt-0.5"
                        style={{ color: card.color }}
                        aria-hidden="true"
                      />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
                <span>Click to flip back</span>
                <FiRefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </div>
          );

          return (
            <TiltedCard
              key={card.id}
              captionText={`${card.title} — Click to flip`}
              containerHeight="310px"
              containerWidth="100%"
              imageHeight="310px"
              imageWidth="100%"
              rotateAmplitude={10}
              scaleOnHover={1.03}
              glare={0.35}
              shadow={0.35}
              introDelay={idx * 60}
              backContent={backContent}
              className="w-full"
            >
              <div className="w-full h-full bg-white relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-24 pointer-events-none"
                  style={{
                    background: `linear-gradient(180deg, ${card.color}14 0%, transparent 100%)`,
                  }}
                />

                <TiltedCardLayer depth={22} className="p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            background: `${card.color}14`,
                            border: `1px solid ${card.color}2a`,
                            color: card.color,
                          }}
                        >
                          <CatIcon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <h3 className="font-display font-bold text-slate-900 text-base leading-snug truncate">
                          {card.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {card.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {card.techs.map(({ name, Icon, color }) => (
                        <span
                          key={name}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 border border-slate-200/80 px-2.5 py-1 text-xs font-medium text-slate-800"
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" style={{ color }} aria-hidden="true" />
                          <span>{name}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-medium"
                      style={{ background: `${card.color}12`, color: card.color }}
                    >
                      {card.proficiency}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <FiRefreshCw className="w-3 h-3" aria-hidden="true" />
                      Flip
                    </span>
                  </div>
                </TiltedCardLayer>
              </div>
            </TiltedCard>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;

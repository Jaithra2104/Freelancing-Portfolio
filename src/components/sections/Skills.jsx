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
    index: '01',
    title: 'Programming Languages',
    subtitle: 'Core General-Purpose & Query Languages',
    CategoryIcon: FiCode,
    accent: '#2563eb',
    cardBg: 'linear-gradient(145deg, #0f172a 0%, #1e3a8a 100%)',
    pillBg: 'rgba(147, 197, 253, 0.16)',
    pillText: '#bfdbfe',
    pillBorder: 'rgba(147, 197, 253, 0.35)',
    proficiency: 'Strong working knowledge',
    explanation:
      'Foundational languages I rely on daily to write clean backend logic, train predictive ML models, build interactive React interfaces, and query relational databases.',
    techs: [
      { name: 'Python', role: 'Backend, ML & Automation', Icon: SiPython, color: '#2563eb' },
      { name: 'JavaScript', role: 'Interactive Web & Browser APIs', Icon: SiJavascript, color: '#d97706' },
      { name: 'SQL', role: 'Schema Design & Data Queries', Icon: FiDatabase, color: '#0d9488' },
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend Development',
    subtitle: 'Server Logic, Routing & API Design',
    CategoryIcon: FiServer,
    accent: '#059669',
    cardBg: 'linear-gradient(145deg, #064e3b 0%, #047857 100%)',
    pillBg: 'rgba(167, 243, 208, 0.16)',
    pillText: '#a7f3d0',
    pillBorder: 'rgba(167, 243, 208, 0.35)',
    proficiency: 'Strong working knowledge',
    explanation:
      'Designing lightweight, modular server architectures, structured RESTful endpoints, session authentication, and reliable integrations with external data and AI services.',
    techs: [
      { name: 'Flask', role: 'Python Micro-Framework & Routing', Icon: SiFlask, color: '#059669' },
      { name: 'REST API Development', role: 'JSON Endpoints & Validation', Icon: FiLayers, color: '#0284c7' },
      { name: 'Backend Architecture', role: 'Auth, Services & DB Orchestration', Icon: FiServer, color: '#1d4ed8' },
    ],
  },
  {
    id: 'frontend',
    index: '03',
    title: 'Frontend Development',
    subtitle: 'Responsive Interfaces & Design Systems',
    CategoryIcon: FiLayout,
    accent: '#0284c7',
    cardBg: 'linear-gradient(145deg, #0c4a6e 0%, #0369a1 100%)',
    pillBg: 'rgba(186, 230, 253, 0.16)',
    pillText: '#bae6fd',
    pillBorder: 'rgba(186, 230, 253, 0.35)',
    proficiency: 'Strong working knowledge',
    explanation:
      'Crafting accessible, responsive user interfaces with modular React components, semantic HTML markup, fluid motion, and utility-first Tailwind styling across all viewports.',
    techs: [
      { name: 'React.js', role: 'Component Architecture & State', Icon: SiReact, color: '#0284c7' },
      { name: 'Tailwind CSS', role: 'Design Tokens & Responsive Grids', Icon: SiTailwindcss, color: '#06b6d4' },
      { name: 'HTML5', role: 'Semantic & Accessible Markup', Icon: SiHtml5, color: '#ea580c' },
      { name: 'CSS3', role: 'Layouts, Transitions & Motion', Icon: SiCss, color: '#2563eb' },
    ],
  },
  {
    id: 'ai-ml',
    index: '04',
    title: 'AI & Machine Learning',
    subtitle: 'Predictive Modeling & LLM Engineering',
    CategoryIcon: FiCpu,
    accent: '#4f46e5',
    cardBg: 'linear-gradient(145deg, #1e1b4b 0%, #3730a3 100%)',
    pillBg: 'rgba(199, 210, 254, 0.16)',
    pillText: '#c7d2fe',
    pillBorder: 'rgba(199, 210, 254, 0.35)',
    proficiency: 'Strong working knowledge',
    explanation:
      'Building end-to-end supervised learning pipelines for tabular classification alongside grounded Generative AI assistants with structured prompt and provider orchestration.',
    techs: [
      { name: 'Machine Learning', role: 'End-to-End Modeling Pipelines', Icon: FiCpu, color: '#3730a3' },
      { name: 'Scikit-learn', role: 'Preprocessing & Evaluation', Icon: SiScikitlearn, color: '#ea580c' },
      { name: 'XGBoost', role: 'Gradient Boosted Trees', Icon: FiLayers, color: '#047857' },
      { name: 'Random Forest', role: 'Ensemble Classification', Icon: FiLayers, color: '#0d9488' },
      { name: 'Generative AI', role: 'Conversational Assistants', Icon: FiTerminal, color: '#1d4ed8' },
      { name: 'LLM Integration', role: 'Groq & Gemini Routing', Icon: FiCode, color: '#0369a1' },
      { name: 'Prompt Engineering', role: 'Grounded Output Control', Icon: FiTerminal, color: '#047857' },
    ],
  },
  {
    id: 'databases',
    index: '05',
    title: 'Databases',
    subtitle: 'Relational & Cloud Data Persistence',
    CategoryIcon: FiDatabase,
    accent: '#0d9488',
    cardBg: 'linear-gradient(145deg, #134e4a 0%, #0f766e 100%)',
    pillBg: 'rgba(153, 246, 228, 0.16)',
    pillText: '#99f6e4',
    pillBorder: 'rgba(153, 246, 228, 0.35)',
    proficiency: 'Practical experience',
    explanation:
      'Modeling normalized schemas, indexing historical cutoff datasets, and managing persistent user and application records across both local SQL and cloud-hosted Postgres.',
    techs: [
      { name: 'MySQL', role: 'Relational Web & Cutoff Storage', Icon: SiMysql, color: '#0369a1' },
      { name: 'Supabase', role: 'Cloud Postgres & Integrations', Icon: SiSupabase, color: '#059669' },
      { name: 'PostgreSQL', role: 'Structured Querying & Integrity', Icon: SiPostgresql, color: '#1d4ed8' },
      { name: 'SQLite', role: 'Embedded Local Persistence', Icon: SiSqlite, color: '#0284c7' },
    ],
  },
  {
    id: 'tools',
    index: '06',
    title: 'Tools & Platforms',
    subtitle: 'Version Control, Automation & BI',
    CategoryIcon: FiTool,
    accent: '#475569',
    cardBg: 'linear-gradient(145deg, #1e293b 0%, #334155 100%)',
    pillBg: 'rgba(226, 232, 240, 0.14)',
    pillText: '#e2e8f0',
    pillBorder: 'rgba(226, 232, 240, 0.3)',
    proficiency: 'Practical experience',
    explanation:
      'Everyday engineering tooling for source control, API verification, container environments, multi-step workflow automation, and interactive business intelligence dashboards.',
    techs: [
      { name: 'Git', role: 'Version Control & Branching', Icon: SiGit, color: '#ea580c' },
      { name: 'GitHub', role: 'Repositories & Deployments', Icon: SiGithub, color: '#0f172a' },
      { name: 'VS Code', role: 'Primary Development IDE', Icon: FiCode, color: '#2563eb' },
      { name: 'Postman', role: 'REST API Testing & Payloads', Icon: SiPostman, color: '#ea580c' },
      { name: 'Docker', role: 'Container Environments', Icon: SiDocker, color: '#0284c7' },
      { name: 'n8n', role: 'Visual Workflow Automation', Icon: FiTool, color: '#059669' },
      { name: 'Power BI', role: 'Analytical Dashboards', Icon: FiBarChart2, color: '#d97706' },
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
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-5xl mx-auto"
    >
      <SectionHeader
        label="Technical Capabilities"
        title={
          <>
            Skills &amp; <span className="gradient-text">Technologies</span>
          </>
        }
        subtitle="Click any card to flip between the capability overview and the specific technologies I use."
      />

      {/* Category Filter Navigation */}
      <nav
        aria-label="Skill categories"
        className="flex flex-wrap justify-center gap-2 mb-10"
      >
        {FILTER_TABS.map((tab) => {
          const isSelected = tab.id === selectedTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedTab(tab.id)}
              aria-pressed={isSelected}
              className={`rounded-full px-4 py-1.5 text-xs font-medium border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white/90 text-slate-600 border-slate-200/90 hover:bg-white hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Spacious One-After-Another Cards Grid */}
      <div
        className={`grid gap-7 ${
          visibleCards.length === 1
            ? 'grid-cols-1 max-w-xl mx-auto'
            : 'grid-cols-1 md:grid-cols-2'
        }`}
      >
        {visibleCards.map((card, idx) => {
          const CatIcon = card.CategoryIcon;

          const backContent = (
            <div className="w-full h-full bg-white relative flex flex-col justify-between p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 pointer-events-none"
                style={{ background: card.cardBg }}
              />

              <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="text-[11px] font-mono font-semibold uppercase tracking-wider truncate"
                    style={{ color: card.accent }}
                  >
                    {card.title}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-400 shrink-0">
                  {card.techs.length} Technologies
                </span>
              </div>

              <div className="relative z-10 flex-1 overflow-y-auto py-3 pr-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {card.techs.map(({ name, role, Icon, color }) => (
                    <div
                      key={name}
                      className="flex items-center gap-2.5 rounded-xl bg-slate-50/90 border border-slate-200/75 px-3 py-2.5"
                    >
                      <div
                        className="w-8 h-8 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center shrink-0 shadow-xs"
                        style={{ color }}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 truncate">
                          {name}
                        </div>
                        <div className="text-[10px] text-slate-500 truncate">
                          {role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-400 pt-3 border-t border-slate-100">
                <span>Click card to return to overview</span>
                <FiRefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </div>
          );

          return (
            <TiltedCard
              key={card.id}
              captionText={`${card.title} — Click to view technologies`}
              containerHeight="340px"
              containerWidth="100%"
              imageHeight="340px"
              imageWidth="100%"
              rotateAmplitude={8}
              scaleOnHover={1.025}
              glare={0.28}
              shadow={0.25}
              radius={20}
              introDelay={idx * 70}
              backContent={backContent}
              className="w-full"
            >
              <div
                className="w-full h-full relative text-white"
                style={{ background: card.cardBg }}
              >
                <TiltedCardLayer
                  depth={22}
                  className="p-6 sm:p-7 flex flex-col justify-between"
                >
                  {/* Top Meta Row */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-white/50">
                      {card.index}
                    </span>
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-medium border"
                      style={{
                        background: card.pillBg,
                        color: card.pillText,
                        borderColor: card.pillBorder,
                      }}
                    >
                      {card.proficiency}
                    </span>
                  </div>

                  {/* Centerpiece: Tech Label & Clear Explanation */}
                  <div className="my-auto py-3 space-y-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border"
                        style={{
                          background: card.pillBg,
                          borderColor: card.pillBorder,
                          color: '#ffffff',
                        }}
                      >
                        <CatIcon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-white text-xl leading-tight">
                          {card.title}
                        </h3>
                        <p
                          className="text-xs font-medium mt-0.5 truncate"
                          style={{ color: card.pillText }}
                        >
                          {card.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-[13px] text-slate-200/90 leading-relaxed">
                      {card.explanation}
                    </p>
                  </div>

                  {/* Bottom Cue */}
                  <div className="flex items-center justify-between pt-3.5 border-t border-white/15 text-xs">
                    <span className="font-mono text-[11px] text-white/65">
                      {card.techs.length} Verified Technologies
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 font-medium"
                      style={{ color: card.pillText }}
                    >
                      <span>View stack</span>
                      <FiRefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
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

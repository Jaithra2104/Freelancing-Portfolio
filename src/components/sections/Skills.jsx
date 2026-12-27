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
  FiDatabase,
  FiCpu,
  FiTool,
  FiLayers,
  FiServer,
  FiTerminal,
  FiCode,
  FiBarChart2,
  FiCheckCircle,
} from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import AccordionGallery from '../ui/AccordionGallery';
import {
  SKILL_FILTER_TABS,
  SKILLS_SHOWCASE,
} from '../../data/skillsShowcaseData';

const SKILL_ICON_MAP = {
  python: SiPython,
  javascript: SiJavascript,
  sql: FiDatabase,
  flask: SiFlask,
  'rest-api': FiLayers,
  'backend-dev': FiServer,
  react: SiReact,
  tailwind: SiTailwindcss,
  html5: SiHtml5,
  css3: SiCss,
  'machine-learning': FiCpu,
  'scikit-learn': SiScikitlearn,
  xgboost: FiCpu,
  'random-forest': FiCpu,
  genai: FiLayers,
  'llm-integration': FiCode,
  'prompt-engineering': FiTerminal,
  mysql: SiMysql,
  supabase: SiSupabase,
  postgresql: SiPostgresql,
  sqlite: SiSqlite,
  git: SiGit,
  github: SiGithub,
  vscode: FiCode,
  postman: SiPostman,
  docker: SiDocker,
  n8n: FiTool,
  powerbi: FiBarChart2,
};

const Skills = () => {
  const [selectedTab, setSelectedTab] = useState('all');
  const [activeSkillIdx, setActiveSkillIdx] = useState(0);

  const visibleSkills = useMemo(() => {
    if (selectedTab === 'all') {
      return SKILLS_SHOWCASE.filter((s) => s.featuredInAll);
    }
    return SKILLS_SHOWCASE.filter((s) => s.category === selectedTab);
  }, [selectedTab]);

  const safeIdx = Math.min(activeSkillIdx, Math.max(0, visibleSkills.length - 1));
  const activeSkill = visibleSkills[safeIdx] || visibleSkills[0];
  const ActiveIcon = SKILL_ICON_MAP[activeSkill?.id] || FiCpu;

  const galleryItems = useMemo(
    () =>
      visibleSkills.map((skill) => {
        const Icon = SKILL_ICON_MAP[skill.id] || FiCpu;
        return {
          id: skill.id,
          label: skill.name,
          bg: skill.bg,
          renderContent: (isActive) =>
            isActive ? (
              <div className="w-full max-w-[300px] flex flex-col items-center text-center gap-2.5 px-2">
                <div
                  className="w-12 h-12 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-center justify-center transition-transform duration-300"
                  style={{ color: skill.color }}
                >
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-medium"
                  style={{
                    background: `${skill.color}14`,
                    color: skill.color,
                  }}
                >
                  {skill.proficiency}
                </span>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {skill.description}
                </p>
                <div className="flex flex-wrap justify-center gap-1">
                  {skill.related.slice(0, 4).map((rel) => (
                    <span
                      key={rel}
                      className="rounded-md bg-white/95 border border-slate-200/80 px-2 py-0.5 text-[10px] font-medium text-slate-700"
                    >
                      {rel}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 px-1">
                <div
                  className="w-9 h-9 rounded-xl bg-white/95 border border-slate-200/80 shadow-sm flex items-center justify-center"
                  style={{ color: skill.color }}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="text-[10px] font-semibold text-slate-600 truncate max-w-[68px]">
                  {skill.name}
                </span>
              </div>
            ),
        };
      }),
    [visibleSkills]
  );

  const handleTabChange = (tabId) => {
    setSelectedTab(tabId);
    setActiveSkillIdx(0);
  };

  return (
    <section
      id="skills"
      aria-label="Skills and Technologies"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto space-y-6"
    >
      <SectionHeader
        badge="Technical Capabilities"
        title="Skills &amp; Technologies"
        subtitle="Filter by category and hover or select any technology card to explore my practical experience."
      />

      {/* Category Navigation */}
      <nav
        aria-label="Skill categories"
        className="flex flex-wrap justify-center gap-2"
      >
        {SKILL_FILTER_TABS.map((tab) => {
          const isSelected = tab.id === selectedTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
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

      {/* Expandable Animated Skill Card Gallery */}
      <div className="rounded-2xl bg-white border border-surface-border shadow-card p-4 sm:p-6">
        <AccordionGallery
          key={selectedTab}
          items={galleryItems}
          defaultIndex={0}
          expandRatio={0.48}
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
          height={320}
          gap={10}
          radius={16}
          orientation="horizontal"
          onActiveChange={setActiveSkillIdx}
        />
      </div>

      {/* Selected Skill Details Panel */}
      {activeSkill && (
        <div className="rounded-2xl bg-white border border-surface-border shadow-card p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-7 space-y-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
                style={{
                  background: `${activeSkill.color}12`,
                  color: activeSkill.color,
                  borderColor: `${activeSkill.color}2a`,
                }}
              >
                <ActiveIcon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900 text-lg leading-tight">
                  {activeSkill.name}
                </h3>
                <span className="text-xs text-text-muted">
                  {activeSkill.categoryLabel}
                </span>
              </div>
              <span
                className="md:ml-auto rounded-full px-3 py-1 text-[11px] font-medium"
                style={{
                  background: `${activeSkill.color}12`,
                  color: activeSkill.color,
                }}
              >
                {activeSkill.proficiency}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              {activeSkill.description}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] font-semibold text-text-muted mr-1">
                Related:
              </span>
              {activeSkill.related.map((item) => (
                <span
                  key={item}
                  className="rounded-lg bg-bg-secondary/80 border border-surface-border px-2.5 py-0.5 text-xs font-medium text-text-primary"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 rounded-xl bg-bg-secondary/60 border border-surface-border p-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2.5">
              Practical Applications
            </h4>
            <ul className="space-y-2">
              {activeSkill.applications.map((app) => (
                <li
                  key={app}
                  className="flex items-start gap-2 text-xs text-text-secondary leading-relaxed"
                >
                  <FiCheckCircle
                    className="w-3.5 h-3.5 shrink-0 mt-0.5"
                    style={{ color: activeSkill.color }}
                    aria-hidden="true"
                  />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};

export default Skills;

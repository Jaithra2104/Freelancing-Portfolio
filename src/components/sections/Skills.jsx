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
import { FiDatabase, FiCpu, FiTool, FiLayers } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import AccordionGallery from '../ui/AccordionGallery';
import AgentRelay from '../ui/AgentRelay';
import ProjectWorkflow from '../skills/ProjectWorkflow';
import {
  PROJECT_WORKFLOWS,
  getProjectAgentsFromRepo,
} from '../../data/skillsExplorerData';

const SKILL_CATEGORIES = [
  {
    id: 'languages',
    label: 'Programming Languages',
    bg: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
    proficiency: 'Strong working knowledge',
    skills: [
      { name: 'Python', Icon: SiPython },
      { name: 'JavaScript', Icon: SiJavascript },
      { name: 'SQL', Icon: FiDatabase },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Tech',
    bg: 'linear-gradient(135deg, #064e3b 0%, #059669 100%)',
    proficiency: 'Strong working knowledge',
    skills: [
      { name: 'Flask', Icon: SiFlask },
      { name: 'REST APIs', Icon: FiLayers },
      { name: 'API Integration', Icon: FiCpu },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    bg: 'linear-gradient(135deg, #0c4a6e 0%, #0284c7 100%)',
    proficiency: 'Strong working knowledge',
    skills: [
      { name: 'React.js', Icon: SiReact },
      { name: 'Tailwind CSS', Icon: SiTailwindcss },
      { name: 'HTML5', Icon: SiHtml5 },
      { name: 'CSS3', Icon: SiCss },
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI & ML',
    bg: 'linear-gradient(135deg, #312e81 0%, #4f46e5 100%)',
    proficiency: 'Strong working knowledge',
    skills: [
      { name: 'Scikit-learn', Icon: SiScikitlearn },
      { name: 'XGBoost', Icon: FiCpu },
      { name: 'Random Forest', Icon: FiCpu },
      { name: 'LLMs', Icon: FiLayers },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    bg: 'linear-gradient(135deg, #134e4a 0%, #0d9488 100%)',
    proficiency: 'Practical experience',
    skills: [
      { name: 'Supabase', Icon: SiSupabase },
      { name: 'PostgreSQL', Icon: SiPostgresql },
      { name: 'SQLite', Icon: SiSqlite },
      { name: 'MySQL', Icon: SiMysql },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    bg: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
    proficiency: 'Practical experience',
    skills: [
      { name: 'Git', Icon: SiGit },
      { name: 'GitHub', Icon: SiGithub },
      { name: 'Docker', Icon: SiDocker },
      { name: 'Postman', Icon: SiPostman },
      { name: 'n8n', Icon: FiTool },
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
      SKILL_CATEGORIES.map((cat) => ({
        ...cat,
        renderContent: (isActive) =>
          isActive ? (
            <div className="flex flex-wrap justify-center gap-2.5 max-w-[260px]">
              {cat.skills.map(({ name, Icon }) => (
                <div
                  key={name}
                  className="flex items-center gap-2 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 px-3 py-2 text-white text-xs font-medium shadow-sm"
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          ) : null,
      })),
    []
  );

  const relayStackAgents = useMemo(
    () =>
      activeWorkflow.nodes.map((node, idx) => ({
        id: node.id,
        name: node.tech,
        task: node.name,
        color: ['#2563eb', '#059669', '#4f46e5', '#0284c7', '#0d9488'][idx % 5],
      })),
    [activeWorkflow]
  );

  return (
    <section
      id="skills"
      aria-label="Technical Skills & Project Explorer"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto space-y-6"
    >
      <SectionHeader
        badge="Interactive Explorer"
        title="Skills &amp; Project Architecture"
        subtitle="Explore skill categories with technology logos on the left, and inspect how each project uses them on the right."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: AccordionGallery with Tech Logos */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-2xl bg-white border border-surface-border shadow-card p-5">
          <AccordionGallery
            items={galleryItems}
            defaultIndex={0}
            expandRatio={0.48}
            trigger="hover"
            accentColor="#ffffff"
            overlayColor="#0b0b0c"
            textColor="#ffffff"
            grayscale={false}
            showLabels
            duration={0.6}
            ease="power3.out"
            parallax={0.4}
            tilt={8}
            stagger={0.06}
            height={320}
            gap={10}
            radius={16}
            orientation="horizontal"
            onActiveChange={setActiveCategoryIdx}
          />

          <div className="rounded-xl bg-bg-secondary/70 border border-surface-border px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-text-primary">
              {activeCategory.label}
            </span>
            <span className="rounded-full bg-accent/10 text-accent px-3 py-1 text-[11px] font-medium">
              {activeCategory.proficiency}
            </span>
          </div>
        </div>

        {/* Right: Project Selector + AgentRelay focused on the selected project's stack */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-surface-border shadow-card p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {projectAgents.map((proj) => {
              const isSelected = proj.id === selectedProjectId;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium border transition-colors ${
                    isSelected
                      ? 'bg-accent text-white border-accent'
                      : 'bg-bg-secondary/80 text-text-primary border-surface-border hover:bg-white'
                  }`}
                >
                  {proj.name}
                </button>
              );
            })}
          </div>

          <div className="w-full flex justify-center overflow-x-auto py-1">
            <AgentRelay
              key={activeWorkflow.id}
              agents={relayStackAgents}
              label={activeWorkflow.name}
              width={360}
              spacing={10}
              duration={720}
              showTasks
              colored
            />
          </div>
        </div>
      </div>

      {/* Bottom: Full-Width Dynamic Project Workflow */}
      <ProjectWorkflow workflow={activeWorkflow} />
    </section>
  );
};

export default Skills;

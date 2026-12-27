import { useState, useMemo } from 'react';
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
    skills: ['Python', 'JavaScript', 'SQL'],
    proficiency: 'Strong working knowledge',
  },
  {
    id: 'backend',
    label: 'Backend Tech',
    bg: 'linear-gradient(135deg, #064e3b 0%, #059669 100%)',
    skills: ['Flask', 'REST API Development', 'API Integration', 'Backend Architecture'],
    proficiency: 'Strong working knowledge',
  },
  {
    id: 'frontend',
    label: 'Frontend',
    bg: 'linear-gradient(135deg, #0c4a6e 0%, #0284c7 100%)',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
    proficiency: 'Strong working knowledge',
  },
  {
    id: 'ai-ml',
    label: 'AI & ML',
    bg: 'linear-gradient(135deg, #312e81 0%, #4f46e5 100%)',
    skills: ['Machine Learning', 'Scikit-learn', 'XGBoost', 'Random Forest', 'LLM Integration'],
    proficiency: 'Strong working knowledge',
  },
  {
    id: 'databases',
    label: 'Databases',
    bg: 'linear-gradient(135deg, #134e4a 0%, #0d9488 100%)',
    skills: ['SQLite', 'MySQL', 'PostgreSQL', 'Supabase'],
    proficiency: 'Practical experience',
  },
  {
    id: 'tools',
    label: 'Tools',
    bg: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'n8n', 'Power BI'],
    proficiency: 'Practical experience',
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

  const handleSelectProject = (projectId) => {
    if (PROJECT_WORKFLOWS[projectId]) {
      setSelectedProjectId(projectId);
    }
  };

  return (
    <section
      id="skills"
      aria-label="Technical Skills & Project Explorer"
      className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto space-y-6"
    >
      <SectionHeader
        badge="Interactive Explorer"
        title="Skills &amp; Project Architecture"
        subtitle="Explore skill categories on the left, select a project on the right, and inspect its workflow below."
      />

      {/* Top Row: Left = AccordionGallery (6 Skill Categories), Right = AgentRelay (Project Selector) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <AccordionGallery
            items={SKILL_CATEGORIES}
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

          <div className="rounded-2xl bg-white border border-surface-border shadow-card p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {activeCategory.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-lg bg-bg-secondary/80 border border-surface-border px-2.5 py-1 text-xs font-medium text-text-primary"
                >
                  {s}
                </span>
              ))}
            </div>
            <span className="rounded-full bg-accent/10 text-accent px-3 py-1 text-[11px] font-medium">
              {activeCategory.proficiency}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white border border-surface-border shadow-card p-5 flex flex-col items-center">
          <div className="w-full mb-3">
            <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base">
              Global Project Selector
            </h3>
            <p className="text-xs text-text-muted mt-0.5">
              Select a project to focus the signal and inspect its workflow below.
            </p>
          </div>
          <div className="w-full flex justify-center overflow-x-auto py-1">
            <AgentRelay
              agents={projectAgents}
              value={selectedProjectId}
              onChange={handleSelectProject}
              label="Projects"
              width={360}
              spacing={10}
              duration={720}
              showTasks
              colored
            />
          </div>
        </div>
      </div>

      {/* Bottom Row: Full-Width Dynamic Project Workflow */}
      <ProjectWorkflow workflow={activeWorkflow} />
    </section>
  );
};

export default Skills;

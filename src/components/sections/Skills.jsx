import { useState, useMemo } from 'react';
import SectionHeader from '../ui/SectionHeader';
import AgentRelay from '../ui/AgentRelay';
import SkillsExplorer from '../skills/SkillsExplorer';
import ProjectWorkflow from '../skills/ProjectWorkflow';
import {
  SKILLS_DATA,
  PROJECT_WORKFLOWS,
  getProjectAgentsFromRepo,
} from '../../data/skillsExplorerData';

const Skills = () => {
  const projectAgents = useMemo(() => getProjectAgentsFromRepo(), []);
  const [activeSkillId, setActiveSkillId] = useState('python');
  const [selectedProjectId, setSelectedProjectId] = useState(
    projectAgents[0]?.id || 'friday'
  );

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
        subtitle="Select any skill or project to explore proficiency, libraries, and real-world system workflows."
      />

      {/* Top Row: Left = SkillsExplorer, Right = Global Project Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <SkillsExplorer
            skills={SKILLS_DATA}
            activeSkillId={activeSkillId}
            highlightedSkillIds={activeWorkflow.skills}
            onSelectSkill={setActiveSkillId}
            onSelectProject={handleSelectProject}
          />
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white border border-surface-border shadow-card p-5 flex flex-col items-center">
          <div className="w-full mb-3">
            <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base">
              Global Project Selector
            </h3>
            <p className="text-xs text-text-muted mt-0.5">
              Choose a project to highlight its skills and inspect its workflow below.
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

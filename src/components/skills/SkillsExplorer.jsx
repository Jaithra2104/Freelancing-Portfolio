import {
  SiPython,
  SiJavascript,
  SiFlask,
  SiReact,
  SiSupabase,
} from 'react-icons/si';
import { FiDatabase, FiCpu, FiTool, FiLayers } from 'react-icons/fi';

const SKILL_ICON_MAP = {
  python: SiPython,
  javascript: SiJavascript,
  sql: FiDatabase,
  flask: SiFlask,
  react: SiReact,
  ml: FiCpu,
  genai: FiLayers,
  supabase: SiSupabase,
  tools: FiTool,
};

export default function SkillsExplorer({
  skills,
  activeSkillId,
  highlightedSkillIds = [],
  onSelectSkill,
  onSelectProject,
}) {
  const activeSkill = skills.find((s) => s.id === activeSkillId) || skills[0];

  return (
    <div className="space-y-4">
      {/* Compact Technology Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {skills.map((skill) => {
          const Icon = SKILL_ICON_MAP[skill.id] || FiCpu;
          const isActive = skill.id === activeSkill.id;
          const isHighlighted = highlightedSkillIds.includes(skill.id);

          return (
            <button
              key={skill.id}
              type="button"
              onClick={() => onSelectSkill(skill.id)}
              aria-pressed={isActive}
              className={`group rounded-2xl p-3 text-left border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isActive
                  ? 'bg-white border-accent shadow-card-hover scale-[1.01]'
                  : isHighlighted
                    ? 'bg-white/95 border-accent/40 shadow-card'
                    : 'bg-white/75 border-surface-border hover:bg-white hover:border-surface-borderHover'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                  style={{
                    background: `${skill.color}14`,
                    color: skill.color,
                    border: `1px solid ${skill.color}2a`,
                  }}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-text-primary truncate">
                    {skill.name}
                  </div>
                  <div className="text-[10px] text-text-muted truncate">
                    {skill.category}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Expanded Active Skill Details */}
      <div className="rounded-2xl bg-white border border-surface-border shadow-card p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display font-bold text-slate-900 text-lg">
              {activeSkill.name}
            </h3>
            <p className="text-xs text-text-muted">{activeSkill.category}</p>
          </div>
          <span
            className="rounded-full px-3 py-1 text-[11px] font-medium"
            style={{
              background: `${activeSkill.color}14`,
              color: activeSkill.color,
            }}
          >
            {activeSkill.proficiency}
          </span>
        </div>

        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Libraries &amp; Frameworks
          </span>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {activeSkill.libraries.map((lib) => (
              <span
                key={lib}
                className="rounded-lg bg-bg-secondary/80 border border-surface-border px-2.5 py-1 text-xs font-medium text-text-primary"
              >
                {lib}
              </span>
            ))}
          </div>
        </div>

        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Practical Applications
          </span>
          <p className="text-xs text-text-secondary mt-1 leading-relaxed">
            {activeSkill.applications.join(' · ')}
          </p>
        </div>

        {activeSkill.projectIds.length > 0 && (
          <div className="pt-2 border-t border-surface-border flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-text-muted mr-1">
              Used in:
            </span>
            {activeSkill.projectIds
              .filter((pid) => pid !== 'portfolio')
              .map((pid) => (
                <button
                  key={pid}
                  type="button"
                  onClick={() => onSelectProject(pid)}
                  className="rounded-md bg-accent/10 hover:bg-accent/20 text-accent px-2 py-0.5 text-[11px] font-medium transition-colors"
                >
                  {pid.replace(/-/g, ' ')}
                </button>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

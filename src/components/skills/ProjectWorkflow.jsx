import { useState, useEffect } from 'react';
import { FiArrowRight, FiGitBranch } from 'react-icons/fi';

export default function ProjectWorkflow({ workflow }) {
  const [selectedNodeId, setSelectedNodeId] = useState(workflow?.nodes?.[0]?.id || null);

  useEffect(() => {
    setSelectedNodeId(workflow?.nodes?.[0]?.id || null);
  }, [workflow?.id]);

  if (!workflow) return null;

  const activeNode =
    workflow.nodes.find((n) => n.id === selectedNodeId) || workflow.nodes[0];

  return (
    <div className="rounded-2xl bg-white border border-surface-border shadow-card p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-accent">
            <FiGitBranch className="w-3.5 h-3.5" aria-hidden="true" />
            Architecture &amp; Data Flow
          </span>
          <h3 className="font-display font-bold text-slate-900 text-lg mt-0.5">
            {workflow.name} Workflow
          </h3>
        </div>
        <span className="text-xs text-text-muted">{workflow.subtitle}</span>
      </div>

      {/* Interactive Connected Workflow Nodes (Start -> End) */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5 overflow-x-auto pb-1">
        {workflow.nodes.map((node, idx) => {
          const isSelected = node.id === activeNode?.id;
          return (
            <div key={node.id} className="flex flex-col md:flex-row items-center gap-2.5 flex-1 min-w-0">
              <button
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                aria-pressed={isSelected}
                className={`w-full rounded-xl p-3.5 text-left border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isSelected
                    ? 'bg-accent/5 border-accent shadow-sm'
                    : 'bg-bg-secondary/60 border-surface-border hover:bg-white hover:border-surface-borderHover'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted">
                    Step {idx + 1}
                  </span>
                  {idx === 0 && (
                    <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      Start
                    </span>
                  )}
                  {idx === workflow.nodes.length - 1 && (
                    <span className="text-[10px] font-mono text-accent bg-accent/10 px-1.5 py-0.5 rounded">
                      End
                    </span>
                  )}
                </div>
                <div className="text-xs font-semibold text-text-primary truncate">
                  {node.name}
                </div>
                <div className="text-[11px] font-mono text-accent mt-0.5 truncate">
                  {node.tech}
                </div>
              </button>

              {idx < workflow.nodes.length - 1 && (
                <FiArrowRight
                  className="w-4 h-4 text-text-muted shrink-0 rotate-90 md:rotate-0"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Node Details */}
      {activeNode && (
        <div className="rounded-xl bg-bg-secondary/70 border border-surface-border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-text-primary">
              {activeNode.name}{' '}
              <span className="font-mono text-accent font-normal">
                ({activeNode.tech})
              </span>
            </div>
            <p className="text-xs text-text-secondary mt-1 leading-relaxed">
              {activeNode.role}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 shrink-0">
            {activeNode.relatedSkills.map((s) => (
              <span
                key={s}
                className="rounded-md bg-white border border-surface-border px-2 py-0.5 text-[11px] font-medium text-text-primary"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

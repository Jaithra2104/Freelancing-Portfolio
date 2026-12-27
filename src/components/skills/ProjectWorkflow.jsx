import { useState, useEffect } from 'react';
import { FiGitBranch, FiArrowRight } from 'react-icons/fi';

const PHASE_PALETTE = ['#2563eb', '#059669', '#4f46e5', '#0284c7', '#0d9488'];

export default function ProjectWorkflow({ workflow }) {
  const [selectedNodeId, setSelectedNodeId] = useState(workflow?.nodes?.[0]?.id || null);

  useEffect(() => {
    setSelectedNodeId(workflow?.nodes?.[0]?.id || null);
  }, [workflow?.id]);

  if (!workflow) return null;

  const activeIndex = Math.max(
    0,
    workflow.nodes.findIndex((n) => n.id === selectedNodeId)
  );
  const activeNode = workflow.nodes[activeIndex] || workflow.nodes[0];

  return (
    <div className="rounded-2xl bg-white border border-surface-border shadow-card p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-accent">
            <FiGitBranch className="w-3.5 h-3.5" aria-hidden="true" />
            End-to-End Horizontal Architecture
          </span>
          <h3 className="font-display font-bold text-slate-900 text-lg mt-0.5">
            {workflow.name} — Build Phases &amp; Tech Flow
          </h3>
        </div>
        <span className="text-xs text-text-muted">{workflow.subtitle}</span>
      </div>

      {/* Horizontal Animated Phase-by-Phase Pipeline */}
      <div className="overflow-x-auto pb-2">
        <div className="flex flex-row items-stretch gap-2 min-w-[680px]">
          {workflow.nodes.map((node, idx) => {
            const isSelected = idx === activeIndex;
            const isReached = idx <= activeIndex;
            const color = PHASE_PALETTE[idx % PHASE_PALETTE.length];

            return (
              <div key={node.id} className="flex flex-row items-center flex-1 min-w-0 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  aria-pressed={isSelected}
                  className={`relative w-full h-full rounded-xl p-3.5 text-left border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isSelected
                      ? 'bg-white shadow-card-hover -translate-y-0.5'
                      : isReached
                        ? 'bg-bg-secondary/70 border-surface-border hover:bg-white'
                        : 'bg-bg-secondary/40 border-surface-border/70 opacity-85 hover:opacity-100 hover:bg-white'
                  }`}
                  style={
                    isSelected
                      ? { borderColor: color, boxShadow: `0 8px 24px -8px ${color}33` }
                      : undefined
                  }
                >
                  <div className="flex items-center justify-between gap-1.5 mb-1.5">
                    <span
                      className="text-[10px] font-mono font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded"
                      style={{ background: `${color}15`, color }}
                    >
                      Phase {idx + 1}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full transition-transform duration-300 ${
                        isSelected ? 'scale-125' : 'scale-75 opacity-40'
                      }`}
                      style={{ background: color }}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="text-xs font-bold text-slate-900 leading-snug">
                    {node.name}
                  </div>

                  <div
                    className="text-[11px] font-mono font-medium mt-1 truncate"
                    style={{ color }}
                  >
                    {node.tech}
                  </div>

                  <p className="text-[11px] text-text-secondary mt-1.5 line-clamp-2 leading-relaxed">
                    {node.role}
                  </p>
                </button>

                {/* Horizontal Animated Signal Connector */}
                {idx < workflow.nodes.length - 1 && (
                  <div className="relative flex items-center justify-center w-6 shrink-0" aria-hidden="true">
                    <div
                      className={`h-[2px] w-full rounded-full transition-colors duration-300 ${
                        idx < activeIndex ? 'bg-accent' : 'bg-slate-200'
                      }`}
                    />
                    <FiArrowRight
                      className={`w-3.5 h-3.5 absolute right-0 transition-colors duration-300 ${
                        idx < activeIndex ? 'text-accent' : 'text-slate-400'
                      }`}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Phase Detailed Breakdown */}
      {activeNode && (
        <div className="rounded-xl bg-bg-secondary/70 border border-surface-border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-accent">
              Phase {activeIndex + 1} of {workflow.nodes.length} · How It Works
            </span>
            <h4 className="text-sm font-semibold text-text-primary mt-0.5">
              {activeNode.name}{' '}
              <span className="font-mono text-accent font-normal">
                ({activeNode.tech})
              </span>
            </h4>
            <p className="text-xs text-text-secondary mt-1 leading-relaxed">
              {activeNode.role}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 shrink-0">
            {activeNode.relatedSkills.map((s) => (
              <span
                key={s}
                className="rounded-md bg-white border border-surface-border px-2.5 py-1 text-[11px] font-medium text-text-primary"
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

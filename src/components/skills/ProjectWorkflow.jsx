import { useState, useEffect, useMemo } from 'react';
import { FiGitBranch } from 'react-icons/fi';
import AgentRelay from '../ui/AgentRelay';

export default function ProjectWorkflow({ workflow }) {
  const [selectedNodeId, setSelectedNodeId] = useState(workflow?.nodes?.[0]?.id || null);

  useEffect(() => {
    setSelectedNodeId(workflow?.nodes?.[0]?.id || null);
  }, [workflow?.id]);

  const relayNodes = useMemo(() => {
    if (!workflow?.nodes) return [];
    const palette = ['#2563eb', '#059669', '#4f46e5', '#0284c7', '#0d9488'];
    return workflow.nodes.map((node, idx) => ({
      id: node.id,
      name: `Step ${idx + 1}: ${node.name}`,
      task: node.tech,
      color: palette[idx % palette.length],
    }));
  }, [workflow]);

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

      {/* AgentRelay Animated Workflow + Selected Step Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 flex justify-center overflow-x-auto py-2">
          <AgentRelay
            key={workflow.id}
            agents={relayNodes}
            value={activeNode?.id}
            onChange={setSelectedNodeId}
            label={workflow.name}
            width={440}
            spacing={10}
            duration={720}
            showTasks
            colored
          />
        </div>

        {activeNode && (
          <div className="lg:col-span-5 rounded-xl bg-bg-secondary/70 border border-surface-border p-4 space-y-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-accent">
                Active Step Details
              </span>
              <h4 className="text-sm font-semibold text-text-primary mt-0.5">
                {activeNode.name}{' '}
                <span className="font-mono text-accent font-normal">
                  ({activeNode.tech})
                </span>
              </h4>
              <p className="text-xs text-text-secondary mt-1.5 leading-relaxed">
                {activeNode.role}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-surface-border">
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
    </div>
  );
}

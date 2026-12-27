import { useState, useEffect, useRef, useMemo } from 'react';
import {
  FiPlay,
  FiPause,
  FiRotateCcw,
  FiSkipBack,
  FiSkipForward,
  FiZoomIn,
  FiZoomOut,
  FiMaximize2,
  FiSidebar,
  FiX,
  FiCpu,
  FiRefreshCw,
} from 'react-icons/fi';

const NODE_W = 172;
const NODE_H = 88;

function getOrthogonalPath(fromNode, toNode) {
  const x1 = fromNode.x + NODE_W;
  const y1 = fromNode.y + NODE_H / 2;
  const x2 = toNode.x;
  const y2 = toNode.y + NODE_H / 2;

  if (Math.abs(y1 - y2) < 2) {
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }

  const midX = Math.round((x1 + x2) / 2);
  const r = 8;
  const dirY = y2 > y1 ? 1 : -1;

  return [
    `M ${x1} ${y1}`,
    `L ${midX - r} ${y1}`,
    `Q ${midX} ${y1} ${midX} ${y1 + dirY * r}`,
    `L ${midX} ${y2 - dirY * r}`,
    `Q ${midX} ${y2} ${midX + r} ${y2}`,
    `L ${x2} ${y2}`,
  ].join(' ');
}

export default function ProjectArchitectureExplorer({ architecture, onClose }) {
  const [mode, setMode] = useState('explore'); // 'explore' | 'demo'
  const [selectedNodeId, setSelectedNodeId] = useState(architecture?.nodes?.[0]?.id || null);
  const [showDetails, setShowDetails] = useState(true);
  const [zoom, setZoom] = useState(0.78);
  const [pan, setPan] = useState({ x: 16, y: 24 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  // Demo mode state
  const [isPlaying, setIsPlaying] = useState(false);
  const [demoStep, setDemoStep] = useState(0);

  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  useEffect(() => {
    setSelectedNodeId(architecture?.nodes?.[0]?.id || null);
    setDemoStep(0);
    setIsPlaying(false);
    setZoom(0.78);
    setPan({ x: 16, y: 24 });
  }, [architecture]);

  // Demo playback timer
  useEffect(() => {
    if (mode !== 'demo' || !isPlaying || !architecture?.demoSequence?.length) return;
    const timer = setInterval(() => {
      setDemoStep((prev) => {
        if (prev >= architecture.demoSequence.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, prefersReduced ? 900 : 1400);
    return () => clearInterval(timer);
  }, [mode, isPlaying, architecture, prefersReduced]);

  const currentDemoItem =
    mode === 'demo' ? architecture?.demoSequence?.[demoStep] : null;
  const activeNodeId =
    mode === 'demo' && currentDemoItem ? currentDemoItem.nodeId : selectedNodeId;

  const activeNode =
    architecture?.nodes?.find((n) => n.id === activeNodeId) ||
    architecture?.nodes?.[0];

  const completedDemoNodes = useMemo(() => {
    if (mode !== 'demo' || !architecture?.demoSequence) return new Set();
    return new Set(architecture.demoSequence.slice(0, demoStep + 1).map((s) => s.nodeId));
  }, [mode, demoStep, architecture]);

  const completedDemoEdges = useMemo(() => {
    if (mode !== 'demo' || !architecture?.demoSequence) return new Set();
    return new Set(
      architecture.demoSequence
        .slice(0, demoStep + 1)
        .map((s) => s.edgeId)
        .filter(Boolean)
    );
  }, [mode, demoStep, architecture]);

  const connectedEdgeIds = useMemo(() => {
    if (!activeNodeId || !architecture?.edges) return new Set();
    return new Set(
      architecture.edges
        .filter((e) => e.from === activeNodeId || e.to === activeNodeId)
        .map((e) => e.id)
    );
  }, [activeNodeId, architecture]);

  const connectedNodeIds = useMemo(() => {
    const ids = new Set();
    if (!activeNodeId || !architecture?.edges) return ids;
    ids.add(activeNodeId);
    architecture.edges.forEach((e) => {
      if (e.from === activeNodeId) ids.add(e.to);
      if (e.to === activeNodeId) ids.add(e.from);
    });
    return ids;
  }, [activeNodeId, architecture]);

  if (!architecture) return null;

  const canvasWidth =
    Math.max(...architecture.nodes.map((n) => n.x + NODE_W)) + 60;
  const canvasHeight = 270;

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    setPan({
      x: dragStartRef.current.panX + (e.clientX - dragStartRef.current.x),
      y: dragStartRef.current.panY + (e.clientY - dragStartRef.current.y),
    });
  };

  const handlePointerUp = () => setIsDragging(false);

  const resetView = () => {
    setZoom(0.78);
    setPan({ x: 16, y: 24 });
  };

  const startDemo = () => {
    setMode('demo');
    setDemoStep(0);
    setIsPlaying(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={architecture.title}
      className="fixed inset-0 z-[220] bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-2 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-7xl max-h-[94dvh] rounded-2xl bg-[#090d16] text-slate-100 border border-slate-800 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-slate-800/90 flex flex-wrap items-center justify-between gap-3 bg-[#0b101b]">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-blue-400">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                Interactive Architecture
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                {mode === 'demo' ? 'Demo Mode (Illustrative Flow)' : 'Explore Mode'}
              </span>
            </div>
            <h2 className="font-display font-bold text-lg sm:text-xl text-white mt-1">
              {architecture.title}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">{architecture.subtitle}</p>
          </div>

          <div className="flex items-center gap-2">
            {/* Mode Switcher */}
            <div className="inline-flex rounded-xl bg-slate-900 border border-slate-800 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  setMode('explore');
                  setIsPlaying(false);
                }}
                className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                  mode === 'explore'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Explore
              </button>
              <button
                type="button"
                onClick={startDemo}
                className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                  mode === 'demo'
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Demo
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close architecture explorer"
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Compact Toolbar */}
        <div className="px-4 sm:px-6 py-2.5 border-b border-slate-800/80 bg-[#0d1320] flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Demo Playback Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (mode !== 'demo') startDemo();
                else setIsPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 font-medium transition-colors"
            >
              {isPlaying ? <FiPause className="w-3.5 h-3.5" /> : <FiPlay className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play Workflow'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('demo');
                setIsPlaying(false);
                setDemoStep((s) => Math.max(0, s - 1));
              }}
              aria-label="Step backward"
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              <FiSkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('demo');
                setIsPlaying(false);
                setDemoStep((s) =>
                  Math.min((architecture.demoSequence?.length || 1) - 1, s + 1)
                );
              }}
              aria-label="Step forward"
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              <FiSkipForward className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={startDemo}
              aria-label="Replay workflow"
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              <FiRefreshCw className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('explore');
                setIsPlaying(false);
                setDemoStep(0);
              }}
              aria-label="Reset demo"
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              <FiRotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Canvas Zoom & Details Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.12).toFixed(2)))}
              aria-label="Zoom out"
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              <FiZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-[11px] text-slate-400 w-10 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.12).toFixed(2)))}
              aria-label="Zoom in"
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              <FiZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={resetView}
              title="Fit / Reset layout"
              aria-label="Fit to screen"
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              <FiMaximize2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setShowDetails((v) => !v)}
              aria-label="Toggle details panel"
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 border transition-colors ${
                showDetails
                  ? 'bg-slate-800 border-slate-700 text-white'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <FiSidebar className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Details</span>
            </button>
          </div>
        </div>

        {/* Main Content: Dark Grid Canvas + Right/Bottom Details Panel */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-hidden">
          {/* Interactive Architecture Canvas */}
          <div
            className={`${
              showDetails ? 'lg:col-span-8' : 'lg:col-span-12'
            } relative overflow-hidden select-none min-h-[300px] sm:min-h-[360px] cursor-grab active:cursor-grabbing`}
            style={{
              backgroundColor: '#090d16',
              backgroundImage:
                'linear-gradient(to right, rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.07) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            {/* Demo Step Banner */}
            {mode === 'demo' && currentDemoItem && (
              <div className="absolute top-3 left-3 right-3 z-20 pointer-events-none flex justify-center">
                <div className="rounded-full bg-slate-900/90 border border-teal-500/40 px-4 py-1.5 text-xs text-teal-200 shadow-lg">
                  <span className="font-mono text-teal-400 mr-2">
                    Step {demoStep + 1}/{architecture.demoSequence.length}:
                  </span>
                  {currentDemoItem.caption}
                </div>
              </div>
            )}

            {/* Transformed Canvas Layer */}
            <div
              style={{
                width: canvasWidth,
                height: canvasHeight,
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transformOrigin: '0 0',
              }}
              className="relative"
            >
              {/* Stage Labels */}
              {architecture.stages.map((st) => (
                <div
                  key={st.id}
                  style={{ left: st.x, top: 14, width: NODE_W }}
                  className="absolute text-[10px] font-mono uppercase tracking-wider text-slate-500 truncate"
                >
                  {st.label}
                </div>
              ))}

              {/* Orthogonal SVG Edges & Glowing Signal Particle */}
              <svg
                width={canvasWidth}
                height={canvasHeight}
                className="absolute inset-0 pointer-events-none"
              >
                {architecture.edges.map((edge) => {
                  const fromNode = architecture.nodes.find((n) => n.id === edge.from);
                  const toNode = architecture.nodes.find((n) => n.id === edge.to);
                  if (!fromNode || !toNode) return null;

                  const d = getOrthogonalPath(fromNode, toNode);
                  const isEdgeActive =
                    mode === 'demo'
                      ? currentDemoItem?.edgeId === edge.id || completedDemoEdges.has(edge.id)
                      : connectedEdgeIds.has(edge.id);
                  const isCurrentSignal =
                    mode === 'demo' && currentDemoItem?.edgeId === edge.id;

                  return (
                    <g key={edge.id}>
                      <path
                        d={d}
                        fill="none"
                        stroke={isEdgeActive ? '#3b82f6' : 'rgba(148,163,184,0.22)'}
                        strokeWidth={isEdgeActive ? 2.2 : 1.4}
                        strokeDasharray={edge.optional ? '5 4' : undefined}
                        className="transition-colors duration-200"
                      />
                      {isCurrentSignal && !prefersReduced && (
                        <circle r="4" fill="#14b8a6">
                          <animateMotion dur="0.9s" repeatCount="indefinite" path={d} />
                        </circle>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Architecture Nodes */}
              {architecture.nodes.map((node) => {
                const isActive = node.id === activeNodeId;
                const isDemoCompleted = mode === 'demo' && completedDemoNodes.has(node.id);
                const isRelated =
                  mode === 'demo'
                    ? isActive || isDemoCompleted
                    : connectedNodeIds.has(node.id);

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      setMode('explore');
                      setIsPlaying(false);
                      setSelectedNodeId(node.id);
                    }}
                    style={{
                      left: node.x,
                      top: node.y,
                      width: NODE_W,
                      height: NODE_H,
                    }}
                    className={`absolute rounded-xl p-3 text-left border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? 'bg-[#111b2e] border-blue-500 shadow-[0_0_24px_-6px_rgba(59,130,246,0.55)]'
                        : isDemoCompleted
                          ? 'bg-[#0f172a] border-teal-500/50'
                          : isRelated
                            ? 'bg-[#0e1525] border-slate-700 hover:border-blue-400/60'
                            : 'bg-[#0c1220] border-slate-800/80 opacity-55 hover:opacity-100 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-teal-400 truncate">
                        <FiCpu className="w-3 h-3 shrink-0" aria-hidden="true" />
                        {node.tech}
                      </span>
                      {node.optional && (
                        <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                          Opt
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-white mt-1 truncate">
                      {node.title}
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2 leading-snug">
                      {node.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Component Details Panel (Right on desktop, Bottom on mobile) */}
          {showDetails && activeNode && (
            <aside
              aria-label="Component details"
              className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-800 bg-[#0c111d] p-4 sm:p-5 overflow-y-auto space-y-4 max-h-[42dvh] lg:max-h-none"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-teal-400">
                  Selected Component
                </span>
                <h3 className="font-display font-bold text-base text-white mt-0.5">
                  {activeNode.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  {activeNode.role}
                </p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">
                    Inputs
                  </span>
                  <span className="text-slate-200 mt-0.5 block">{activeNode.inputs}</span>
                </div>

                <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">
                    Processing
                  </span>
                  <span className="text-slate-200 mt-0.5 block">{activeNode.processing}</span>
                </div>

                <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">
                    Outputs
                  </span>
                  <span className="text-slate-200 mt-0.5 block">{activeNode.outputs}</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Technologies
                </span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {activeNode.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-blue-500/10 border border-blue-500/30 px-2.5 py-1 text-[11px] font-mono text-blue-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

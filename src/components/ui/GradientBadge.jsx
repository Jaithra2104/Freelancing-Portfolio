const GradientBadge = ({ children, color }) => {
  const colorMap = {
    purple: 'bg-purple-500/10 text-purple-300 border-purple-500/25',
    indigo: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25',
    blue: 'bg-sky-500/10 text-sky-300 border-sky-500/25',
    green: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
    orange: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
    default: 'bg-zinc-800/70 text-zinc-300 border-zinc-700/80',
  };

  const cls = colorMap[color] || colorMap.default;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border font-mono tracking-wide ${cls}`}
    >
      {children}
    </span>
  );
};

export default GradientBadge;

const GradientBadge = ({ children, color }) => {
  const colorMap = {
    purple: 'bg-purple-50 text-purple-700 border-purple-200',
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    orange: 'bg-orange-50 text-orange-800 border-orange-200',
    terracotta: 'bg-orange-50 text-orange-800 border-orange-200',
    default: 'bg-stone-100 text-stone-700 border-stone-200',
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

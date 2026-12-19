const RADIUS = 15;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function VirtualCursor({ cursor }) {
  if (!cursor?.visible) return null;

  const { x, y, isHovering, dwellProgress = 0, justClicked } = cursor;
  const dashOffset = CIRCUMFERENCE * (1 - Math.min(1, Math.max(0, dwellProgress)));

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `translate3d(${x - 18}px, ${y - 18}px, 0)`,
      }}
      className="fixed top-0 left-0 z-50 pointer-events-none transition-transform duration-75 ease-out"
    >
      <div className="relative w-9 h-9 flex items-center justify-center">
        {/* Circular 3-second dwell progress ring */}
        <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r={RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className={
              justClicked
                ? 'text-emerald-500/40'
                : isHovering
                  ? 'text-accent/25'
                  : 'text-accent/20'
            }
          />
          {dwellProgress > 0 && !justClicked && (
            <circle
              cx="18"
              cy="18"
              r={RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              className="text-accent transition-[stroke-dashoffset] duration-75 linear"
            />
          )}
        </svg>

        {/* Center dot */}
        <div
          className={`absolute w-2.5 h-2.5 rounded-full transition-transform duration-150 ${
            justClicked
              ? 'bg-emerald-500 scale-150'
              : isHovering
                ? 'bg-accent scale-110'
                : 'bg-accent-soft'
          }`}
        />
      </div>
    </div>
  );
}

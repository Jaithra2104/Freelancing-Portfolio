export default function VirtualCursor({ cursor }) {
  if (!cursor?.visible) return null;

  const { x, y, isHovering, isStable, justClicked } = cursor;

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `translate3d(${x - 14}px, ${y - 14}px, 0)`,
      }}
      className="fixed top-0 left-0 z-50 pointer-events-none transition-transform duration-75 ease-out"
    >
      <div
        className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-colors duration-150 ${
          justClicked
            ? 'border-emerald-500 bg-emerald-500/25 scale-90'
            : isHovering && isStable
              ? 'border-accent bg-accent/20 scale-110'
              : isHovering
                ? 'border-accent-light bg-accent/10'
                : 'border-accent bg-white/40 backdrop-blur-sm'
        }`}
      >
        <div
          className={`w-2 h-2 rounded-full ${
            justClicked
              ? 'bg-emerald-600'
              : isHovering
                ? 'bg-accent'
                : 'bg-accent-soft'
          }`}
        />
      </div>
    </div>
  );
}

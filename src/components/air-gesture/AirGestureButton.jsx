import { FaHandPaper } from 'react-icons/fa';

export default function AirGestureButton({
  isEnabled,
  isPaused,
  isInitializing,
  isPanelOpen,
  onClick,
}) {
  const statusColor = !isEnabled
    ? 'bg-slate-400'
    : isPaused
      ? 'bg-amber-500'
      : 'bg-emerald-500';

  const label = isInitializing
    ? 'Starting...'
    : isEnabled
      ? isPaused
        ? 'Gestures Paused'
        : 'Gestures ON'
      : 'Air Gestures';

  return (
    <button
      type="button"
      onClick={onClick}
      title="Control portfolio navigation with local webcam hand gestures"
      aria-label={`Air Gesture Control (${isEnabled ? (isPaused ? 'Paused' : 'On') : 'Off'})`}
      aria-expanded={isPanelOpen}
      aria-pressed={isEnabled}
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-40 inline-flex items-center gap-2.5 rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 border backdrop-blur-md shadow-capsule focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
        isEnabled
          ? 'bg-accent text-white border-accent-light/40 hover:bg-accent-hover'
          : 'bg-bg-glass text-text-primary border-surface-border hover:border-surface-borderHover hover:bg-white'
      }`}
    >
      <span className="relative flex items-center justify-center">
        <FaHandPaper className="w-3.5 h-3.5" aria-hidden="true" />
        <span
          className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ring-2 ${
            isEnabled ? 'ring-accent' : 'ring-white'
          } ${statusColor}`}
          aria-hidden="true"
        />
      </span>
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

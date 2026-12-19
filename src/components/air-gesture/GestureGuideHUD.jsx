import { useState, useEffect } from 'react';
import { FaPause, FaPlay, FaStop, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { GESTURE_TYPES } from '../../services/gesture/gestureConfig';
import GestureAnimationIcon from './GestureAnimationIcon';

const GUIDE_ITEMS = [
  {
    type: GESTURE_TYPES.SWIPE_RIGHT,
    label: 'Swipe Right',
    action: 'Next Section',
    hint: 'Move your hand right to go to the next section.',
  },
  {
    type: GESTURE_TYPES.SWIPE_LEFT,
    label: 'Swipe Left',
    action: 'Prev Section',
    hint: 'Move your hand left to go to the previous section.',
  },
  {
    type: GESTURE_TYPES.OPEN_PALM,
    label: 'Open Palm',
    action: 'Hand Ready',
    hint: 'Show an open palm to keep your hand ready.',
  },
  {
    type: GESTURE_TYPES.INDEX_POINT,
    label: 'Index Finger',
    action: '3s Dwell Click',
    hint: 'Point 1 index finger to move. Hold 3s on a button to click.',
  },
  {
    type: GESTURE_TYPES.CLOSED_FIST,
    label: 'Closed Fist',
    action: 'Pause',
    hint: 'Close your fist to pause gesture control.',
  },
  {
    type: GESTURE_TYPES.SWIPE_UP,
    label: 'Swipe Up',
    action: 'Scroll Down',
    hint: 'Swipe up to scroll content down.',
  },
  {
    type: GESTURE_TYPES.SWIPE_DOWN,
    label: 'Swipe Down',
    action: 'Scroll Up',
    hint: 'Swipe down to scroll content up.',
  },
  {
    type: GESTURE_TYPES.GOODBYE_WAVE,
    label: 'Goodbye Wave',
    action: 'Turn OFF',
    hint: 'Wave your open hand to turn off gesture control.',
  },
];

export default function GestureGuideHUD({
  isEnabled,
  isPaused,
  handDetected,
  detectedGesture,
  statusMessage,
  hoverLabel,
  onTogglePause,
  onStop,
}) {
  const [expanded, setExpanded] = useState(false);
  const [tutorialIndex, setTutorialIndex] = useState(0);

  // Gently cycle tutorial hints only when idle/ready (never rapidly)
  useEffect(() => {
    if (!isEnabled || isPaused || detectedGesture === GESTURE_TYPES.PINCH) return;
    const id = setInterval(() => {
      setTutorialIndex((prev) => (prev + 1) % GUIDE_ITEMS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [isEnabled, isPaused, detectedGesture]);

  if (!isEnabled) return null;

  // Determine intelligent active gesture & instruction
  let activeGesture = GUIDE_ITEMS[tutorialIndex].type;
  let instructionText = GUIDE_ITEMS[tutorialIndex].hint;
  let isPinchRelease = false;

  if (isPaused) {
    activeGesture = GESTURE_TYPES.CLOSED_FIST;
    instructionText = 'Gesture control paused. Click Resume to continue.';
  } else if (detectedGesture === GESTURE_TYPES.PINCH) {
    activeGesture = GESTURE_TYPES.PINCH;
    if (hoverLabel) {
      isPinchRelease = true;
      instructionText = `Release your pinch to click "${hoverLabel}".`;
    } else {
      instructionText = 'Pinch and hold to move the cursor.';
    }
  } else if (
    detectedGesture &&
    detectedGesture !== GESTURE_TYPES.NONE &&
    detectedGesture !== GESTURE_TYPES.OPEN_PALM
  ) {
    activeGesture = detectedGesture;
    const matched = GUIDE_ITEMS.find((g) => g.type === detectedGesture);
    if (matched) instructionText = matched.hint;
  }

  return (
    <div
      role="region"
      aria-label="Gesture Guide HUD"
      className="fixed top-[max(4rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 z-40 w-[min(640px,calc(100vw-1.5rem))] rounded-2xl bg-bg-glass backdrop-blur-xl border border-surface-border shadow-capsule px-3 py-2.5 text-text-primary transition-all duration-200"
    >
      {/* Realme-style Floating Animation + Status Pill */}
      <div className="flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <GestureAnimationIcon gesture={activeGesture} isPinchRelease={isPinchRelease} />

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-medium">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isPaused
                    ? 'bg-amber-500'
                    : handDetected
                      ? 'bg-emerald-500'
                      : 'bg-slate-400'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">
                {statusMessage ||
                  (isPaused
                    ? 'Gesture Control Paused'
                    : handDetected
                      ? 'Hand detected'
                      : 'Waiting for hand...')}
              </span>
            </div>
            <p className="text-[11px] text-text-secondary truncate mt-0.5">
              {instructionText}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onTogglePause}
            className="inline-flex items-center gap-1 rounded-lg bg-bg-secondary hover:bg-white border border-surface-border px-2 py-1 text-[11px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {isPaused ? (
              <>
                <FaPlay className="w-2.5 h-2.5" aria-hidden="true" /> Resume
              </>
            ) : (
              <>
                <FaPause className="w-2.5 h-2.5" aria-hidden="true" /> Pause
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onStop}
            className="inline-flex items-center gap-1 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 px-2 py-1 text-[11px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <FaStop className="w-2.5 h-2.5" aria-hidden="true" /> Stop
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? 'Collapse gesture guide' : 'Expand gesture guide'}
            className="inline-flex items-center justify-center rounded-lg bg-bg-secondary hover:bg-white border border-surface-border p-1.5 text-text-secondary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {expanded ? (
              <FaChevronUp className="w-3 h-3" aria-hidden="true" />
            ) : (
              <FaChevronDown className="w-3 h-3" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Full Gesture Grid */}
      {expanded && (
        <div className="mt-2.5 pt-2.5 border-t border-surface-border grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {GUIDE_ITEMS.map((item) => {
            const isActive = detectedGesture === item.type;
            return (
              <div
                key={item.type}
                className={`flex items-center gap-2 rounded-xl px-2 py-1.5 text-[11px] border transition-colors ${
                  isActive
                    ? 'bg-accent/10 border-accent/40 text-accent font-medium'
                    : 'bg-bg-secondary/60 border-transparent text-text-secondary'
                }`}
              >
                <div className="min-w-0">
                  <div className="font-medium text-text-primary truncate">{item.label}</div>
                  <div className="text-[10px] text-text-muted truncate">{item.action}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { GESTURE_TYPES } from '../../services/gesture/gestureConfig';

const ANIM_CLASS_MAP = {
  [GESTURE_TYPES.SWIPE_RIGHT]: 'ag-anim-swipe-right',
  [GESTURE_TYPES.SWIPE_LEFT]: 'ag-anim-swipe-left',
  [GESTURE_TYPES.SWIPE_UP]: 'ag-anim-swipe-up',
  [GESTURE_TYPES.SWIPE_DOWN]: 'ag-anim-swipe-down',
  [GESTURE_TYPES.OPEN_PALM]: 'ag-anim-open-palm',
  [GESTURE_TYPES.PINCH]: 'ag-anim-pinch-hold',
  PINCH_RELEASE: 'ag-anim-pinch-release',
  [GESTURE_TYPES.CLOSED_FIST]: 'ag-anim-closed-fist',
  [GESTURE_TYPES.GOODBYE_WAVE]: 'ag-anim-goodbye-wave',
};

export default function GestureAnimationIcon({ gesture, isPinchRelease = false }) {
  const key = isPinchRelease ? 'PINCH_RELEASE' : gesture;
  const animClass = ANIM_CLASS_MAP[key] || 'ag-anim-open-palm';

  return (
    <div
      className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 36 36"
        className={`w-6 h-6 text-accent ${animClass}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {key === GESTURE_TYPES.CLOSED_FIST ? (
          <>
            <rect x="10" y="13" width="16" height="14" rx="5" />
            <path d="M14 13v-2a2 2 0 0 1 4 0v2" />
            <path d="M18 13v-2a2 2 0 0 1 4 0v2" />
          </>
        ) : key === GESTURE_TYPES.PINCH || key === 'PINCH_RELEASE' ? (
          <>
            <circle cx="15" cy="14" r="3" />
            <circle cx="22" cy="14" r="3" />
            <path d="M12 27c0-4 2.5-7 6-7s6 3 6 7" />
          </>
        ) : (
          <>
            {/* Open Palm / Swipe / Wave Hand */}
            <path d="M18 28c-4.5 0-7-2.8-7-7v-6.5a1.5 1.5 0 0 1 3 0V18" />
            <path d="M14 15V9.5a1.5 1.5 0 0 1 3 0V17" />
            <path d="M17 17V8.5a1.5 1.5 0 0 1 3 0V17" />
            <path d="M20 17v-6.5a1.5 1.5 0 0 1 3 0V21c0 4.2-2.5 7-5 7Z" />
          </>
        )}
      </svg>
    </div>
  );
}

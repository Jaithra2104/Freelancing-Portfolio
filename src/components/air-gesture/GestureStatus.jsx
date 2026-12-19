import { GESTURE_TYPES } from '../../services/gesture/gestureConfig';

const GESTURE_LABELS = {
  [GESTURE_TYPES.NONE]: 'No hand detected',
  [GESTURE_TYPES.OPEN_PALM]: 'Open Palm (Ready)',
  [GESTURE_TYPES.SWIPE_LEFT]: 'Swipe Left (Previous)',
  [GESTURE_TYPES.SWIPE_RIGHT]: 'Swipe Right (Next)',
  [GESTURE_TYPES.PINCH]: 'Pinch (Select)',
  [GESTURE_TYPES.CLOSED_FIST]: 'Closed Fist (Paused)',
};

export default function GestureStatus({
  isEnabled,
  isPaused,
  isInitializing,
  handDetected,
  detectedGesture,
  lastAction,
  perfWarning,
  error,
}) {
  if (error) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
      >
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-1.5 rounded-xl bg-bg-secondary/80 border border-surface-border px-3 py-2.5 text-xs">
      <div className="flex items-center justify-between">
        <span className="text-text-muted">Status</span>
        <span className="font-medium text-text-primary">
          {isInitializing
            ? 'Initializing...'
            : !isEnabled
              ? 'Off'
              : isPaused
                ? 'Paused'
                : handDetected
                  ? 'Hand Detected'
                  : 'Waiting for hand'}
        </span>
      </div>

      {isEnabled && (
        <div className="flex items-center justify-between">
          <span className="text-text-muted">Gesture</span>
          <span className="font-mono text-[11px] text-accent">
            {GESTURE_LABELS[detectedGesture] || 'Ready'}
          </span>
        </div>
      )}

      {lastAction && isEnabled && (
        <div className="flex items-center justify-between">
          <span className="text-text-muted">Last action</span>
          <span className="font-medium text-emerald-700">{lastAction}</span>
        </div>
      )}

      {perfWarning && isEnabled && (
        <p className="text-[11px] text-amber-700 pt-1 border-t border-surface-border">
          Reduced frame rate to keep scrolling smooth.
        </p>
      )}
    </div>
  );
}

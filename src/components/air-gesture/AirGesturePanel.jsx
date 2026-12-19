import { useState } from 'react';
import { FaTimes, FaPause, FaPlay, FaStop, FaEye, FaEyeSlash } from 'react-icons/fa';
import CameraPreview from './CameraPreview';
import GestureStatus from './GestureStatus';

const INSTRUCTIONS = [
  { gesture: 'Swipe Right', action: 'Next section' },
  { gesture: 'Swipe Left', action: 'Previous section' },
  { gesture: 'Swipe Up / Down', action: 'Scroll content' },
  { gesture: 'Open Palm', action: 'Hand ready' },
  { gesture: '1 Finger / 2 Fingers', action: 'Move & click' },
  { gesture: 'Closed Fist', action: 'Pause gestures' },
  { gesture: 'Goodbye Wave', action: 'Turn OFF' },
];

export default function AirGesturePanel({
  isOpen,
  onClose,
  videoRef,
  isEnabled,
  isPaused,
  isInitializing,
  permissionState,
  detectedGesture,
  handDetected,
  lastAction,
  error,
  perfWarning,
  isSupported,
  onStart,
  onStop,
  onTogglePause,
}) {
  const [showPreview, setShowPreview] = useState(true);

  if (!isOpen) {
    // Keep video element mounted only when enabled so stream stays attached
    return <CameraPreview videoRef={videoRef} showPreview={false} isEnabled={isEnabled} />;
  }

  return (
    <aside
      aria-label="Air Gesture Control Panel"
      className="fixed bottom-16 left-5 z-40 w-[min(320px,calc(100vw-2.5rem))] rounded-2xl bg-bg-glass backdrop-blur-xl border border-surface-border shadow-capsule p-4 text-text-primary space-y-3"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-display font-semibold text-text-primary">
            Air Gesture Control
          </h2>
          <p className="text-[11px] text-text-muted">
            Camera: <span className="capitalize">{permissionState}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Air Gesture panel"
          className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <FaTimes className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      <CameraPreview videoRef={videoRef} showPreview={showPreview} isEnabled={isEnabled} />

      <GestureStatus
        isEnabled={isEnabled}
        isPaused={isPaused}
        isInitializing={isInitializing}
        handDetected={handDetected}
        detectedGesture={detectedGesture}
        lastAction={lastAction}
        perfWarning={perfWarning}
        error={error}
      />

      {!isSupported ? (
        <p className="text-xs text-text-secondary">
          Webcam access is not supported in this browser.
        </p>
      ) : !isEnabled ? (
        <div className="space-y-2">
          <p className="text-[11px] text-text-secondary leading-relaxed">
            Uses your webcam locally in the browser to navigate sections. No video is recorded or uploaded.
          </p>
          <button
            type="button"
            onClick={onStart}
            disabled={isInitializing}
            className="w-full rounded-xl bg-accent hover:bg-accent-hover disabled:opacity-60 text-white text-xs font-medium py-2 px-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            {isInitializing ? 'Starting Camera...' : 'Enable Camera & Gestures'}
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTogglePause}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-bg-secondary hover:bg-white border border-surface-border text-xs font-medium py-1.5 px-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {isPaused ? (
              <>
                <FaPlay className="w-3 h-3" aria-hidden="true" /> Resume
              </>
            ) : (
              <>
                <FaPause className="w-3 h-3" aria-hidden="true" /> Pause
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowPreview((prev) => !prev)}
            aria-label={showPreview ? 'Hide camera preview' : 'Show camera preview'}
            title={showPreview ? 'Hide preview' : 'Show preview'}
            className="inline-flex items-center justify-center rounded-xl bg-bg-secondary hover:bg-white border border-surface-border p-2 text-text-secondary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {showPreview ? (
              <FaEyeSlash className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <FaEye className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onStop}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-medium py-1.5 px-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <FaStop className="w-3 h-3" aria-hidden="true" /> Stop
          </button>
        </div>
      )}

      <div className="pt-2 border-t border-surface-border">
        <p className="text-[11px] font-medium text-text-secondary mb-1.5">
          Supported Gestures
        </p>
        <ul className="space-y-1 text-[11px] text-text-muted">
          {INSTRUCTIONS.map((item) => (
            <li key={item.gesture} className="flex items-center justify-between">
              <span className="font-medium text-text-primary">{item.gesture}</span>
              <span>{item.action}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

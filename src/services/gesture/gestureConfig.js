/**
 * Central configuration for Air Gesture Control.
 * All thresholds, timings, and camera/model settings live here.
 */

export const GESTURE_CONFIG = {
  // Camera & Processing
  camera: {
    width: 640,
    height: 480,
    facingMode: 'user',
  },
  processing: {
    targetFps: 15,
    lowPerfFps: 8,
    slowFrameThresholdMs: 55, // If inference + processing consistently exceeds this, throttle
    slowFrameWindowSize: 10,
  },

  // MediaPipe HandLandmarker & FaceLandmarker
  model: {
    wasmBaseUrl: 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22-rc.20250304/wasm',
    modelAssetPath:
      'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
    faceModelAssetPath:
      'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
    numHands: 1,
    minHandDetectionConfidence: 0.6,
    minHandPresenceConfidence: 0.6,
    minTrackingConfidence: 0.6,
  },

  // Landmark Smoothing (Exponential Moving Average)
  smoothing: {
    alpha: 0.45, // 0 = max smoothing (laggy), 1 = no smoothing (jittery)
  },

  // Gesture Thresholds
  thresholds: {
    // Pinch: normalized distance between thumb tip (4) and index tip (8)
    pinchEnter: 0.055,
    pinchRelease: 0.085,
    pinchStabilityFrames: 3,

    // Swipe: normalized horizontal & vertical displacement of palm center
    swipeMinDistance: 0.18,
    swipeMaxVerticalDrift: 0.14,
    swipeMinVerticalDistance: 0.16,
    swipeMaxHorizontalDrift: 0.14,
    swipeWindowMs: 420,
    swipeMinVelocity: 0.35, // normalized units per second

    // Goodbye Wave: repeated left-right open-palm oscillation
    waveMinAmplitude: 0.09,
    waveWindowMs: 1400,
    waveMinReversals: 3, // ~2 left-right cycles

    // Air Mouse (Single Index Finger + 3s Dwell-to-Click)
    airMouseSensitivity: 1.4,
    airMouseSmoothing: 0.35,
    hoverStabilizeMs: 150,
    dwellClickMs: 3000,
    indexPointConsecutiveFrames: 3,

    // Open palm & Closed fist
    fingerExtendedRatio: 1.05, // tip-to-wrist > pip-to-wrist * ratio
    fistCurledRatio: 0.98, // tip-to-wrist < pip-to-wrist * ratio
  },

  // State Machine & Debouncing
  stateMachine: {
    consecutiveFramesRequired: 3,
    fistHoldFrames: 5, // Slightly longer hold for pause to avoid accidental pauses
    cooldownMs: 750,
    swipeCooldownMs: 950,
    pinchCooldownMs: 850,
    handLostGraceMs: 250,
  },

  // Approved interactive elements for Pinch selection
  // Never allow arbitrary clicks, form submissions, or external navigation
  approvedSelectors: [
    'nav a[href^="#"]',
    'nav button[data-nav-id]',
    'a[href^="#"]',
    'button:not([type="submit"])',
    '[role="button"]',
    'button[data-gesture-approved="true"]',
    'a[data-gesture-approved="true"]',
  ],
};

export const GESTURE_STATES = {
  IDLE: 'IDLE',
  HAND_DETECTED: 'HAND_DETECTED',
  GESTURE_CANDIDATE: 'GESTURE_CANDIDATE',
  GESTURE_CONFIRMED: 'GESTURE_CONFIRMED',
  ACTION_EXECUTED: 'ACTION_EXECUTED',
  COOLDOWN: 'COOLDOWN',
  PAUSED: 'PAUSED',
};

export const GESTURE_TYPES = {
  NONE: 'NONE',
  OPEN_PALM: 'OPEN_PALM',
  SWIPE_LEFT: 'SWIPE_LEFT',
  SWIPE_RIGHT: 'SWIPE_RIGHT',
  SWIPE_UP: 'SWIPE_UP',
  SWIPE_DOWN: 'SWIPE_DOWN',
  INDEX_POINT: 'INDEX_POINT',
  TWO_FINGERS: 'TWO_FINGERS',
  CLOSED_FIST: 'CLOSED_FIST',
  GOODBYE_WAVE: 'GOODBYE_WAVE',
};

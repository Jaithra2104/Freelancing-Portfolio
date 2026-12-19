import { useState, useRef, useCallback, useEffect } from 'react';
import {
  GESTURE_CONFIG,
  GESTURE_STATES,
  GESTURE_TYPES,
} from '../services/gesture/gestureConfig';
import { CameraManager } from '../services/gesture/cameraManager';
import { HandLandmarkDetector } from '../services/gesture/handLandmarkDetector';
import { GestureRecognizer } from '../services/gesture/gestureRecognizer';
import { GestureStateMachine } from '../services/gesture/gestureStateMachine';
import { GestureActionExecutor } from '../services/gesture/gestureActionExecutor';
import { AirMouseController } from '../services/gesture/airMouseController';

const ERROR_MESSAGES = {
  UNSUPPORTED_BROWSER: 'Your browser does not support webcam access.',
  PERMISSION_DENIED: 'Camera permission was denied. Please allow camera access to use gestures.',
  CAMERA_UNAVAILABLE: 'No camera was found on this device.',
  CAMERA_IN_USE: 'Camera is currently in use by another application.',
  MODEL_INIT_FAILED: 'Could not load the hand-tracking model. Portfolio navigation remains active.',
  CAMERA_DISCONNECTED: 'Camera was disconnected.',
  CAMERA_ERROR: 'Unable to start the camera. Please try again.',
};

const HIDDEN_CURSOR = {
  visible: false,
  x: 0,
  y: 0,
  isHovering: false,
  isStable: false,
  justClicked: false,
};

export function useAirGesture({ pageOrder, activePageIndex, onNavigate }) {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [permissionState, setPermissionState] = useState('prompt');
  const [detectedGesture, setDetectedGesture] = useState(GESTURE_TYPES.NONE);
  const [handDetected, setHandDetected] = useState(false);
  const [lastAction, setLastAction] = useState('');
  const [statusMessage, setStatusMessage] = useState('Waiting for hand...');
  const [hoverLabel, setHoverLabel] = useState('');
  const [cursor, setCursor] = useState(HIDDEN_CURSOR);
  const [error, setError] = useState('');
  const [perfWarning, setPerfWarning] = useState(false);

  const videoRef = useRef(null);
  const cameraRef = useRef(new CameraManager());
  const detectorRef = useRef(new HandLandmarkDetector());
  const recognizerRef = useRef(new GestureRecognizer());
  const stateMachineRef = useRef(new GestureStateMachine());
  const airMouseRef = useRef(new AirMouseController());

  const activePageIndexRef = useRef(activePageIndex);
  activePageIndexRef.current = activePageIndex;

  const executorRef = useRef(
    new GestureActionExecutor({
      pageOrder,
      getActivePageIndex: () => activePageIndexRef.current,
      onNavigate,
    })
  );

  useEffect(() => {
    executorRef.current = new GestureActionExecutor({
      pageOrder,
      getActivePageIndex: () => activePageIndexRef.current,
      onNavigate,
    });
  }, [pageOrder, onNavigate]);

  const rafIdRef = useRef(null);
  const lastProcessedAtRef = useRef(0);
  const currentFpsRef = useRef(GESTURE_CONFIG.processing.targetFps);
  const slowFramesRef = useRef(0);
  const isRunningRef = useRef(false);
  const lastUiGestureRef = useRef(GESTURE_TYPES.NONE);
  const lastUiHandRef = useRef(false);
  const clickTimerRef = useRef(null);
  const lastTouchedTargetRef = useRef(null);

  const stopLoop = useCallback(() => {
    isRunningRef.current = false;
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    if (clickTimerRef.current !== null) {
      clearTimeout(clickTimerRef.current);
      clickTimerRef.current = null;
    }
  }, []);

  const stopAirGestureMode = useCallback(() => {
    stopLoop();
    cameraRef.current.stop();
    recognizerRef.current.reset();
    stateMachineRef.current.reset();
    airMouseRef.current.reset();
    lastUiGestureRef.current = GESTURE_TYPES.NONE;
    lastUiHandRef.current = false;
    slowFramesRef.current = 0;
    currentFpsRef.current = GESTURE_CONFIG.processing.targetFps;

    setIsEnabled(false);
    setIsPaused(false);
    setIsInitializing(false);
    setDetectedGesture(GESTURE_TYPES.NONE);
    setHandDetected(false);
    setCursor(HIDDEN_CURSOR);
    setHoverLabel('');
    setStatusMessage('Waiting for hand...');
    setPerfWarning(false);
  }, [stopLoop]);

  const processFrame = useCallback(
    (nowMs) => {
      if (!isRunningRef.current) return;

      rafIdRef.current = requestAnimationFrame(processFrame);

      const minInterval = 1000 / currentFpsRef.current;
      if (nowMs - lastProcessedAtRef.current < minInterval) {
        return;
      }
      lastProcessedAtRef.current = nowMs;

      const video = videoRef.current;
      if (!video || video.readyState < 2) return;

      const t0 = performance.now();
      const result = detectorRef.current.detect(video, nowMs);
      const elapsed = performance.now() - t0;

      if (elapsed > GESTURE_CONFIG.processing.slowFrameThresholdMs) {
        slowFramesRef.current += 1;
        if (
          slowFramesRef.current >= GESTURE_CONFIG.processing.slowFrameWindowSize &&
          currentFpsRef.current > GESTURE_CONFIG.processing.lowPerfFps
        ) {
          currentFpsRef.current = GESTURE_CONFIG.processing.lowPerfFps;
          setPerfWarning(true);
        }
      } else if (slowFramesRef.current > 0) {
        slowFramesRef.current = Math.max(0, slowFramesRef.current - 1);
      }

      if (!result) return;

      const hasHand = Boolean(result.landmarks && result.landmarks.length > 0);
      if (hasHand !== lastUiHandRef.current) {
        lastUiHandRef.current = hasHand;
        setHandDetected(hasHand);
        if (!hasHand) {
          setStatusMessage('Waiting for hand...');
        }
      }

      let classified = {
        gesture: GESTURE_TYPES.NONE,
        pinchHeld: false,
        pinchReleased: false,
        pinchPoint: null,
      };

      if (hasHand) {
        classified = recognizerRef.current.classify(result.landmarks[0], nowMs);
      } else {
        recognizerRef.current.reset();
        airMouseRef.current.reset();
        setCursor(HIDDEN_CURSOR);
        setHoverLabel('');
      }

      // Air Mouse mode (Single Index Finger Pointing or Pinch & Hold)
      if (
        stateMachineRef.current.state !== GESTURE_STATES.PAUSED &&
        classified.pinchHeld &&
        classified.pinchPoint
      ) {
        const pos = airMouseRef.current.updatePosition(
          classified.pinchPoint.x,
          classified.pinchPoint.y,
          nowMs
        );

        if (!pos.hoveredTarget) {
          lastTouchedTargetRef.current = null;
        }

        // Dwell-touch: when single index finger stays steady on an approved target, touch/click it once
        let justClicked = false;
        if (
          pos.isStable &&
          pos.hoveredTarget &&
          pos.hoveredTarget !== lastTouchedTargetRef.current
        ) {
          if (executorRef.current.clickTarget(pos.hoveredTarget)) {
            lastTouchedTargetRef.current = pos.hoveredTarget;
            justClicked = true;
            setLastAction(`Selected: ${pos.hoverLabel}`);
            setStatusMessage(`Selected: ${pos.hoverLabel}`);
          }
        } else {
          setStatusMessage(pos.hoverLabel ? `Pointing: ${pos.hoverLabel}` : 'Air Mouse Active');
        }

        setCursor({
          visible: true,
          x: pos.x,
          y: pos.y,
          isHovering: Boolean(pos.hoveredTarget),
          isStable: pos.isStable,
          justClicked,
        });
        setHoverLabel(pos.hoverLabel);
        if (lastUiGestureRef.current !== GESTURE_TYPES.PINCH) {
          lastUiGestureRef.current = GESTURE_TYPES.PINCH;
          setDetectedGesture(GESTURE_TYPES.PINCH);
        }
        return;
      }

      // Air Mouse click on Pinch Release
      if (
        stateMachineRef.current.state !== GESTURE_STATES.PAUSED &&
        classified.pinchReleased
      ) {
        const stableTarget = airMouseRef.current.getStableTarget(nowMs);
        if (stableTarget && executorRef.current.clickTarget(stableTarget)) {
          setLastAction('Click detected');
          setStatusMessage('Click detected');
          setCursor((prev) => ({ ...prev, justClicked: true }));
          clickTimerRef.current = setTimeout(() => {
            setCursor(HIDDEN_CURSOR);
          }, 220);
        } else {
          setCursor(HIDDEN_CURSOR);
        }
        airMouseRef.current.reset();
        setHoverLabel('');
        return;
      }

      const { state, confirmedGesture } = stateMachineRef.current.update(
        hasHand,
        classified.gesture,
        nowMs
      );

      const uiGesture =
        state === GESTURE_STATES.PAUSED
          ? GESTURE_TYPES.CLOSED_FIST
          : classified.gesture !== GESTURE_TYPES.NONE
            ? classified.gesture
            : hasHand
              ? GESTURE_TYPES.OPEN_PALM
              : GESTURE_TYPES.NONE;

      if (uiGesture !== lastUiGestureRef.current) {
        lastUiGestureRef.current = uiGesture;
        setDetectedGesture(uiGesture);
        if (uiGesture === GESTURE_TYPES.OPEN_PALM) {
          setStatusMessage('Ready for interaction');
        }
      }

      if (confirmedGesture !== GESTURE_TYPES.NONE) {
        switch (confirmedGesture) {
          case GESTURE_TYPES.SWIPE_RIGHT:
            if (executorRef.current.navigateNext()) {
              const nextIdx = Math.min(activePageIndexRef.current + 1, pageOrder.length - 1);
              const nextName = pageOrder[nextIdx] || 'Next';
              setLastAction(`Next: ${nextName}`);
              setStatusMessage(`Next: ${nextName}`);
            }
            break;
          case GESTURE_TYPES.SWIPE_LEFT:
            if (executorRef.current.navigatePrev()) {
              const prevIdx = Math.max(activePageIndexRef.current - 1, 0);
              const prevName = pageOrder[prevIdx] || 'Previous';
              setLastAction(`Previous: ${prevName}`);
              setStatusMessage(`Previous: ${prevName}`);
            }
            break;
          case GESTURE_TYPES.SWIPE_UP:
            if (executorRef.current.scrollContentDown()) {
              setLastAction('Scrolling down');
              setStatusMessage('Scrolling down');
            }
            break;
          case GESTURE_TYPES.SWIPE_DOWN:
            if (executorRef.current.scrollContentUp()) {
              setLastAction('Scrolling up');
              setStatusMessage('Scrolling up');
            }
            break;
          case GESTURE_TYPES.CLOSED_FIST:
            stateMachineRef.current.pause();
            airMouseRef.current.reset();
            setCursor(HIDDEN_CURSOR);
            setHoverLabel('');
            setIsPaused(true);
            setLastAction('Gesture Control Paused');
            setStatusMessage('Gesture Control Paused');
            break;
          case GESTURE_TYPES.GOODBYE_WAVE:
            setLastAction('GOODBYE! Gesture Control Deactivated');
            stopAirGestureMode();
            break;
          default:
            break;
        }
      }
    },
    [pageOrder, stopAirGestureMode]
  );

  const start = useCallback(async () => {
    if (isRunningRef.current || isInitializing) return;

    setError('');
    setIsInitializing(true);
    setLastAction('');
    setStatusMessage('Initializing camera & model...');

    try {
      await cameraRef.current.start(videoRef.current, () => {
        setError(ERROR_MESSAGES.CAMERA_DISCONNECTED);
        stopAirGestureMode();
      });

      setPermissionState('granted');
      await detectorRef.current.initialize();

      isRunningRef.current = true;
      setIsEnabled(true);
      setIsPaused(false);
      setIsInitializing(false);
      setStatusMessage('Waiting for hand...');
      lastProcessedAtRef.current = 0;
      rafIdRef.current = requestAnimationFrame(processFrame);
    } catch (err) {
      const code = err?.message || 'CAMERA_ERROR';
      if (code === 'PERMISSION_DENIED') {
        setPermissionState('denied');
      }
      setError(ERROR_MESSAGES[code] || ERROR_MESSAGES.CAMERA_ERROR);
      stopAirGestureMode();
    }
  }, [isInitializing, processFrame, stopAirGestureMode]);

  const togglePause = useCallback(() => {
    if (!isEnabled) return;
    if (isPaused) {
      stateMachineRef.current.resume();
      setIsPaused(false);
      setLastAction('Resumed gestures');
      setStatusMessage('Ready for interaction');
    } else {
      stateMachineRef.current.pause();
      airMouseRef.current.reset();
      setCursor(HIDDEN_CURSOR);
      setHoverLabel('');
      setIsPaused(true);
      setLastAction('Gesture Control Paused');
      setStatusMessage('Gesture Control Paused');
    }
  }, [isEnabled, isPaused]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && isRunningRef.current) {
        stopAirGestureMode();
      }
    };
    const handlePageHide = () => {
      if (isRunningRef.current) {
        stopAirGestureMode();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', handlePageHide);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('beforeunload', handlePageHide);
      stopAirGestureMode();
      detectorRef.current.dispose();
    };
  }, [stopAirGestureMode]);

  return {
    videoRef,
    isEnabled,
    isPaused,
    isInitializing,
    permissionState,
    detectedGesture,
    handDetected,
    lastAction,
    statusMessage,
    hoverLabel,
    cursor,
    error,
    perfWarning,
    isSupported: CameraManager.isSupported(),
    start,
    stop: stopAirGestureMode,
    stopAirGestureMode,
    togglePause,
  };
}

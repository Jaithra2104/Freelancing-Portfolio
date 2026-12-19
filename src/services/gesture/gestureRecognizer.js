import { GESTURE_CONFIG, GESTURE_TYPES } from './gestureConfig';

function distance2D(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

/**
 * Classifies hand landmarks into gestures using EMA smoothing,
 * finger extension ratios, pinch-and-hold/release, palm swipe history,
 * and Goodbye Wave oscillation detection.
 */
export class GestureRecognizer {
  constructor() {
    this.smoothedLandmarks = null;
    this.palmHistory = [];
    this.waveHistory = [];
    this.indexPointFrames = 0;
    this.twoFingersTriggered = false;
  }

  reset() {
    this.smoothedLandmarks = null;
    this.palmHistory = [];
    this.waveHistory = [];
    this.indexPointFrames = 0;
    this.twoFingersTriggered = false;
  }

  smooth(landmarks) {
    if (!this.smoothedLandmarks || this.smoothedLandmarks.length !== landmarks.length) {
      this.smoothedLandmarks = landmarks.map((pt) => ({ x: pt.x, y: pt.y, z: pt.z ?? 0 }));
      return this.smoothedLandmarks;
    }

    const alpha = GESTURE_CONFIG.smoothing.alpha;
    const invAlpha = 1 - alpha;
    for (let i = 0; i < landmarks.length; i++) {
      this.smoothedLandmarks[i].x = alpha * landmarks[i].x + invAlpha * this.smoothedLandmarks[i].x;
      this.smoothedLandmarks[i].y = alpha * landmarks[i].y + invAlpha * this.smoothedLandmarks[i].y;
      this.smoothedLandmarks[i].z =
        alpha * (landmarks[i].z ?? 0) + invAlpha * this.smoothedLandmarks[i].z;
    }
    return this.smoothedLandmarks;
  }

  isFingerExtended(lm, tipIdx, pipIdx) {
    const wrist = lm[0];
    const tipDist = distance2D(lm[tipIdx], wrist);
    const pipDist = distance2D(lm[pipIdx], wrist);
    return tipDist > pipDist * GESTURE_CONFIG.thresholds.fingerExtendedRatio;
  }

  isFingerCurled(lm, tipIdx, pipIdx) {
    const wrist = lm[0];
    const tipDist = distance2D(lm[tipIdx], wrist);
    const pipDist = distance2D(lm[pipIdx], wrist);
    return tipDist < pipDist * GESTURE_CONFIG.thresholds.fistCurledRatio;
  }

  detectGoodbyeWave(palmX, nowMs) {
    const { waveMinAmplitude, waveWindowMs, waveMinReversals } = GESTURE_CONFIG.thresholds;
    this.waveHistory.push({ x: palmX, t: nowMs });
    const cutoff = nowMs - waveWindowMs;
    while (this.waveHistory.length > 0 && this.waveHistory[0].t < cutoff) {
      this.waveHistory.shift();
    }

    if (this.waveHistory.length < 6) return false;

    let reversals = 0;
    let lastDir = 0;
    let lastExtremeX = this.waveHistory[0].x;

    for (let i = 1; i < this.waveHistory.length; i++) {
      const dx = this.waveHistory[i].x - lastExtremeX;
      if (Math.abs(dx) >= waveMinAmplitude) {
        const dir = dx > 0 ? 1 : -1;
        if (lastDir !== 0 && dir !== lastDir) {
          reversals += 1;
        }
        lastDir = dir;
        lastExtremeX = this.waveHistory[i].x;
      }
    }

    if (reversals >= waveMinReversals) {
      this.waveHistory = [];
      this.palmHistory = [];
      return true;
    }
    return false;
  }

  detectSwipe(palmX, palmY, nowMs) {
    const {
      swipeMinDistance,
      swipeMaxVerticalDrift,
      swipeMinVerticalDistance,
      swipeMaxHorizontalDrift,
      swipeWindowMs,
      swipeMinVelocity,
    } = GESTURE_CONFIG.thresholds;

    this.palmHistory.push({ x: palmX, y: palmY, t: nowMs });
    const cutoff = nowMs - swipeWindowMs;
    while (this.palmHistory.length > 0 && this.palmHistory[0].t < cutoff) {
      this.palmHistory.shift();
    }

    if (this.palmHistory.length < 3) return GESTURE_TYPES.NONE;

    const first = this.palmHistory[0];
    const last = this.palmHistory[this.palmHistory.length - 1];
    const dtSec = (last.t - first.t) / 1000;
    if (dtSec <= 0.05) return GESTURE_TYPES.NONE;

    const dx = last.x - first.x;
    const dy = last.y - first.y;
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);

    // Horizontal swipe
    if (
      absDx >= swipeMinDistance &&
      absDy <= swipeMaxVerticalDrift &&
      absDx / dtSec >= swipeMinVelocity
    ) {
      this.palmHistory = [];
      return dx < 0 ? GESTURE_TYPES.SWIPE_RIGHT : GESTURE_TYPES.SWIPE_LEFT;
    }

    // Vertical swipe (upward hand movement -> dy < 0 -> scroll down)
    if (
      absDy >= swipeMinVerticalDistance &&
      absDx <= swipeMaxHorizontalDrift &&
      absDy / dtSec >= swipeMinVelocity
    ) {
      this.palmHistory = [];
      return dy < 0 ? GESTURE_TYPES.SWIPE_UP : GESTURE_TYPES.SWIPE_DOWN;
    }

    return GESTURE_TYPES.NONE;
  }

  classify(rawLandmarks, nowMs) {
    if (!rawLandmarks || rawLandmarks.length < 21) {
      this.reset();
      return {
        gesture: GESTURE_TYPES.NONE,
        pinchHeld: false,
        pinchReleased: false,
        pinchPoint: null,
      };
    }

    const lm = this.smooth(rawLandmarks);

    // 1. Finger states
    const indexExt = this.isFingerExtended(lm, 8, 6);
    const middleExt = this.isFingerExtended(lm, 12, 10);
    const ringExt = this.isFingerExtended(lm, 16, 14);
    const pinkyExt = this.isFingerExtended(lm, 20, 18);

    const indexCurled = this.isFingerCurled(lm, 8, 6);
    const middleCurled = this.isFingerCurled(lm, 12, 10);
    const ringCurled = this.isFingerCurled(lm, 16, 14);
    const pinkyCurled = this.isFingerCurled(lm, 20, 18);

    // Thumb folded check: thumb tip (4) close to index MCP (5) relative to palm size
    const palmSize = distance2D(lm[5], lm[0]) || 0.1;
    const thumbFolded = distance2D(lm[4], lm[5]) < palmSize * 0.65;

    // 2. Two fingers (index + middle extended, ring + pinky curled) -> Click
    if (indexExt && middleExt && ringCurled && pinkyCurled) {
      this.indexPointFrames = 0;
      this.palmHistory = [];
      this.waveHistory = [];
      if (!this.twoFingersTriggered) {
        this.twoFingersTriggered = true;
        return {
          gesture: GESTURE_TYPES.TWO_FINGERS,
          pointCoords: { x: lm[8].x, y: lm[8].y },
        };
      }
      return {
        gesture: GESTURE_TYPES.INDEX_POINT,
        pointCoords: { x: lm[8].x, y: lm[8].y },
      };
    } else {
      this.twoFingersTriggered = false;
    }

    // 3. Single index finger pointing (strictly 1 extended index finger, others curled/folded)
    if (indexExt && middleCurled && ringCurled && pinkyCurled && thumbFolded) {
      this.indexPointFrames += 1;
      if (this.indexPointFrames >= GESTURE_CONFIG.thresholds.indexPointConsecutiveFrames) {
        this.palmHistory = [];
        this.waveHistory = [];
        return {
          gesture: GESTURE_TYPES.INDEX_POINT,
          pointCoords: { x: lm[8].x, y: lm[8].y },
        };
      }
    } else {
      this.indexPointFrames = 0;
    }

    // 4. Closed fist (pause)
    if (indexCurled && middleCurled && ringCurled && pinkyCurled) {
      this.palmHistory = [];
      this.waveHistory = [];
      return {
        gesture: GESTURE_TYPES.CLOSED_FIST,
        pinchHeld: false,
        pinchReleased: false,
        pinchPoint: null,
      };
    }

    const palmX = (lm[0].x + lm[9].x) / 2;
    const palmY = (lm[0].y + lm[9].y) / 2;

    // 4. Goodbye Wave (open palm oscillating horizontally)
    if (indexExt && middleExt && ringExt && pinkyExt) {
      if (this.detectGoodbyeWave(palmX, nowMs)) {
        return {
          gesture: GESTURE_TYPES.GOODBYE_WAVE,
          pinchHeld: false,
          pinchReleased: false,
          pinchPoint: null,
        };
      }
    } else {
      this.waveHistory = [];
    }

    // 5. Swipe detection (horizontal & vertical)
    if (indexExt && middleExt) {
      const swipe = this.detectSwipe(palmX, palmY, nowMs);
      if (swipe !== GESTURE_TYPES.NONE) {
        return {
          gesture: swipe,
          pinchHeld: false,
          pinchReleased: false,
          pinchPoint: null,
        };
      }
    } else {
      this.palmHistory = [];
    }

    // 6. Open palm ready
    if (indexExt && middleExt && ringExt && pinkyExt) {
      return {
        gesture: GESTURE_TYPES.OPEN_PALM,
        pinchHeld: false,
        pinchReleased: false,
        pinchPoint: null,
      };
    }

    return {
      gesture: GESTURE_TYPES.NONE,
      pinchHeld: false,
      pinchReleased: false,
      pinchPoint: null,
    };
  }
}

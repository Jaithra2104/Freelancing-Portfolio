import { GESTURE_CONFIG } from './gestureConfig';

/**
 * Tracks eyeball/iris gaze position and detects 3 consecutive eye blinks
 * within a configurable time window to trigger a click.
 */
export class EyeTracker {
  constructor() {
    this.isEyesClosed = false;
    this.blinkTimestamps = [];
  }

  reset() {
    this.isEyesClosed = false;
    this.blinkTimestamps = [];
  }

  process(faceLandmarks, faceBlendshapes, nowMs) {
    if (!faceLandmarks || faceLandmarks.length === 0) {
      return { hasFace: false, gazeX: 0.5, gazeY: 0.5, tripleBlink: false };
    }

    const lm = faceLandmarks[0];
    // Iris centers: 468 (left), 473 (right)
    // Eye corners: 33/133 (left), 362/263 (right)
    let gazeX = 0.5;
    let gazeY = 0.5;

    if (lm.length > 473) {
      const leftIris = lm[468];
      const rightIris = lm[473];
      gazeX = (leftIris.x + rightIris.x) / 2;
      gazeY = (leftIris.y + rightIris.y) / 2;
    } else if (lm.length > 263) {
      gazeX = (lm[33].x + lm[263].x) / 2;
      gazeY = (lm[33].y + lm[263].y) / 2;
    }

    // Check blink blendshapes
    let blinkScore = 0;
    const categories = faceBlendshapes?.[0]?.categories;
    if (categories) {
      let leftBlink = 0;
      let rightBlink = 0;
      for (const cat of categories) {
        if (cat.categoryName === 'eyeBlinkLeft') leftBlink = cat.score;
        if (cat.categoryName === 'eyeBlinkRight') rightBlink = cat.score;
      }
      blinkScore = (leftBlink + rightBlink) / 2;
    }

    const { blinkThreshold, blinkRequiredCount, blinkWindowMs } = GESTURE_CONFIG.thresholds;
    let tripleBlink = false;

    if (!this.isEyesClosed && blinkScore >= blinkThreshold) {
      this.isEyesClosed = true;
    } else if (this.isEyesClosed && blinkScore < blinkThreshold * 0.75) {
      this.isEyesClosed = false;
      this.blinkTimestamps.push(nowMs);

      const cutoff = nowMs - blinkWindowMs;
      while (this.blinkTimestamps.length > 0 && this.blinkTimestamps[0] < cutoff) {
        this.blinkTimestamps.shift();
      }

      if (this.blinkTimestamps.length >= blinkRequiredCount) {
        this.blinkTimestamps = [];
        tripleBlink = true;
      }
    }

    return { hasFace: true, gazeX, gazeY, tripleBlink };
  }
}

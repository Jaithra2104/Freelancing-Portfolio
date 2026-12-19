import { GESTURE_CONFIG, GESTURE_STATES, GESTURE_TYPES } from './gestureConfig';

/**
 * Finite state machine for reliable gesture recognition:
 * IDLE -> HAND_DETECTED -> GESTURE_CANDIDATE -> GESTURE_CONFIRMED -> ACTION_EXECUTED -> COOLDOWN
 */
export class GestureStateMachine {
  constructor() {
    this.state = GESTURE_STATES.IDLE;
    this.candidateGesture = GESTURE_TYPES.NONE;
    this.candidateFrames = 0;
    this.cooldownUntil = 0;
    this.lastHandSeenAt = 0;
  }

  reset() {
    this.state = GESTURE_STATES.IDLE;
    this.candidateGesture = GESTURE_TYPES.NONE;
    this.candidateFrames = 0;
    this.cooldownUntil = 0;
    this.lastHandSeenAt = 0;
  }

  pause() {
    this.state = GESTURE_STATES.PAUSED;
    this.candidateGesture = GESTURE_TYPES.NONE;
    this.candidateFrames = 0;
  }

  resume() {
    if (this.state === GESTURE_STATES.PAUSED) {
      this.state = GESTURE_STATES.IDLE;
      this.candidateGesture = GESTURE_TYPES.NONE;
      this.candidateFrames = 0;
    }
  }

  update(hasHand, detectedGesture, nowMs) {
    if (this.state === GESTURE_STATES.PAUSED) {
      if (
        hasHand &&
        detectedGesture === GESTURE_TYPES.CLOSED_FIST &&
        nowMs >= this.cooldownUntil
      ) {
        if (this.candidateGesture === GESTURE_TYPES.CLOSED_FIST) {
          this.candidateFrames += 1;
        } else {
          this.candidateGesture = GESTURE_TYPES.CLOSED_FIST;
          this.candidateFrames = 1;
        }
        if (this.candidateFrames >= GESTURE_CONFIG.stateMachine.fistHoldFrames) {
          this.cooldownUntil = nowMs + GESTURE_CONFIG.stateMachine.cooldownMs;
          this.candidateGesture = GESTURE_TYPES.NONE;
          this.candidateFrames = 0;
          return { state: this.state, confirmedGesture: GESTURE_TYPES.CLOSED_FIST };
        }
      } else {
        this.candidateGesture = GESTURE_TYPES.NONE;
        this.candidateFrames = 0;
      }
      return { state: this.state, confirmedGesture: GESTURE_TYPES.NONE };
    }

    if (!hasHand) {
      if (nowMs - this.lastHandSeenAt > GESTURE_CONFIG.stateMachine.handLostGraceMs) {
        this.state = GESTURE_STATES.IDLE;
        this.candidateGesture = GESTURE_TYPES.NONE;
        this.candidateFrames = 0;
      }
      return { state: this.state, confirmedGesture: GESTURE_TYPES.NONE };
    }

    this.lastHandSeenAt = nowMs;

    if (nowMs < this.cooldownUntil) {
      this.state = GESTURE_STATES.COOLDOWN;
      return { state: this.state, confirmedGesture: GESTURE_TYPES.NONE };
    }

    if (detectedGesture === GESTURE_TYPES.NONE || detectedGesture === GESTURE_TYPES.OPEN_PALM) {
      this.state = GESTURE_STATES.HAND_DETECTED;
      this.candidateGesture = GESTURE_TYPES.NONE;
      this.candidateFrames = 0;
      return { state: this.state, confirmedGesture: GESTURE_TYPES.NONE };
    }

    // Immediate confirmation for swipes and Goodbye Wave (already multi-frame validated)
    if (
      detectedGesture === GESTURE_TYPES.SWIPE_LEFT ||
      detectedGesture === GESTURE_TYPES.SWIPE_RIGHT ||
      detectedGesture === GESTURE_TYPES.SWIPE_UP ||
      detectedGesture === GESTURE_TYPES.SWIPE_DOWN ||
      detectedGesture === GESTURE_TYPES.GOODBYE_WAVE
    ) {
      this.state = GESTURE_STATES.ACTION_EXECUTED;
      this.cooldownUntil = nowMs + GESTURE_CONFIG.stateMachine.swipeCooldownMs;
      this.candidateGesture = GESTURE_TYPES.NONE;
      this.candidateFrames = 0;
      return { state: this.state, confirmedGesture: detectedGesture };
    }

    // Consecutive-frame validation for pinch and closed fist
    if (this.candidateGesture === detectedGesture) {
      this.candidateFrames += 1;
    } else {
      this.candidateGesture = detectedGesture;
      this.candidateFrames = 1;
      this.state = GESTURE_STATES.GESTURE_CANDIDATE;
    }

    const requiredFrames =
      detectedGesture === GESTURE_TYPES.CLOSED_FIST
        ? GESTURE_CONFIG.stateMachine.fistHoldFrames
        : GESTURE_CONFIG.stateMachine.consecutiveFramesRequired;

    if (this.candidateFrames >= requiredFrames) {
      this.state = GESTURE_STATES.ACTION_EXECUTED;
      const cooldown =
        detectedGesture === GESTURE_TYPES.PINCH
          ? GESTURE_CONFIG.stateMachine.pinchCooldownMs
          : GESTURE_CONFIG.stateMachine.cooldownMs;
      this.cooldownUntil = nowMs + cooldown;
      this.candidateGesture = GESTURE_TYPES.NONE;
      this.candidateFrames = 0;
      return { state: this.state, confirmedGesture: detectedGesture };
    }

    return { state: this.state, confirmedGesture: GESTURE_TYPES.NONE };
  }
}

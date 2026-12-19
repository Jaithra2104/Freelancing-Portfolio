import { GESTURE_CONFIG } from './gestureConfig';

/**
 * Manages Air Mouse cursor mapping, smoothing, viewport clamping,
 * eligible target hover detection, and target stabilization.
 */
export class AirMouseController {
  constructor() {
    this.x = typeof window !== 'undefined' ? window.innerWidth / 2 : 0;
    this.y = typeof window !== 'undefined' ? window.innerHeight / 2 : 0;
    this.hoveredElement = null;
    this.hoverStartedAt = 0;
    this.lastClickedElement = null;
  }

  reset() {
    this.clearHover();
    this.lastClickedElement = null;
  }

  clearHover() {
    if (this.hoveredElement) {
      this.hoveredElement.removeAttribute('data-air-hover');
      this.hoveredElement = null;
    }
    this.hoverStartedAt = 0;
  }

  isApprovedTarget(el) {
    if (!el) return null;
    const approvedSelector = GESTURE_CONFIG.approvedSelectors.join(', ');
    const target = el.closest(approvedSelector);
    if (!target) return null;

    if (target.tagName === 'A') {
      const href = target.getAttribute('href') || '';
      if (!href.startsWith('#')) return null;
    }
    if (target.type === 'submit' || target.disabled) return null;
    return target;
  }

  getTargetLabel(target) {
    if (!target) return '';
    return (
      target.getAttribute('aria-label') ||
      target.textContent?.trim() ||
      target.getAttribute('href') ||
      'Button'
    ).slice(0, 28);
  }

  updatePosition(normalizedX, normalizedY, nowMs) {
    if (typeof window === 'undefined') {
      return { x: 0, y: 0, hoveredTarget: null, hoverLabel: '', isStable: false };
    }

    const sensitivity = GESTURE_CONFIG.thresholds.airMouseSensitivity;
    const alpha = GESTURE_CONFIG.thresholds.airMouseSmoothing;

    // Mirror X for natural webcam-to-screen mapping, centered around 0.5
    const mirroredX = 1 - normalizedX;
    const scaledX = 0.5 + (mirroredX - 0.5) * sensitivity;
    const scaledY = 0.5 + (normalizedY - 0.5) * sensitivity;

    const targetX = Math.max(8, Math.min(window.innerWidth - 8, scaledX * window.innerWidth));
    const targetY = Math.max(8, Math.min(window.innerHeight - 8, scaledY * window.innerHeight));

    this.x = alpha * targetX + (1 - alpha) * this.x;
    this.y = alpha * targetY + (1 - alpha) * this.y;

    const el = document.elementFromPoint(Math.round(this.x), Math.round(this.y));
    const approved = this.isApprovedTarget(el);

    if (approved !== this.hoveredElement) {
      this.clearHover();
      if (!approved) {
        this.lastClickedElement = null;
      } else {
        this.hoveredElement = approved;
        this.hoveredElement.setAttribute('data-air-hover', 'true');
        this.hoverStartedAt = nowMs;
      }
    }

    const elapsed = this.hoveredElement ? Math.max(0, nowMs - this.hoverStartedAt) : 0;
    const isStable =
      Boolean(this.hoveredElement) &&
      elapsed >= GESTURE_CONFIG.thresholds.hoverStabilizeMs;

    const alreadyClicked =
      Boolean(this.hoveredElement) && this.hoveredElement === this.lastClickedElement;

    const dwellProgress =
      this.hoveredElement && !alreadyClicked
        ? Math.min(1, elapsed / GESTURE_CONFIG.thresholds.dwellClickMs)
        : 0;

    const shouldClick =
      Boolean(this.hoveredElement) &&
      !alreadyClicked &&
      elapsed >= GESTURE_CONFIG.thresholds.dwellClickMs;

    if (shouldClick) {
      this.lastClickedElement = this.hoveredElement;
    }

    return {
      x: Math.round(this.x),
      y: Math.round(this.y),
      hoveredTarget: this.hoveredElement,
      hoverLabel: this.getTargetLabel(this.hoveredElement),
      isStable,
      dwellProgress,
      shouldClick,
    };
  }

  getStableTarget(nowMs) {
    if (!this.hoveredElement) return null;
    if (nowMs - this.hoverStartedAt < GESTURE_CONFIG.thresholds.hoverStabilizeMs) {
      return null;
    }
    return this.hoveredElement;
  }
}

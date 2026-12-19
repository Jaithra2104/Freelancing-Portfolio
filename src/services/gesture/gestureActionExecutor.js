import { GESTURE_CONFIG } from './gestureConfig';

/**
 * Controlled action executor for Air Gesture Control.
 * Only executes predefined, validated portfolio actions.
 * Never executes arbitrary JS, form submissions, or external navigation.
 */
export class GestureActionExecutor {
  constructor({ pageOrder, getActivePageIndex, onNavigate }) {
    this.pageOrder = pageOrder;
    this.getActivePageIndex = getActivePageIndex;
    this.onNavigate = onNavigate;
  }

  navigateNext() {
    const currentIdx = this.getActivePageIndex();
    const nextIdx = Math.min(currentIdx + 1, this.pageOrder.length - 1);
    if (nextIdx !== currentIdx) {
      this.onNavigate(`#${this.pageOrder[nextIdx]}`);
      return true;
    }
    return false;
  }

  navigatePrev() {
    const currentIdx = this.getActivePageIndex();
    const prevIdx = Math.max(currentIdx - 1, 0);
    if (prevIdx !== currentIdx) {
      this.onNavigate(`#${this.pageOrder[prevIdx]}`);
      return true;
    }
    return false;
  }

  navigateToSection(sectionId) {
    if (this.pageOrder.includes(sectionId)) {
      this.onNavigate(`#${sectionId}`);
      return true;
    }
    return false;
  }

  scrollToTop() {
    this.onNavigate('#hero');
    return true;
  }

  findScrollableContainer() {
    if (typeof document === 'undefined') return null;
    const main = document.getElementById('main-content');
    if (!main) return null;
    const candidates = main.querySelectorAll('*');
    for (const el of candidates) {
      if (el.scrollHeight > el.clientHeight + 20) {
        const style = window.getComputedStyle(el);
        if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
          return el;
        }
      }
    }
    return null;
  }

  scrollContentDown() {
    if (typeof window === 'undefined') return false;
    const container = this.findScrollableContainer();
    const delta = Math.round(window.innerHeight * 0.55);
    if (container) {
      container.scrollBy({ top: delta, behavior: 'smooth' });
    } else {
      window.scrollBy({ top: delta, behavior: 'smooth' });
    }
    return true;
  }

  scrollContentUp() {
    if (typeof window === 'undefined') return false;
    const container = this.findScrollableContainer();
    const delta = -Math.round(window.innerHeight * 0.55);
    if (container) {
      container.scrollBy({ top: delta, behavior: 'smooth' });
    } else {
      window.scrollBy({ top: delta, behavior: 'smooth' });
    }
    return true;
  }

  clickTarget(target) {
    if (!target) return false;
    if (target.tagName === 'A') {
      const href = target.getAttribute('href') || '';
      if (!href.startsWith('#')) return false;
    }
    if (target.type === 'submit' || target.disabled) return false;
    target.click();
    return true;
  }

  selectApprovedElement(normalizedX, normalizedY) {
    if (typeof document === 'undefined') return false;

    // Mirror X to match natural screen coordinates
    const clientX = Math.round((1 - normalizedX) * window.innerWidth);
    const clientY = Math.round(normalizedY * window.innerHeight);

    const el = document.elementFromPoint(clientX, clientY);
    if (!el) return false;

    const approvedSelector = GESTURE_CONFIG.approvedSelectors.join(', ');
    const target = el.closest(approvedSelector);
    if (!target) return false;

    // Never submit forms or open external links
    if (target.tagName === 'A') {
      const href = target.getAttribute('href') || '';
      if (!href.startsWith('#')) return false;
    }
    if (target.type === 'submit') return false;

    target.click();
    return true;
  }
}

import { PORTFOLIO_KNOWLEDGE } from './portfolioKnowledge';

/**
 * Safe allowlisted action executor for the AI Portfolio Agent.
 * Executes section navigation, scrolling, modal/button clicks, and verified external links.
 * Never submits forms automatically and never executes arbitrary JS.
 */
export class PortfolioActionExecutor {
  constructor({ onNavigate }) {
    this.onNavigate = onNavigate;
  }

  navigateToSection(sectionId) {
    if (!PORTFOLIO_KNOWLEDGE.sections.includes(sectionId)) {
      return false;
    }
    this.onNavigate(`#${sectionId}`);
    return true;
  }

  nextSection() {
    const hash = window.location.hash.replace('#', '') || 'hero';
    const idx = PORTFOLIO_KNOWLEDGE.sections.indexOf(hash);
    const nextIdx = Math.min(idx + 1, PORTFOLIO_KNOWLEDGE.sections.length - 1);
    return this.navigateToSection(PORTFOLIO_KNOWLEDGE.sections[nextIdx]);
  }

  prevSection() {
    const hash = window.location.hash.replace('#', '') || 'hero';
    const idx = PORTFOLIO_KNOWLEDGE.sections.indexOf(hash);
    const prevIdx = Math.max(idx - 1, 0);
    return this.navigateToSection(PORTFOLIO_KNOWLEDGE.sections[prevIdx]);
  }

  findScrollableContainer() {
    if (typeof document === 'undefined') return null;
    const main = document.getElementById('main-content');
    if (!main) return null;
    for (const el of main.querySelectorAll('*')) {
      if (el.scrollHeight > el.clientHeight + 20) {
        const style = window.getComputedStyle(el);
        if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
          return el;
        }
      }
    }
    return null;
  }

  scrollDown() {
    const container = this.findScrollableContainer();
    const delta = Math.round(window.innerHeight * 0.55);
    if (container) container.scrollBy({ top: delta, behavior: 'smooth' });
    else window.scrollBy({ top: delta, behavior: 'smooth' });
    return true;
  }

  scrollUp() {
    const container = this.findScrollableContainer();
    const delta = -Math.round(window.innerHeight * 0.55);
    if (container) container.scrollBy({ top: delta, behavior: 'smooth' });
    else window.scrollBy({ top: delta, behavior: 'smooth' });
    return true;
  }

  openResume() {
    return this.navigateToSection('resume');
  }

  previewResume() {
    this.navigateToSection('resume');
    setTimeout(() => {
      this.clickMatchingElement('preview resume');
    }, 650);
    return true;
  }

  async downloadResume() {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return { ok: false, reason: 'UNSUPPORTED' };
    }
    try {
      const resp = await fetch(PORTFOLIO_KNOWLEDGE.links.resume);
      const contentType = resp.headers.get('content-type') || '';
      if (!resp.ok || !contentType.includes('pdf')) {
        return { ok: false, reason: 'RESUME_NOT_FOUND' };
      }
      const blob = await resp.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Jaithra_Addepalli_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      return { ok: true };
    } catch {
      return { ok: false, reason: 'RESUME_NOT_FOUND' };
    }
  }

  openExternal(url, label) {
    if (typeof window === 'undefined') return { ok: false, blocked: true, url, label };
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (win) return { ok: true, url, label };
    return { ok: false, blocked: true, url, label };
  }

  openGitHub() {
    return this.openExternal(PORTFOLIO_KNOWLEDGE.links.github, 'GitHub');
  }

  openLinkedIn() {
    return this.openExternal(PORTFOLIO_KNOWLEDGE.links.linkedin, 'LinkedIn');
  }

  openLeetCode() {
    return this.openExternal(PORTFOLIO_KNOWLEDGE.links.leetcode, 'LeetCode');
  }

  focusContactForm() {
    this.navigateToSection('contact');
    setTimeout(() => {
      const contactEl = document.getElementById('contact');
      const input = contactEl?.querySelector('input, textarea');
      input?.focus();
    }, 650);
    return true;
  }

  /**
   * Safely finds and clicks a visible in-page interactive element by label/text.
   * Never clicks submit buttons or unverified external links.
   */
  clickMatchingElement(query) {
    if (typeof document === 'undefined' || !query) return false;
    const needle = query.toLowerCase().trim();
    const candidates = Array.from(
      document.querySelectorAll(
        'button:not([type="submit"]), a[href^="#"], [role="button"]'
      )
    );

    const match = candidates.find((el) => {
      if (el.disabled) return false;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return false;
      const label = (
        el.getAttribute('aria-label') ||
        el.textContent ||
        ''
      )
        .toLowerCase()
        .trim();
      return label.includes(needle);
    });

    if (!match) return false;
    match.click();
    return true;
  }

  async executeSequence(actions = []) {
    const results = [];
    for (let i = 0; i < actions.length; i++) {
      const act = actions[i];
      if (act.type === 'navigate') {
        results.push({ type: act.type, ok: this.navigateToSection(act.target) });
      } else if (act.type === 'next_section') {
        results.push({ type: act.type, ok: this.nextSection() });
      } else if (act.type === 'prev_section') {
        results.push({ type: act.type, ok: this.prevSection() });
      } else if (act.type === 'scroll_down') {
        results.push({ type: act.type, ok: this.scrollDown() });
      } else if (act.type === 'scroll_up') {
        results.push({ type: act.type, ok: this.scrollUp() });
      } else if (act.type === 'resume_open') {
        results.push({ type: act.type, ok: this.openResume() });
      } else if (act.type === 'resume_preview') {
        results.push({ type: act.type, ok: this.previewResume() });
      } else if (act.type === 'resume_download' || act.type === 'resume') {
        const res = await this.downloadResume();
        results.push({ type: act.type, ...res });
      } else if (act.type === 'github') {
        results.push({ type: act.type, ...this.openGitHub() });
      } else if (act.type === 'linkedin') {
        results.push({ type: act.type, ...this.openLinkedIn() });
      } else if (act.type === 'leetcode') {
        results.push({ type: act.type, ...this.openLeetCode() });
      } else if (act.type === 'contact_focus') {
        results.push({ type: act.type, ok: this.focusContactForm() });
      } else if (act.type === 'click_element') {
        results.push({ type: act.type, ok: this.clickMatchingElement(act.query) });
      }
      if (i < actions.length - 1) {
        await new Promise((r) => setTimeout(r, 950));
      }
    }
    return results;
  }
}

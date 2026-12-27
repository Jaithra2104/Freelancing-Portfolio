import { PORTFOLIO_KNOWLEDGE } from './portfolioKnowledge';

/**
 * Safe allowlisted action executor for the AI Portfolio Agent.
 * Never submits forms automatically, never executes arbitrary JS.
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

  openResume() {
    this.navigateToSection('resume');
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

  openGitHub() {
    if (typeof window === 'undefined') return false;
    window.open(PORTFOLIO_KNOWLEDGE.links.github, '_blank', 'noopener,noreferrer');
    return true;
  }

  openLinkedIn() {
    if (typeof window === 'undefined') return false;
    window.open(PORTFOLIO_KNOWLEDGE.links.linkedin, '_blank', 'noopener,noreferrer');
    return true;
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

  async executeSequence(actions = []) {
    const results = [];
    for (let i = 0; i < actions.length; i++) {
      const act = actions[i];
      if (act.type === 'navigate') {
        results.push({ type: act.type, ok: this.navigateToSection(act.target) });
      } else if (act.type === 'resume_open') {
        results.push({ type: act.type, ok: this.openResume() });
      } else if (act.type === 'resume_download' || act.type === 'resume') {
        const res = await this.downloadResume();
        results.push({ type: act.type, ...res });
      } else if (act.type === 'github') {
        results.push({ type: act.type, ok: this.openGitHub() });
      } else if (act.type === 'linkedin') {
        results.push({ type: act.type, ok: this.openLinkedIn() });
      } else if (act.type === 'contact_focus') {
        results.push({ type: act.type, ok: this.focusContactForm() });
      }
      if (i < actions.length - 1) {
        await new Promise((r) => setTimeout(r, 950));
      }
    }
    return results;
  }
}

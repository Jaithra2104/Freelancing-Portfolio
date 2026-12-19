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
    if (typeof window === 'undefined') return false;
    window.open(PORTFOLIO_KNOWLEDGE.links.resume, '_blank', 'noopener,noreferrer');
    return true;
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
    for (let i = 0; i < actions.length; i++) {
      const act = actions[i];
      if (act.type === 'navigate') {
        this.navigateToSection(act.target);
      } else if (act.type === 'resume') {
        this.openResume();
      } else if (act.type === 'github') {
        this.openGitHub();
      } else if (act.type === 'linkedin') {
        this.openLinkedIn();
      } else if (act.type === 'contact_focus') {
        this.focusContactForm();
      }
      if (i < actions.length - 1) {
        await new Promise((r) => setTimeout(r, 950));
      }
    }
  }
}

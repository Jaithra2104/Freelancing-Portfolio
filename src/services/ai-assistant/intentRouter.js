import { PORTFOLIO_KNOWLEDGE } from './portfolioKnowledge';
import { detectLanguage } from './languageDetector';

const SECTION_ALIASES = [
  { id: 'hero', keys: ['home', 'top', 'intro', 'start'] },
  { id: 'about', keys: ['about', 'introduce', 'developer', 'who is', 'atani gurinchi'] },
  { id: 'experience', keys: ['experience', 'work', 'internship', 'journey', 'education', 'study', 'college', 'degree'] },
  { id: 'skills', keys: ['skills', 'technologies', 'tech stack', 'programming', 'languages', 'frameworks'] },
  { id: 'projects', keys: ['projects', 'built', 'work', 'ai projects', 'automation'] },
  { id: 'services', keys: ['services', 'hire', 'freelance', 'help'] },
  { id: 'learning-in-public', keys: ['certifications', 'certificates', 'research', 'learning', 'activity'] },
  { id: 'testimonials', keys: ['testimonials', 'feedback', 'reviews'] },
  { id: 'contact', keys: ['contact', 'message', 'email', 'reach out', 'form'] },
];

export function routeIntent(rawText, context = {}) {
  const text = (rawText || '').trim();
  const lower = text.toLowerCase();
  const lang = detectLanguage(text, context.preferredLanguage || 'en');

  const actions = [];

  // 1. Resource actions
  if (lower.includes('resume') || lower.includes('cv')) {
    actions.push({ type: 'resume' });
    return {
      lang,
      actions,
      nextContext: { ...context, preferredLanguage: lang, lastTopic: 'resume' },
      reply:
        lang === 'tinglish'
          ? 'Sure! Resume open chesthunnanu.'
          : lang === 'te'
            ? 'తప్పకుండా! రెజ్యూమే ఓపెన్ చేస్తున్నాను.'
            : 'Sure! Opening Jaithra’s resume now.',
    };
  }

  if (lower.includes('github') || lower.includes('source code') || lower.includes('repo')) {
    actions.push({ type: 'github' });
    return {
      lang,
      actions,
      nextContext: { ...context, preferredLanguage: lang, lastTopic: 'github' },
      reply:
        lang === 'tinglish'
          ? 'GitHub profile open chesthunnanu.'
          : lang === 'te'
            ? 'GitHub ప్రొఫైల్ ఓపెన్ చేస్తున్నాను.'
            : 'Opening Jaithra’s GitHub profile so you can explore the source code.',
    };
  }

  if (lower.includes('linkedin')) {
    actions.push({ type: 'linkedin' });
    return {
      lang,
      actions,
      nextContext: { ...context, preferredLanguage: lang, lastTopic: 'linkedin' },
      reply:
        lang === 'tinglish'
          ? 'LinkedIn profile open chesthunnanu.'
          : lang === 'te'
            ? 'LinkedIn ప్రొఫైల్ ఓపెన్ చేస్తున్నాను.'
            : 'Opening Jaithra’s LinkedIn profile.',
    };
  }

  // 2. Sequential or single section navigation
  const matchedSections = [];
  for (const sec of SECTION_ALIASES) {
    if (sec.keys.some((k) => lower.includes(k))) {
      if (!matchedSections.includes(sec.id)) {
        matchedSections.push(sec.id);
      }
    }
  }

  if (matchedSections.length > 0) {
    for (const secId of matchedSections) {
      if (secId === 'contact' && (lower.includes('form') || lower.includes('message') || lower.includes('contact'))) {
        actions.push({ type: 'contact_focus' });
      } else {
        actions.push({ type: 'navigate', target: secId });
      }
    }

    const lastSec = matchedSections[matchedSections.length - 1];
    const secLabel = lastSec.replace(/-/g, ' ');

    let reply = `Opening ${secLabel}.`;
    if (lastSec === 'about') {
      reply =
        lang === 'tinglish'
          ? `Idhi ${PORTFOLIO_KNOWLEDGE.developer.name} gurinchi. Athadu ${PORTFOLIO_KNOWLEDGE.developer.role}, AI & Full Stack lo work chesthadu.`
          : lang === 'te'
            ? `ఇది ${PORTFOLIO_KNOWLEDGE.developer.name} పరిచయం. అతను ${PORTFOLIO_KNOWLEDGE.developer.role} మరియు AI/ML లో పనిచేస్తారు.`
            : `Welcome! This portfolio belongs to ${PORTFOLIO_KNOWLEDGE.developer.name}, a ${PORTFOLIO_KNOWLEDGE.developer.role} focused on AI, automation, and full-stack engineering.`;
    } else if (lastSec === 'projects') {
      reply =
        lang === 'tinglish'
          ? 'Projects section chupisthunnanu. Ikada AI, automation, and full-stack projects unnayi.'
          : lang === 'te'
            ? 'ప్రాజెక్ట్స్ సెక్షన్ చూపిస్తున్నాను. ఇక్కడ AI, ఆటోమేషన్ మరియు ఫుల్-స్టాక్ ప్రాజెక్టులు ఉన్నాయి.'
            : 'Showing the Projects section. You can explore Jaithra’s AI, automation, and full-stack builds here.';
    } else if (lastSec === 'skills') {
      reply =
        lang === 'tinglish'
          ? 'Skills section open chesthunnanu. Python, AI/ML, and modern web technologies ikada unnayi.'
          : lang === 'te'
            ? 'స్కిల్స్ సెక్షన్ ఓపెన్ చేస్తున్నాను. Python, AI/ML మరియు వెబ్ టెక్నాలజీలు ఇక్కడ ఉన్నాయి.'
            : 'Opening Skills. Jaithra works with Python, AI/ML, and modern full-stack technologies.';
    } else if (lastSec === 'contact') {
      reply =
        lang === 'tinglish'
          ? 'Contact form open chesthunnanu. Meeru ikada message pampavachu.'
          : lang === 'te'
            ? 'కాంటాక్ట్ ఫారం ఓపెన్ చేస్తున్నాను. మీరు ఇక్కడ మెసేజ్ పంపవచ్చు.'
            : 'Opening the Contact section and focusing the form so you can send a message.';
    } else if (lang === 'tinglish') {
      reply = `${secLabel} section open chesthunnanu.`;
    } else if (lang === 'te') {
      reply = `${secLabel} సెక్షన్ ఓపెన్ చేస్తున్నాను.`;
    }

    return {
      lang,
      actions,
      nextContext: {
        ...context,
        preferredLanguage: lang,
        lastSection: lastSec,
        lastTopic: lastSec,
      },
      reply,
    };
  }

  // 3. Follow-up / Context-aware fallback
  if (lower.includes('more') || lower.includes('explain') || lower.includes('gurinchi')) {
    if (context.lastTopic === 'projects') {
      return {
        lang,
        actions: [],
        nextContext: { ...context, preferredLanguage: lang },
        reply:
          lang === 'tinglish'
            ? 'Ee projects lo Python, AI agent orchestration, and modern React architecture use chesaru. Source code chudalante "Open GitHub" ani cheppandi.'
            : 'These projects highlight Python, AI agent orchestration, and modern React architecture. Say "Open GitHub" if you would like to inspect the source code.',
      };
    }
  }

  // 4. General conversational response
  return {
    lang,
    actions: [],
    nextContext: { ...context, preferredLanguage: lang },
    reply:
      lang === 'tinglish'
        ? 'Nenu meeku Jaithra projects, skills, experience, resume, or contact form chupinchagalanu. Emi chudali anukuntunnaru?'
        : lang === 'te'
          ? 'నేను మీకు జైత్ర ప్రాజెక్ట్స్, స్కిల్స్, ఎక్స్‌పీరియన్స్, రెజ్యూమే లేదా కాంటాక్ట్ ఫారం చూపించగలను. మీరు ఏమి చూడాలనుకుంటున్నారు?'
          : 'I can help you explore Jaithra’s projects, technical skills, experience, certifications, resume, or contact form. What would you like to see?',
  };
}

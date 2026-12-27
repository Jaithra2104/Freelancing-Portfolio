import { PORTFOLIO_KNOWLEDGE } from './portfolioKnowledge';
import { detectLanguage } from './languageDetector';

const SECTION_ALIASES = [
  { id: 'hero', keys: ['home', 'top', 'intro', 'start', 'హోమ్', 'మొదట'] },
  {
    id: 'about',
    keys: [
      'about',
      'introduce',
      'developer',
      'who is',
      'atani gurinchi',
      'athani gurinchi',
      'పరిచయం',
      'గురించి',
      'ఎవరు',
    ],
  },
  {
    id: 'experience',
    keys: [
      'experience',
      'internship',
      'journey',
      'education',
      'study',
      'college',
      'degree',
      'విద్య',
      'ఎడ్యుకేషన్',
      'అనుభవం',
      'చదువు',
    ],
  },
  {
    id: 'skills',
    keys: [
      'skills',
      'technologies',
      'tech stack',
      'programming',
      'languages',
      'frameworks',
      'స్కిల్స్',
      'నైపుణ్యాలు',
      'టెక్నాలజీ',
    ],
  },
  {
    id: 'projects',
    keys: [
      'projects',
      'project',
      'built',
      'ai projects',
      'automation',
      'ప్రాజెక్ట్స్',
      'ప్రాజెక్టులు',
      'ప్రాజెక్ట్',
    ],
  },
  {
    id: 'learning-in-public',
    keys: [
      'certifications',
      'certificates',
      'research',
      'learning',
      'activity',
      'సర్టిఫికేట్స్',
      'యాక్టివిటీ',
    ],
  },
  {
    id: 'resume',
    keys: ['resume', 'cv', 'రెజ్యూమే', 'రెజ్యూమ్'],
  },
  {
    id: 'contact',
    keys: [
      'contact',
      'message',
      'email',
      'reach out',
      'form',
      'కాంటాక్ట్',
      'సంప్రదించు',
      'మెసేజ్',
    ],
  },
];

export function routeIntent(rawText, context = {}) {
  const text = (rawText || '').trim();
  const lower = text.toLowerCase();
  const lang = detectLanguage(text, context.preferredLanguage || 'en');

  const actions = [];

  // 1. Resume open, preview & download
  if (
    lower.includes('resume') ||
    lower.includes('cv') ||
    text.includes('రెజ్యూమే') ||
    text.includes('రెజ్యూమ్')
  ) {
    const wantsDownload =
      lower.includes('download') ||
      lower.includes('save') ||
      text.includes('డౌన్‌లోడ్') ||
      text.includes('డౌన్లోడ్');
    const wantsPreview = lower.includes('preview') || lower.includes('view');

    actions.push({
      type: wantsDownload ? 'resume_download' : wantsPreview ? 'resume_preview' : 'resume_open',
    });
    return {
      lang,
      actions,
      nextContext: { ...context, preferredLanguage: lang, lastTopic: 'resume', lastSection: 'resume' },
      reply: wantsDownload
        ? lang === 'tinglish'
          ? 'Sure! Resume download chesthunnanu.'
          : lang === 'te'
            ? 'తప్పకుండా! రెజ్యూమే డౌన్‌లోడ్ చేస్తున్నాను.'
            : 'Downloading Jaithra’s resume PDF now.'
        : wantsPreview
          ? 'Opening the Resume section and launching the PDF preview.'
          : lang === 'tinglish'
            ? 'Sure! Resume section open chesthunnanu.'
            : lang === 'te'
              ? 'తప్పకుండా! రెజ్యూమే సెక్షన్ ఓపెన్ చేస్తున్నాను.'
              : 'Sure! Opening Jaithra’s Resume section now.',
    };
  }

  // 2. Scroll & Next/Previous Section controls
  if (lower.includes('scroll down') || lower.includes('page down')) {
    return {
      lang,
      actions: [{ type: 'scroll_down' }],
      nextContext: { ...context, preferredLanguage: lang },
      reply: 'Scrolling down.',
    };
  }
  if (lower.includes('scroll up') || lower.includes('page up')) {
    return {
      lang,
      actions: [{ type: 'scroll_up' }],
      nextContext: { ...context, preferredLanguage: lang },
      reply: 'Scrolling up.',
    };
  }
  if (lower.includes('next section') || lower.includes('next page')) {
    return {
      lang,
      actions: [{ type: 'next_section' }],
      nextContext: { ...context, preferredLanguage: lang },
      reply: 'Moving to the next section.',
    };
  }
  if (lower.includes('previous section') || lower.includes('prev section') || lower.includes('go back')) {
    return {
      lang,
      actions: [{ type: 'prev_section' }],
      nextContext: { ...context, preferredLanguage: lang },
      reply: 'Going back to the previous section.',
    };
  }

  // 3. Project Architecture / Modal click
  if (lower.includes('architecture')) {
    return {
      lang,
      actions: [
        { type: 'navigate', target: 'projects' },
        { type: 'click_element', query: 'explore system architecture' },
      ],
      nextContext: { ...context, preferredLanguage: lang, lastTopic: 'projects', lastSection: 'projects' },
      reply: 'Opening the interactive System Architecture Explorer.',
    };
  }

  // 4. Direct button click ("click <label>", "press <label>", "flip <card>")
  const clickMatch = lower.match(/^(?:click|press|tap|select|open)\s+(.+)$/);
  if (
    clickMatch &&
    !SECTION_ALIASES.some((s) => s.keys.some((k) => clickMatch[1].includes(k))) &&
    !lower.includes('github') &&
    !lower.includes('linkedin') &&
    !lower.includes('leetcode')
  ) {
    const query = clickMatch[1].replace(/\b(button|card|tab|modal)\b/g, '').trim();
    if (query) {
      return {
        lang,
        actions: [{ type: 'click_element', query }],
        nextContext: { ...context, preferredLanguage: lang },
        reply: `Clicking "${query}".`,
      };
    }
  }

  // 5. GitHub / LinkedIn / LeetCode resource actions
  if (lower.includes('leetcode')) {
    actions.push({ type: 'leetcode' });
    return {
      lang,
      actions,
      nextContext: { ...context, preferredLanguage: lang, lastTopic: 'leetcode' },
      reply: 'Opening Jaithra’s LeetCode profile.',
    };
  }
  if (
    lower.includes('github') ||
    lower.includes('source code') ||
    lower.includes('repo') ||
    text.includes('గిట్‌హబ్')
  ) {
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

  if (
    lower.includes('linkedin') ||
    lower.includes('linked in') ||
    lower.includes('linkdin') ||
    text.includes('లింక్డ్‌ఇన్')
  ) {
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

  // 3. Sequential or single section navigation
  const matchedSections = [];
  for (const sec of SECTION_ALIASES) {
    if (sec.keys.some((k) => lower.includes(k) || text.includes(k))) {
      if (!matchedSections.includes(sec.id)) {
        matchedSections.push(sec.id);
      }
    }
  }

  if (matchedSections.length > 0) {
    for (const secId of matchedSections) {
      if (
        secId === 'contact' &&
        (lower.includes('form') || lower.includes('message') || lower.includes('contact') || text.includes('కాంటాక్ట్'))
      ) {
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

  // 4. Follow-up / Context-aware fallback
  if (lower.includes('more') || lower.includes('explain') || lower.includes('gurinchi')) {
    if (context.lastTopic === 'projects') {
      return {
        lang,
        actions: [],
        nextContext: { ...context, preferredLanguage: lang },
        reply:
          lang === 'tinglish'
            ? 'Ee projects lo Python, AI agent orchestration, and modern React architecture use chesaru. Source code chudalante "Open GitHub" ani cheppandi.'
            : lang === 'te'
              ? 'ఈ ప్రాజెక్టులలో Python, AI ఆటోమేషన్ మరియు React ఉపయోగించారు. సోర్స్ కోడ్ చూడటానికి "Open GitHub" అని చెప్పండి.'
              : 'These projects highlight Python, AI agent orchestration, and modern React architecture. Say "Open GitHub" if you would like to inspect the source code.',
      };
    }
  }

  // 5. General conversational response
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

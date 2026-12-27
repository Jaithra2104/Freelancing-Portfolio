const TELUGU_SCRIPT_RE = /[\u0C00-\u0C7F]/;

// Word-boundary matched Tinglish keywords (prevents false matches inside English words like "related")
const TINGLISH_WORDS = [
  'cheppandi',
  'cheppu',
  'chupinchandi',
  'chupinchu',
  'chupettu',
  'chudu',
  'chudali',
  'vellandi',
  'vellu',
  'kavali',
  'cheyyi',
  'cheyi',
  'chey',
  'cheyyali',
  'cheyandi',
  'ela',
  'enti',
  'evaru',
  'evadu',
  'atani',
  'athani',
  'athanu',
  'tanu',
  'naku',
  'naaku',
  'nenu',
  'meeru',
  'meeku',
  'gurinchi',
  'unnayi',
  'undi',
  'undhi',
  'unna',
  'emi',
  'em',
  'ee',
  'inka',
  'vere',
  'matladu',
  'matladandi',
  'pampu',
  'pampali',
  'ivvu',
  'ivvandi',
  'lo',
  'ki',
  'ni',
  'nu',
  'okka',
  'malli',
];

const TINGLISH_RE = new RegExp(`\\b(${TINGLISH_WORDS.join('|')})\\b`, 'i');

export function detectLanguage(text, currentLang = 'en') {
  const raw = (text || '').trim();
  const lower = raw.toLowerCase();

  // Explicit language switch requests
  if (lower.includes('in telugu') || lower.includes('telugu lo') || lower.includes('తెలుగులో')) {
    return 'te';
  }
  if (lower.includes('in english') || lower.includes('english lo')) {
    return 'en';
  }

  // Telugu Unicode script
  if (TELUGU_SCRIPT_RE.test(raw)) {
    return 'te';
  }

  // Romanized Telugu / Tinglish
  if (TINGLISH_RE.test(lower)) {
    return 'tinglish';
  }

  // If the sentence is pure ASCII English with multiple words, switch cleanly back to English
  if (/^[a-z0-9\s.,?!'"-]+$/i.test(raw) && raw.split(/\s+/).length >= 2) {
    return 'en';
  }

  return currentLang || 'en';
}

const TELUGU_SCRIPT_RE = /[\u0C00-\u0C7F]/;

const TINGLISH_KEYWORDS = [
  'cheppandi',
  'cheppu',
  'chupinchandi',
  'chupinchu',
  'vellandi',
  'vellu',
  'kavali',
  'cheyyi',
  'cheyyali',
  'ela',
  'enti',
  'atani',
  'naku',
  'gurinchi',
  'unnayi',
  'telugu lo',
  'open chey',
];

export function detectLanguage(text, currentLang = 'en') {
  const lower = (text || '').toLowerCase();

  if (lower.includes('in telugu') || lower.includes('telugu lo')) {
    return 'te';
  }
  if (lower.includes('in english') || lower.includes('english lo')) {
    return 'en';
  }

  if (TELUGU_SCRIPT_RE.test(text)) {
    return 'te';
  }

  for (const kw of TINGLISH_KEYWORDS) {
    if (lower.includes(kw)) {
      return 'tinglish';
    }
  }

  return currentLang || 'en';
}

import { callGroq } from './groqProvider.js';
import { callGemini } from './geminiProvider.js';

const ALLOWED_INTENTS = new Set([
  'answer',
  'navigate',
  'next_section',
  'prev_section',
  'scroll_down',
  'scroll_up',
  'resume',
  'resume_open',
  'resume_preview',
  'resume_download',
  'github',
  'linkedin',
  'leetcode',
  'contact_focus',
  'click_element',
]);

const ALLOWED_SECTIONS = new Set([
  'hero',
  'about',
  'experience',
  'skills',
  'projects',
  'learning-in-public',
  'resume',
  'contact',
]);

const metrics = {
  groq: { calls: 0, failures: 0, lastLatencyMs: 0 },
  gemini: { calls: 0, failures: 0, lastLatencyMs: 0 },
};

function isComplexQuery(message) {
  const lower = (message || '').toLowerCase();
  return (
    lower.length > 90 ||
    /\b(compare|recommend|architecture|why|explain|best|difference|suitable)\b/.test(lower)
  );
}

function validateModelOutput(rawText, fallbackLang) {
  // Try parsing structured JSON if model returned it; otherwise treat as safe plain-text answer
  try {
    const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    if (cleaned.startsWith('{')) {
      const parsed = JSON.parse(cleaned);
      const intent = ALLOWED_INTENTS.has(parsed.intent) ? parsed.intent : 'answer';
      const target =
        intent === 'navigate' && ALLOWED_SECTIONS.has(parsed.target) ? parsed.target : null;
      const reply =
        typeof parsed.reply === 'string' && parsed.reply.trim()
          ? parsed.reply.trim()
          : rawText;
      return {
        reply,
        intent: intent === 'navigate' && !target ? 'answer' : intent,
        target,
        language: parsed.language || fallbackLang,
      };
    }
  } catch {
    // Fallback to plain text
  }

  return {
    reply: rawText,
    intent: 'answer',
    target: null,
    language: fallbackLang,
  };
}

async function invokeProvider(name, payload) {
  const t0 = Date.now();
  metrics[name].calls += 1;
  try {
    const res = name === 'groq' ? await callGroq(payload) : await callGemini(payload);
    metrics[name].lastLatencyMs = Date.now() - t0;
    return res;
  } catch (err) {
    metrics[name].failures += 1;
    metrics[name].lastLatencyMs = Date.now() - t0;
    throw err;
  }
}

export async function generateAIResponse({ message, language = 'en', systemPrompt }) {
  const primary = process.env.AI_PRIMARY_PROVIDER || (isComplexQuery(message) ? 'gemini' : 'groq');
  const fallback =
    process.env.AI_FALLBACK_PROVIDER || (primary === 'groq' ? 'gemini' : 'groq');

  const payload = { systemPrompt, message };

  try {
    const result = await invokeProvider(primary, payload);
    const validated = validateModelOutput(result.text, language);
    return {
      ...validated,
      provider: result.provider,
      model: result.model,
      metrics: { ...metrics },
    };
  } catch {
    // Fallback to secondary provider
    const result = await invokeProvider(fallback, payload);
    const validated = validateModelOutput(result.text, language);
    return {
      ...validated,
      provider: result.provider,
      model: result.model,
      fallbackUsed: true,
      metrics: { ...metrics },
    };
  }
}

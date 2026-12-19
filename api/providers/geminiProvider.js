export async function callGemini({ systemPrompt, message, timeoutMs = 10000 }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_NOT_CONFIGURED');
  }

  const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${systemPrompt}\n\nVisitor: ${message}` }] }],
          generationConfig: {
            temperature: 0.35,
            maxOutputTokens: 280,
          },
        }),
      }
    );

    if (!resp.ok) {
      throw new Error(`GEMINI_HTTP_${resp.status}`);
    }

    const data = await resp.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!text) {
      throw new Error('GEMINI_EMPTY_RESPONSE');
    }

    return { text, model, provider: 'gemini' };
  } finally {
    clearTimeout(timer);
  }
}

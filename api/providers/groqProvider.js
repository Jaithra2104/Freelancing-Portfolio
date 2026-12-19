export async function callGroq({ systemPrompt, message, timeoutMs = 8000 }) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('GROQ_NOT_CONFIGURED');
  }

  const model = process.env.GROQ_MODEL || 'llama-3.1-8b-instant';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message },
        ],
        max_tokens: 260,
        temperature: 0.35,
      }),
    });

    if (!resp.ok) {
      throw new Error(`GROQ_HTTP_${resp.status}`);
    }

    const data = await resp.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    if (!text) {
      throw new Error('GROQ_EMPTY_RESPONSE');
    }

    return { text, model, provider: 'groq' };
  } finally {
    clearTimeout(timer);
  }
}

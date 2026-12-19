/**
 * Vercel Serverless Function for AI Portfolio Agent reasoning.
 * Reads GROQ_API_KEY and GEMINI_API_KEY securely from backend environment variables.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message, language = 'en', context = {} } = req.body || {};
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message is required' });
  }

  const groqKey = process.env.GROQ_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  const systemPrompt = `You are Jaithra Addepalli's personal AI Portfolio Guide.
Developer: Jaithra Addepalli, Python & Full Stack Developer (Hyderabad, India), focused on AI/ML, AI Agent Orchestration, Python Backend, and Full Stack Web Development.
Language: Respond in ${language === 'te' ? 'Telugu' : language === 'tinglish' ? 'Tinglish (natural Telugu-English mix)' : 'English'}.
Keep answers concise (2-4 sentences). Never invent experience, projects, or metrics not in the portfolio.`;

  try {
    if (groqKey) {
      const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: message },
          ],
          max_tokens: 220,
          temperature: 0.4,
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        const reply = data?.choices?.[0]?.message?.content?.trim();
        if (reply) return res.status(200).json({ reply, provider: 'groq' });
      }
    }

    if (geminiKey) {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `${systemPrompt}\n\nVisitor: ${message}` }] }],
          }),
        }
      );
      if (resp.ok) {
        const data = await resp.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (reply) return res.status(200).json({ reply, provider: 'gemini' });
      }
    }

    return res.status(503).json({ error: 'AI provider not configured' });
  } catch {
    return res.status(500).json({ error: 'AI request failed' });
  }
}

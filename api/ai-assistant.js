import { generateAIResponse } from './providers/aiProviderManager.js';

/**
 * Centralized Vercel Serverless Endpoint for the AI Portfolio Agent.
 * Delegates to AIProviderManager (Groq + Gemini) without exposing any API keys.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message, language = 'en', context = {} } = req.body || {};
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message is required' });
  }

  const systemPrompt = `You are Jaithra Addepalli's personal AI Portfolio Guide.
Developer: Jaithra Addepalli, Python & Full Stack Developer (Hyderabad, India), focused on AI/ML, AI Agent Orchestration, Python Backend, and Full Stack Web Development.
Education: B.Tech in Computer Science & Engineering (2021-2025).
Certifications: Snowflake Cortex AI Agent Development Certification, LeetCode 90+ Problems Solved.
Context: lastSection=${context.lastSection || 'none'}, lastTopic=${context.lastTopic || 'none'}.
Language: Respond in ${language === 'te' ? 'Telugu' : language === 'tinglish' ? 'Tinglish (natural Telugu-English mix)' : 'English'}.
Keep answers concise (2-4 sentences). Never invent experience, projects, or metrics not in the portfolio.`;

  try {
    const result = await generateAIResponse({ message, language, systemPrompt });
    return res.status(200).json(result);
  } catch {
    return res.status(503).json({ error: 'AI providers unavailable' });
  }
}

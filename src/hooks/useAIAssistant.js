import { useState, useRef, useCallback, useEffect } from 'react';
import { SpeechService } from '../services/ai-assistant/speechService';
import { PortfolioActionExecutor } from '../services/ai-assistant/portfolioActionExecutor';
import { routeIntent } from '../services/ai-assistant/intentRouter';

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: 'Hi! I am Jaithra’s AI Portfolio Assistant. Ask me anything in English, Telugu, or Tinglish—or use the mic.',
};

export function useAIAssistant({ onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState('ready'); // ready | listening | processing | speaking | error
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [transcript, setTranscript] = useState('');
  const [language, setLanguage] = useState('en');
  const [error, setError] = useState('');

  const speechRef = useRef(new SpeechService());
  const contextRef = useRef({ preferredLanguage: 'en', lastTopic: null, lastSection: null });
  const executorRef = useRef(new PortfolioActionExecutor({ onNavigate }));

  useEffect(() => {
    executorRef.current = new PortfolioActionExecutor({ onNavigate });
  }, [onNavigate]);

  const handleUserQuery = useCallback(async (rawText) => {
    const text = (rawText || '').trim();
    if (!text) return;

    setError('');
    setStatus('processing');
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text }]);

    const { lang, actions, nextContext, reply } = routeIntent(text, contextRef.current);
    contextRef.current = nextContext;
    setLanguage(lang);

    let finalReply = reply;
    let finalActions = actions;

    // Level 3: If no local action matched, query centralized dual-provider backend
    if (actions.length === 0) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 10000);
        const resp = await fetch('/api/ai-assistant', {
          method: 'POST',
          signal: controller.signal,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: text,
            language: lang,
            context: nextContext,
          }),
        });
        clearTimeout(timer);
        if (resp.ok) {
          const data = await resp.json();
          if (data?.reply) finalReply = data.reply;
          if (data?.intent === 'navigate' && data?.target) {
            finalActions = [{ type: 'navigate', target: data.target }];
          } else if (data?.intent === 'click_element' && data?.target) {
            finalActions = [{ type: 'click_element', query: data.target }];
          } else if (data?.intent === 'resume') {
            finalActions = [{ type: 'resume_open' }];
          } else if (data?.intent && data.intent !== 'answer') {
            finalActions = [{ type: data.intent }];
          }
        }
      } catch {
        // Graceful fallback to local reply
      }
    }

    let externalLink = null;

    if (finalActions.length > 0) {
      const actionResults = await executorRef.current.executeSequence(finalActions);
      const missingResume = actionResults.find((r) => r.reason === 'RESUME_NOT_FOUND');
      if (missingResume) {
        const missingMsg =
          'Resume PDF (public/resume.pdf) is not uploaded yet, so the download could not start.';
        setMessages((prev) => [
          ...prev,
          { id: `a-err-${Date.now()}`, role: 'assistant', text: missingMsg },
        ]);
        setStatus('speaking');
        speechRef.current.speak(missingMsg, lang);
        setStatus('ready');
        return;
      }
      const blockedPopup = actionResults.find((r) => r.blocked && r.url);
      if (blockedPopup) {
        externalLink = { url: blockedPopup.url, label: blockedPopup.label };
        finalReply = `Browser blocked the automatic popup for ${blockedPopup.label}. Click the button below to open it.`;
      }
      const failedClick = actionResults.find((r) => r.type === 'click_element' && !r.ok);
      if (failedClick) {
        finalReply = 'I could not find that visible button on the current screen.';
      }
    }

    setMessages((prev) => [
      ...prev,
      { id: `a-${Date.now()}`, role: 'assistant', text: finalReply, link: externalLink },
    ]);

    setStatus('speaking');
    speechRef.current.speak(finalReply, lang);
    setStatus('ready');
  }, []);

  const startListening = useCallback(() => {
    if (!SpeechService.isRecognitionSupported()) {
      setError('Speech recognition is not supported in this browser. Please type your question below.');
      return;
    }

    setError('');
    setTranscript('');
    setStatus('listening');
    speechRef.current.stopSpeaking();

    const recLang =
      language === 'te' || contextRef.current.preferredLanguage === 'te'
        ? 'te-IN'
        : 'en-IN';
    let finalCaptured = '';
    let latestTranscript = '';

    speechRef.current.startListening({
      lang: recLang,
      onResult: (text, isFinal) => {
        latestTranscript = text;
        setTranscript(text);
        if (isFinal) {
          finalCaptured = text;
        }
      },
      onError: (errCode) => {
        if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
          setError('Microphone permission denied. You can still type below.');
        } else if (errCode !== 'no-speech' && errCode !== 'aborted') {
          setError('Could not hear clearly. Please try again or type below.');
        }
        setStatus('ready');
      },
      onEnd: () => {
        setStatus('ready');
        const toSend = finalCaptured || latestTranscript;
        if (toSend) {
          setTranscript('');
          handleUserQuery(toSend);
        }
      },
    });
  }, [handleUserQuery, language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => {
      const next = prev === 'te' ? 'en' : 'te';
      contextRef.current = { ...contextRef.current, preferredLanguage: next };
      return next;
    });
  }, []);

  const stopListening = useCallback(() => {
    speechRef.current.stopListening();
    speechRef.current.stopSpeaking();
    setStatus('ready');
  }, []);

  const clearConversation = useCallback(() => {
    speechRef.current.stopSpeaking();
    contextRef.current = { preferredLanguage: 'en', lastTopic: null, lastSection: null };
    setMessages([INITIAL_MESSAGE]);
    setTranscript('');
    setLanguage('en');
    setError('');
  }, []);

  useEffect(() => {
    return () => {
      speechRef.current.stopListening();
      speechRef.current.stopSpeaking();
    };
  }, []);

  return {
    isOpen,
    setIsOpen,
    status,
    messages,
    transcript,
    language,
    error,
    isSpeechSupported: SpeechService.isRecognitionSupported(),
    sendMessage: handleUserQuery,
    startListening,
    stopListening,
    clearConversation,
    toggleLanguage,
  };
}

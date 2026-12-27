import { useState, useRef, useEffect } from 'react';
import { FaMicrophone, FaStop, FaPaperPlane, FaTimes, FaTrash, FaRobot } from 'react-icons/fa';

export default function AIAssistantWidget({
  isOpen,
  onToggle,
  status,
  messages,
  transcript,
  language,
  error,
  isSpeechSupported,
  onSendMessage,
  onStartListening,
  onStopListening,
  onClear,
  onToggleLanguage,
}) {
  const [input, setInput] = useState('');
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, transcript, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  const handleToggle = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 640 && isSpeechSupported) {
      if (status === 'listening') {
        onStopListening();
      } else {
        onStartListening();
      }
      return;
    }
    onToggle();
  };

  return (
    <>
      {/* Floating AI Assistant Toggle Button (Above Air Gestures on Bottom-Left) */}
      <button
        type="button"
        onClick={handleToggle}
        aria-label="Toggle AI Portfolio Assistant"
        aria-expanded={isOpen}
        className={`fixed bottom-[max(3.75rem,calc(env(safe-area-inset-bottom)+2.75rem))] left-[max(1rem,env(safe-area-inset-left))] z-40 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 border backdrop-blur-md shadow-capsule focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
          isOpen || status === 'listening'
            ? 'bg-accent text-white border-accent-light/40 hover:bg-accent-hover'
            : 'bg-bg-glass text-text-primary border-surface-border hover:border-surface-borderHover hover:bg-white'
        }`}
      >
        <FaRobot className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">AI Guide</span>
      </button>

      {/* Expandable Assistant Panel (Desktop only; mobile uses direct voice toggle) */}
      {isOpen && (
        <aside
          aria-label="AI Portfolio Assistant"
          className="hidden sm:flex fixed bottom-[max(6.75rem,calc(env(safe-area-inset-bottom)+5.75rem))] left-[max(1rem,env(safe-area-inset-left))] z-40 w-[min(360px,calc(100vw-2rem))] max-h-[min(68dvh,440px)] rounded-2xl bg-bg-glass backdrop-blur-xl border border-surface-border shadow-capsule p-3.5 text-text-primary flex-col gap-2"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-display font-semibold">AI Portfolio Guide</span>
              <button
                type="button"
                onClick={onToggleLanguage}
                title="Switch speech language (English / Telugu)"
                className="rounded-md bg-accent/10 hover:bg-accent/20 text-accent px-1.5 py-0.5 text-[10px] font-mono uppercase transition-colors"
              >
                {language}
              </button>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onClear}
                title="Clear conversation"
                aria-label="Clear conversation"
                className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-secondary"
              >
                <FaTrash className="w-3 h-3" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onToggle}
                aria-label="Close AI Assistant"
                className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-secondary"
              >
                <FaTimes className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="max-h-32 sm:max-h-56 overflow-y-auto space-y-2 pr-1 text-xs"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`rounded-xl px-3 py-2 leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-accent text-white ml-6'
                    : 'bg-bg-secondary/90 text-text-primary mr-6 border border-surface-border'
                }`}
              >
                {m.text}
                {m.link && (
                  <div className="mt-2">
                    <a
                      href={m.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-accent text-white px-2.5 py-1 text-[11px] font-medium hover:bg-accent-hover transition-colors"
                    >
                      Open {m.link.label} ↗
                    </a>
                  </div>
                )}
              </div>
            ))}
            {transcript && (
              <div className="rounded-xl px-3 py-1.5 bg-accent/10 text-accent text-[11px] italic ml-6">
                Listening: “{transcript}”
              </div>
            )}
          </div>

          {error && (
            <p role="alert" className="text-[11px] text-red-600 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5">
              {error}
            </p>
          )}

          {/* Input + Mic Controls */}
          <form onSubmit={handleSubmit} className="flex items-center gap-1.5 pt-1 border-t border-surface-border">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask in English, Telugu, or Tinglish..."
              className="flex-1 rounded-xl bg-white/80 border border-surface-border px-2.5 py-1.5 text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
            />
            {isSpeechSupported && (
              <button
                type="button"
                onClick={status === 'listening' ? onStopListening : onStartListening}
                aria-label={status === 'listening' ? 'Stop listening' : 'Start voice input'}
                className={`p-2 rounded-xl border transition-colors ${
                  status === 'listening'
                    ? 'bg-red-500 text-white border-red-600 animate-pulse'
                    : 'bg-bg-secondary hover:bg-white text-text-primary border-surface-border'
                }`}
              >
                {status === 'listening' ? (
                  <FaStop className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <FaMicrophone className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            )}
            <button
              type="submit"
              aria-label="Send message"
              className="p-2 rounded-xl bg-accent hover:bg-accent-hover text-white transition-colors"
            >
              <FaPaperPlane className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}

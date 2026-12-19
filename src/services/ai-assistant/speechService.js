/**
 * Browser SpeechRecognition & SpeechSynthesis wrapper.
 * Handles unsupported browsers, permission errors, and overlapping speech safely.
 */
export class SpeechService {
  constructor() {
    this.recognition = null;
  }

  static isRecognitionSupported() {
    return (
      typeof window !== 'undefined' &&
      Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
    );
  }

  static isSynthesisSupported() {
    return typeof window !== 'undefined' && Boolean(window.speechSynthesis);
  }

  startListening({ lang = 'en-IN', onResult, onError, onEnd }) {
    if (!SpeechService.isRecognitionSupported()) {
      onError?.('UNSUPPORTED_SPEECH');
      return;
    }

    this.stopListening();

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = lang;
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      let transcript = '';
      let isFinal = false;
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
        if (event.results[i].isFinal) isFinal = true;
      }
      onResult?.(transcript.trim(), isFinal);
    };

    recognition.onerror = (event) => {
      onError?.(event.error || 'SPEECH_ERROR');
    };

    recognition.onend = () => {
      this.recognition = null;
      onEnd?.();
    };

    this.recognition = recognition;
    recognition.start();
  }

  stopListening() {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {
        // Ignore stop errors
      }
      this.recognition = null;
    }
  }

  speak(text, lang = 'en') {
    if (!SpeechService.isSynthesisSupported() || !text) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'te' ? 'te-IN' : 'en-IN';
    utterance.rate = 1.02;
    window.speechSynthesis.speak(utterance);
  }

  stopSpeaking() {
    if (SpeechService.isSynthesisSupported()) {
      window.speechSynthesis.cancel();
    }
  }
}

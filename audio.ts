/**
 * Utility functions for Speech Synthesis (TTS) and Speech Recognition (STT).
 */

const getSpanishVoice = (): SpeechSynthesisVoice | null => {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  // Look for a pure Spanish voice (es-ES is preferred, then generic es)
  const esESVoice = voices.find(voice => voice.lang === 'es-ES');
  if (esESVoice) return esESVoice;
  const esVoice = voices.find(voice => voice.lang.startsWith('es'));
  return esVoice || null;
};

// Warmup speechSynthesis in browsers
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }
}

/**
 * Play Spanish text via the browser's speechSynthesis engine.
 */
export const speakSpanish = (text: string, rate: number = 0.9): Promise<void> => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve();
      return;
    }

    try {
      window.speechSynthesis.cancel(); // Abort previous speaking activities

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = rate; // Slightly slower than 1.0 is great for learners

      const voice = getSpanishVoice();
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error('SpeechSynthesis error:', e);
      resolve();
    }
  });
};

/**
 * Wrapper for Speech Recognition API across WebKit and gecko standard browsers.
 */
export interface SpeechRecognitionResult {
  transcript: string;
  confidence: number;
}

export function getSpeechRecognition(): any {
  if (typeof window === 'undefined') return null;
  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  return SpeechRecognition ? new SpeechRecognition() : null;
}

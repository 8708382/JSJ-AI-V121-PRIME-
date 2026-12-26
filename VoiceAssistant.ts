export class VoiceAssistant {
  speak(text: string, lang: 'hi' | 'en', pitch: number, rate: number): Promise<boolean> {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !window.speechSynthesis) {
        resolve(false);
        return;
      }
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/[^\w\s\d\u0900-\u097F\.,!\?]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-US';
      utterance.pitch = pitch;
      utterance.rate = rate;

      const voices = window.speechSynthesis.getVoices();
      const bestVoice = voices.find(v => v.lang.startsWith(utterance.lang) && v.name.toLowerCase().includes('google'));
      if (bestVoice) {
        utterance.voice = bestVoice;
      }

      utterance.onend = () => resolve(true);
      utterance.onerror = () => resolve(false);
      window.speechSynthesis.speak(utterance);
    });
  }
}

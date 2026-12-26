export class TextToSpeechService {
  private synth: SpeechSynthesis | null = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      this.synth = window.speechSynthesis;
    }
  }

  public speak(text: string, lang: "en-US" | "hi-IN" = "en-US", onStart?: () => void, onEnd?: () => void) {
    if (!this.synth) {
      console.warn("SpeechSynthesis is not supported on this browser.");
      if (onStart) onStart();
      setTimeout(() => { if (onEnd) onEnd(); }, 3000); // Simulate speech end
      return;
    }

    // Cancel existing speak cues
    this.synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Select correct speaker matches
    const voices = this.synth.getVoices();
    let voice = voices.find(v => v.lang.startsWith(lang === "hi-IN" ? "hi" : "en"));
    
    if (voice) {
      utterance.voice = voice;
    }
    
    utterance.lang = lang === "hi-IN" ? "hi-IN" : "en-US";
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      if (onStart) onStart();
    };

    utterance.onend = () => {
      if (onEnd) onEnd();
    };

    utterance.onerror = (e) => {
      console.error("SpeechSynthesisUtterance error:", e);
      if (onEnd) onEnd();
    };

    this.activeUtterance = utterance;
    this.synth.speak(utterance);
  }

  public cancel() {
    if (this.synth) {
      this.synth.cancel();
    }
  }
}

export class VoiceEngine {
  private static synth = typeof window !== "undefined" ? window.speechSynthesis : null;
  private static recognition: any = null;

  static initSpeechRecognition(onResult: (text: string) => void, onError: (err: any) => void): any {
    if (typeof window === "undefined") return null;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn("Speech recognition is not supported in this browser.");
      return null;
    }

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    
    // Auto adapt language context (Hindi + English combination)
    rec.lang = "hi-IN";

    rec.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      onResult(text);
    };

    rec.onerror = (event: any) => {
      onError(event.error);
    };

    this.recognition = rec;
    return rec;
  }

  static startListening(): void {
    if (this.recognition) {
      try {
        this.recognition.start();
      } catch (e) {
        console.warn("VoiceEngine: Recognition already active or could not start", e);
      }
    }
  }

  static stopListening(): void {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {
        console.warn("VoiceEngine: Recognition could not be stopped.", e);
      }
    }
  }

  /**
   * High-fidelity smart pronunciation synthesis supporting English, Hindi (warm standard text), and Urdu.
   * Upgraded with JSJ Signature Voice: Natural Indian Female AI Assistant profile.
   */
  static speak(text: string, voiceSettings: { language: 'en' | 'hi' | 'ur', rate?: number, pitch?: number }): void {
    if (!this.synth) return;

    this.synth.cancel(); // Stop any pending speech

    const cleanText = this.sanitizeMarkdown(text);
    const speech = new SpeechSynthesisUtterance(cleanText);
    
    // Multi-Language Support
    if (voiceSettings.language === 'hi') {
      speech.lang = 'hi-IN';
    } else if (voiceSettings.language === 'ur') {
      speech.lang = 'ur-PK'; // Urdu language representation
    } else {
      speech.lang = 'en-US';
    }

    // JSJ Signature Female Voice tuning: natural clear pitch & conversational rate
    speech.rate = voiceSettings.rate ?? 0.98;
    speech.pitch = voiceSettings.pitch ?? 1.00;

    // Search and set specific native voice if available in the system (prefer Indian female & natural)
    const voices = this.synth.getVoices();
    const matchedVoice = voices.find(v => 
      v.lang.startsWith(speech.lang) && 
      (v.name.toLowerCase().includes("swara") || v.name.toLowerCase().includes("neerja") || v.name.toLowerCase().includes("heera") || v.name.toLowerCase().includes("kalpana") || v.name.toLowerCase().includes("natural") || v.name.toLowerCase().includes("google"))
    ) || voices.find(v => v.lang.startsWith(speech.lang));
    if (matchedVoice) {
      speech.voice = matchedVoice;
    }

    this.synth.speak(speech);
  }

  static stopSpeaking(): void {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  private static sanitizeMarkdown(text: string): string {
    // Strips out asterisk signs, links, code blocks so the robotic readers pronounce cleanly
    return text
      .replace(/\*\*|__/g, "")           // Bold
      .replace(/\*|_/g, "")             // Italic
      .replace(/`[^`]+`/g, "")          // Code inline
      .replace(/```[\s\S]*?```/g, "")    // Code blocks
      .replace(/\[([^\]]+)\]\([^\)]+\)/g, "$1") // Links
      .replace(/#+\s+/g, "")            // Headers
      .substring(0, 350);               // Truncate length for reasonable conversational voice replies
  }

  /**
   * Generates sound visualizer heights dynamics mock-up
   */
  static generateWaveformBars(count: number = 32, speakActive: boolean = false): number[] {
    const bars: number[] = [];
    for (let i = 0; i < count; i++) {
      if (speakActive) {
        bars.push(Math.round(20 + Math.random() * 80)); // scale from 20 to 100
      } else {
        bars.push(3 + Math.round(Math.random() * 8)); // idle ambient micro-pulse
      }
    }
    return bars;
  }
}

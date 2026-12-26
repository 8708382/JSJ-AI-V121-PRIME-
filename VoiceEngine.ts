import { eventBus } from "./EventBus";

export type VoiceLanguage = "hi-IN" | "en-US" | "en-IN";

export interface VoiceEngineConfig {
  language: VoiceLanguage;
  continuous: boolean;
  rate: number;
  pitch: number;
  wakeWordEnabled: boolean;
}

export class VoiceEngine {
  private static instance: VoiceEngine;
  private recognition: any = null;
  private isListening: boolean = false;
  private isSpeaking: boolean = false;
  private config: VoiceEngineConfig = {
    language: "en-IN",
    continuous: false,
    rate: 1.0,
    pitch: 1.0,
    wakeWordEnabled: false
  };

  private constructor() {
    this.initRecognition();
  }

  public static getInstance(): VoiceEngine {
    if (!VoiceEngine.instance) {
      VoiceEngine.instance = new VoiceEngine();
    }
    return VoiceEngine.instance;
  }

  private initRecognition() {
    if (typeof window === "undefined") return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = this.config.continuous;
      this.recognition.interimResults = true;
      this.recognition.lang = this.config.language;
    }
  }

  public isSupported(): boolean {
    if (typeof window === "undefined") return false;
    return Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
  }

  public isTtsSupported(): boolean {
    if (typeof window === "undefined") return false;
    return "speechSynthesis" in window;
  }

  /**
   * Starts listening with event callbacks
   */
  public startListening(
    onResult: (text: string, isFinal: boolean) => void,
    onError?: (error: string) => void
  ): boolean {
    if (!this.recognition) {
      this.initRecognition();
    }
    if (!this.recognition) {
      onError?.("SpeechRecognition not supported in this browser.");
      return false;
    }

    if (this.isListening) {
      this.stopListening();
    }

    // Stop speaking if currently in progress (Interrupt support)
    this.interrupt();

    this.recognition.lang = this.config.language;
    this.recognition.continuous = this.config.continuous;

    this.recognition.onstart = () => {
      this.isListening = true;
      eventBus.emit("VOICE_STARTED", { language: this.config.language });
    };

    this.recognition.onresult = (event: any) => {
      let interim = "";
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interim += event.results[i][0].transcript;
        }
      }

      const activeText = finalTranscript || interim;

      // Wake-word checking: "Hey JSJ"
      if (this.config.wakeWordEnabled && activeText.toLowerCase().includes("hey jsj")) {
        console.log("[VoiceEngine] Wake phrase 'Hey JSJ' detected in active audio stream.");
      }

      if (finalTranscript) {
        onResult(finalTranscript.trim(), true);
      } else if (interim) {
        onResult(interim.trim(), false);
      }
    };

    this.recognition.onerror = (event: any) => {
      this.isListening = false;
      eventBus.emit("VOICE_STOPPED", { error: event.error });
      onError?.(event.error || "Speech recognition error");
    };

    this.recognition.onend = () => {
      this.isListening = false;
      eventBus.emit("VOICE_STOPPED", { reason: "ended" });
    };

    try {
      this.recognition.start();
      return true;
    } catch (e: any) {
      onError?.(e?.message || "Failed to start microphone");
      return false;
    }
  }

  public stopListening(): void {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch {}
      this.isListening = false;
      eventBus.emit("VOICE_STOPPED", { reason: "stopped_by_user" });
    }
  }

  /**
   * Text-to-Speech Output
   */
  public speak(text: string, onDone?: () => void): void {
    if (!this.isTtsSupported()) {
      onDone?.();
      return;
    }

    this.interrupt();

    // Clean markdown and formatting tags before speaking
    const cleanText = text
      .replace(/```[\s\S]*?```/g, "Code block omitted.")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_#~]/g, "")
      .trim();

    if (!cleanText) {
      onDone?.();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = this.config.language;
    utterance.rate = this.config.rate;
    utterance.pitch = this.config.pitch;

    // Pick a natural voice if available
    const voices = window.speechSynthesis.getVoices();
    const langCode = this.config.language.slice(0, 2);
    const matchingVoice = voices.find(v => v.lang.startsWith(langCode) || v.lang.startsWith("en"));
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    utterance.onstart = () => {
      this.isSpeaking = true;
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      onDone?.();
    };

    utterance.onerror = () => {
      this.isSpeaking = false;
      onDone?.();
    };

    window.speechSynthesis.speak(utterance);
  }

  /**
   * Interrupts both microphone and active speech playback
   */
  public interrupt(): void {
    if (this.isTtsSupported() && window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
  }

  public setLanguage(lang: VoiceLanguage): void {
    this.config.language = lang;
    if (this.recognition) {
      this.recognition.lang = lang;
    }
  }

  public setContinuous(continuous: boolean): void {
    this.config.continuous = continuous;
    if (this.recognition) {
      this.recognition.continuous = continuous;
    }
  }

  public setWakeWordEnabled(enabled: boolean): void {
    this.config.wakeWordEnabled = enabled;
  }

  public getStatus(): { isListening: boolean; isSpeaking: boolean; config: VoiceEngineConfig } {
    return {
      isListening: this.isListening,
      isSpeaking: this.isSpeaking,
      config: { ...this.config }
    };
  }
}

export const voiceEngine = VoiceEngine.getInstance();

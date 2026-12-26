/**
 * JSJ AI V21.1.2 — Full-Duplex Voice Conversation Engine
 * 
 * UPGRADED: Natural Indian Female AI Assistant Voice
 * - Personality: Smart, cute but mature, warm, friendly, intelligent, calm, soft & pleasant.
 *   "A smart Indian female personal AI assistant sitting beside the user and naturally talking to them."
 * - Conversational Delivery:
 *   - Natural conversational phrasing in Hindi, Hinglish, and English
 *   - Feminine grammatical forms: "main check kar rahi hoon", "samajh gayi", "verify nahi kar payi"
 *   - Micro-pauses and clause-aware breathing (120ms - 200ms)
 *   - Anti-repetition filter: prevents saying "Sohil Sir" in every sentence
 *   - Code block & table conversational summarization (never recites raw syntax)
 * - Intelligent Female Voice Selector:
 *   - Priority 1: Indian female neural/natural voice (Microsoft Swara, Neerja, Heera, Google हिन्दी female)
 *   - Priority 2: hi-IN female natural voice
 *   - Priority 3: en-IN female natural voice
 *   - Priority 4: Bilingual-capable female voice
 *   - Priority 5: Browser/device natural female voice (Jenny, Samantha, Karen, Google UK/US Female)
 *   - Priority 6: Safe native Android female TTS fallback
 * - Adaptive Prosody States:
 *   - NORMAL: Pitch 1.00 (0.95–1.02), Rate 0.98 (0.96–1.02)
 *   - FRIENDLY: Pitch 1.02 (0.98–1.05), Rate 1.00 (0.97–1.03)
 *   - PROCESSING: Pitch 0.98 (0.96–1.01), Rate 1.02 (1.00–1.05)
 *   - SUCCESS: Pitch 1.01 (0.98–1.04), Rate 1.00 (0.98–1.02)
 *   - WARNING: Pitch 0.95 (0.93–0.98), Rate 0.94 (0.92–0.98)
 *   - ERROR: Pitch 0.96 (0.94–0.99), Rate 0.96 (0.94–0.99)
 *   - EMERGENCY: Pitch 0.98 (0.96–1.00), Rate 1.06 (1.03–1.10)
 * - Full-Duplex Barge-In: <150ms interruption when user speaks during playback
 * - Zero-Bypass Emergency Kill-Switch & Permission Safety preserved
 */

import { ContextualFollowUpResolver } from "./ContextualFollowUpResolver";
import { SovereignSecurityGate } from "./SovereignSecurityGate";
import { processV121ChatMessage } from "../services/v121ChatEngine";
import { JSJNaturalConversationEngine } from "./JSJNaturalConversationEngine";

export type VoiceState = 
  | "IDLE" 
  | "LISTENING" 
  | "PROCESSING" 
  | "SPEAKING" 
  | "INTERRUPTED" 
  | "STOPPED" 
  | "ERROR";

export type DetectedVoiceLanguage = "hi" | "en" | "hinglish";

export type VoiceDeliveryState = 
  | "NORMAL" 
  | "FRIENDLY"
  | "THINKING"
  | "PROCESSING" 
  | "SUCCESS" 
  | "WARNING" 
  | "ERROR" 
  | "EMERGENCY";

export interface JSJSignatureDeliveryProfile {
  state: VoiceDeliveryState;
  pitch: number;          // Adaptive natural pitch (0.93 - 1.05)
  rate: number;           // Conversational tempo (0.92 - 1.08)
  pauseAfterMs: number;   // Clause micro-pause (80 - 200ms)
  volume: number;         // Consistent loudness (0.95 - 1.0)
  toneDescriptor: string; // Tone characterization
}

/**
 * JSJ Signature Female Voice Delivery Profiles for Distinct Cognitive States
 * Calibrated for Warm, Cute-but-Mature Indian Female AI Voice
 */
export const JSJ_SIGNATURE_PROFILES: Record<VoiceDeliveryState, JSJSignatureDeliveryProfile> = {
  NORMAL: {
    state: "NORMAL",
    pitch: 1.00, // Range ≈ 0.97–1.02 (warm, clear, natural conversational)
    rate: 0.98,  // Range ≈ 0.96–1.02 (relaxed cadence)
    pauseAfterMs: 150,
    volume: 1.0,
    toneDescriptor: "Warm, soft, intelligent, and natural conversational"
  },
  FRIENDLY: {
    state: "FRIENDLY",
    pitch: 1.02, // Range ≈ 0.99–1.04 (delightful, cute-but-mature warmth)
    rate: 1.00,  // Range ≈ 0.97–1.03
    pauseAfterMs: 140,
    volume: 1.0,
    toneDescriptor: "Warm, friendly, pleasant, and charmingly helpful"
  },
  THINKING: {
    state: "THINKING",
    pitch: 0.98, // Range ≈ 0.96–1.00
    rate: 0.96,  // Range ≈ 0.94–0.99 (brief, thoughtful reflection)
    pauseAfterMs: 140,
    volume: 0.96,
    toneDescriptor: "Brief, focused, and thoughtful ('Ek second… main check kar rahi hoon')"
  },
  PROCESSING: {
    state: "PROCESSING",
    pitch: 0.98, // Range ≈ 0.96–1.00
    rate: 0.98,  // Range ≈ 0.94–1.02
    pauseAfterMs: 120,
    volume: 0.96,
    toneDescriptor: "Brief, focused, and reassuring ('Haan, ek second…')"
  },
  SUCCESS: {
    state: "SUCCESS",
    pitch: 1.01, // Range ≈ 0.99–1.03
    rate: 1.00,  // Range ≈ 0.98–1.02 (confident, pleased accomplishment)
    pauseAfterMs: 150,
    volume: 1.0,
    toneDescriptor: "Confident, pleased, and accomplished ('Ho gaya, Sir.')"
  },
  WARNING: {
    state: "WARNING",
    pitch: 0.95, // Range ≈ 0.94–0.98 (serious, measured, calm)
    rate: 0.95,  // Range ≈ 0.93–0.98
    pauseAfterMs: 200,
    volume: 1.0,
    toneDescriptor: "Serious, clear, and measured ('Is action ke liye confirmation chahiye')"
  },
  ERROR: {
    state: "ERROR",
    pitch: 0.96, // Range ≈ 0.95–0.99 (calm, transparent, honest)
    rate: 0.96,  // Range ≈ 0.94–0.99
    pauseAfterMs: 190,
    volume: 0.98,
    toneDescriptor: "Calm, transparent, and honest ('Provider response nahi de raha')"
  },
  EMERGENCY: {
    state: "EMERGENCY",
    pitch: 0.98, // Range ≈ 0.96–1.00
    rate: 1.06,  // Range ≈ 1.03–1.08 (urgent, very clear without shouting)
    pauseAfterMs: 80,
    volume: 1.0,
    toneDescriptor: "Very clear, direct, and urgent without shouting ('Emergency stop engaged')"
  }
};

export type TTSDiagnosticEvent =
  | "TTS_REQUESTED"
  | "TTS_SANITIZED"
  | "TTS_ENGINE_SELECTED"
  | "TTS_VOICE_SELECTED"
  | "TTS_SPEAK_CALLED"
  | "TTS_ONSTART"
  | "TTS_ONEND"
  | "TTS_ONERROR";

export interface TTSDiagnosticRecord {
  event: TTSDiagnosticEvent;
  timestamp: number;
  details?: string;
}

export interface VoiceDiagnostics {
  selectedVoice: string;
  voiceGender: "Female" | "Male" | "Neutral";
  voiceLocale: string;
  voiceEngine: string;
  pitch: number;
  rate: number;
  currentState: VoiceState;
  deliveryState: VoiceDeliveryState;
  ttsStatus: "READY" | "SPEAKING" | "STOPPED" | "ERROR" | "UNAVAILABLE";
  sttStatus: "READY" | "LISTENING" | "PROCESSING" | "STOPPED" | "UNAVAILABLE";
  bargeInStatus: "READY" | "INTERRUPTED" | "ACTIVE";
  fallbackStatus: "ON" | "OFF" | "ENGAGED";
  isNaturalVoice: boolean;
  detectedLanguage: DetectedVoiceLanguage;
  languageDisplay: "Hindi" | "English" | "Hinglish";
  voiceAvailability: "OPTIMAL" | "FALLBACK" | "MINIMAL";
}

export interface VoiceEngineEventCallbacks {
  onStateChange?: (state: VoiceState) => void;
  onDeliveryStateChange?: (deliveryState: VoiceDeliveryState, profile: JSJSignatureDeliveryProfile) => void;
  onTranscript?: (transcript: string, isFinal: boolean) => void;
  onResponse?: (reply: string, spokenText: string) => void;
  onError?: (errorType: string, message: string) => void;
  onWaveform?: (bars: number[]) => void;
  onLanguageDetected?: (lang: DetectedVoiceLanguage) => void;
  onDiagnosticsUpdate?: (diag: VoiceDiagnostics) => void;
}

export interface VoiceEngineConfig {
  autoRestartListening?: boolean;
  rate?: number;
  pitch?: number;
  volume?: number;
  userName?: string;
  preferredLanguage?: "auto" | "hi" | "en" | "hinglish";
  deliveryState?: VoiceDeliveryState;
  enableBreathingPauses?: boolean;
  signatureVoiceMode?: boolean; // Enables the signature female AI voice tuning
}

export class VoiceConversationEngine {
  private static instance: VoiceConversationEngine;

  private state: VoiceState = "IDLE";
  private deliveryState: VoiceDeliveryState = "NORMAL";
  private recognition: any = null;
  private synth: SpeechSynthesis | null = null;
  private activeUtteranceQueue: SpeechSynthesisUtterance[] = [];
  
  private callbacks: VoiceEngineEventCallbacks = {};
  private config: VoiceEngineConfig = {
    autoRestartListening: true,
    rate: 0.98,
    pitch: 1.00,
    volume: 1.0,
    userName: "Sohil",
    preferredLanguage: "auto",
    deliveryState: "NORMAL",
    enableBreathingPauses: true,
    signatureVoiceMode: true
  };

  private waveformInterval: any = null;
  private chromeKeepAliveTimer: any = null;
  private isSpeakingActive: boolean = false;
  private isListeningActive: boolean = false;
  private isDestroyed: boolean = false;
  private lastSpokenText: string = "";
  private lastTranscribedText: string = "";
  private activeVoiceInfo: { voiceName: string; langCode: string; isNatural: boolean; isFallback: boolean } = {
    voiceName: "System Default Female",
    langCode: "hi-IN",
    isNatural: true,
    isFallback: false
  };

  private availableVoices: SpeechSynthesisVoice[] = [];
  private voicesLoaded: boolean = false;
  private ttsDiagnostics: TTSDiagnosticRecord[] = [];

  private contextualResolver = ContextualFollowUpResolver.getInstance();
  private securityGate = SovereignSecurityGate.getInstance();

  private constructor() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      this.synth = window.speechSynthesis;
      this.initVoices();
    }
  }

  public static getInstance(): VoiceConversationEngine {
    if (!VoiceConversationEngine.instance) {
      VoiceConversationEngine.instance = new VoiceConversationEngine();
    }
    return VoiceConversationEngine.instance;
  }

  /**
   * Initializes browser voices asynchronously and listens for changes
   */
  private initVoices(): void {
    if (!this.synth) return;
    const loadVoices = () => {
      if (this.synth) {
        this.availableVoices = this.synth.getVoices();
        this.voicesLoaded = this.availableVoices.length > 0;
        this.selectBestFemaleVoice(this.config.preferredLanguage === "hi" ? "hi" : "hinglish");
      }
    };

    loadVoices();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = () => {
        loadVoices();
      };
    }
  }

  /**
   * Records internal diagnostic telemetry (hidden during normal conversation)
   */
  public recordTelemetry(event: TTSDiagnosticEvent, details?: string): void {
    this.ttsDiagnostics.push({
      event,
      timestamp: Date.now(),
      details
    });
    if (this.ttsDiagnostics.length > 60) {
      this.ttsDiagnostics.shift();
    }
  }

  public getTTSDiagnostics(): TTSDiagnosticRecord[] {
    return [...this.ttsDiagnostics];
  }

  public clearTTSDiagnostics(): void {
    this.ttsDiagnostics = [];
  }

  /**
   * Returns active JSJ Signature Delivery Profile
   */
  public getDeliveryProfile(state?: VoiceDeliveryState): JSJSignatureDeliveryProfile {
    const targetState = state || this.deliveryState || "NORMAL";
    return JSJ_SIGNATURE_PROFILES[targetState] || JSJ_SIGNATURE_PROFILES.NORMAL;
  }

  public selectProsodyProfile(state: VoiceDeliveryState): JSJSignatureDeliveryProfile {
    return this.getDeliveryProfile(state);
  }

  public setDeliveryState(state: VoiceDeliveryState): void {
    this.deliveryState = state;
    const profile = this.getDeliveryProfile(state);
    if (this.callbacks.onDeliveryStateChange) {
      this.callbacks.onDeliveryStateChange(state, profile);
    }
    this.notifyDiagnostics();
  }

  public getDeliveryState(): VoiceDeliveryState {
    return this.deliveryState;
  }

  /**
   * Unlocks speech synthesis audio context upon user gesture.
   */
  public unlockAudioContext(): void {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      const silent = new SpeechSynthesisUtterance(" ");
      silent.volume = 0.01;
      silent.rate = 10;
      window.speechSynthesis.speak(silent);
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      this.recordTelemetry("TTS_SPEAK_CALLED", "Audio context unlocked via user interaction");
    } catch (e: any) {
      console.warn("[VoiceEngine] Audio context unlock error:", e);
    }
  }

  /**
   * JSJ Signature Indian Female Voice Selector:
   * Selects the highest quality natural Indian female neural voice available on the device.
   * Priority:
   * 1. Indian female neural/natural voice (Swara, Neerja, Heera, Google हिन्दी female)
   * 2. hi-IN female natural voice
   * 3. en-IN female natural voice
   * 4. Bilingual-capable female voice
   * 5. Browser/device natural female voice (Jenny, Samantha, Karen, Google UK/US Female)
   * 6. Safe native Android female TTS fallback
   */
  public selectBestFemaleVoice(targetLang: DetectedVoiceLanguage): { 
    voice: SpeechSynthesisVoice | null; 
    langCode: string; 
    voiceName: string;
    isNatural: boolean;
    isFallback: boolean;
  } {
    const defaultLangCode = targetLang === "hi" ? "hi-IN" : targetLang === "hinglish" ? "en-IN" : "en-US";
    if (!this.synth) {
      const info = { voice: null, langCode: defaultLangCode, voiceName: "System Default", isNatural: false, isFallback: true };
      this.activeVoiceInfo = info;
      return info;
    }
    
    const voices = this.availableVoices.length > 0 ? this.availableVoices : this.synth.getVoices();

    // Voice scoring table for natural Indian female AI assistant qualities
    const scoreVoice = (v: SpeechSynthesisVoice, lang: DetectedVoiceLanguage): { score: number; isFemale: boolean; isIndian: boolean; isNatural: boolean } => {
      let score = 0;
      const name = v.name.toLowerCase();
      const voiceLang = v.lang.toLowerCase().replace("_", "-");

      const isIndian = voiceLang.includes("in") || voiceLang.startsWith("hi") || name.includes("india") || name.includes("hindi");
      const isNatural = name.includes("natural") || name.includes("neural") || name.includes("online") || name.includes("google");

      // 1. Female signature detection (Swara, Neerja, Heera, Kalpana, Ananya, Jenny, Samantha, Karen, etc.)
      const femaleKeywords = [
        "swara", "neerja", "heera", "kalpana", "ananya", "priya", "kavya", "sita",
        "jenny", "samantha", "karen", "victoria", "zira", "female", "woman", "girl",
        "hif", "enc", "ene", "aria", "sonia", "aditi", "shruti"
      ];
      const isExplicitFemale = femaleKeywords.some(f => name.includes(f));

      // 2. Penalize male voices strongly
      const maleKeywords = [
        "madhur", "prabhat", "ravi", "ryan", "guy", "daniel", "rishi", "alex",
        "christopher", "george", "male", "man", "oliver", "arthur", "hie", "end"
      ];
      const isMale = maleKeywords.some(m => name.includes(m));
      if (isMale) {
        score -= 100;
      }

      // Female bonus
      if (isExplicitFemale) {
        score += 50;
      }

      // Priority 1 & 2: Indian female neural / natural voice
      if (isIndian && isExplicitFemale) {
        score += 60;
        // Top-tier Indian female neural voice names
        if (name.includes("swara") || name.includes("neerja") || name.includes("heera")) {
          score += 40;
        }
      }

      // Language relevance
      if (lang === "hi") {
        if (voiceLang.startsWith("hi")) score += 45;
        else if (voiceLang.startsWith("en-in")) score += 30;
      } else if (lang === "hinglish") {
        if (voiceLang.startsWith("en-in") || voiceLang.startsWith("hi")) score += 45;
        else if (voiceLang.startsWith("en")) score += 20;
      } else {
        if (voiceLang.startsWith("en-in") || voiceLang.startsWith("en-us") || voiceLang.startsWith("en-gb")) score += 35;
      }

      // Neural / Natural quality bonus
      if (isNatural) score += 30;

      return { score, isFemale: isExplicitFemale, isIndian, isNatural };
    };

    if (voices.length > 0) {
      const scored = voices.map(v => ({ voice: v, meta: scoreVoice(v, targetLang) }));
      scored.sort((a, b) => b.meta.score - a.meta.score);
      const top = scored[0];
      
      const isFallback = !top.meta.isFemale || !top.meta.isIndian;
      const matchedLang = top.voice.lang || defaultLangCode;
      const result = {
        voice: top.voice,
        langCode: matchedLang,
        voiceName: top.voice.name,
        isNatural: top.meta.isNatural,
        isFallback
      };
      this.activeVoiceInfo = result;
      return result;
    }

    const fallbackResult = {
      voice: null,
      langCode: defaultLangCode,
      voiceName: "System Default Female",
      isNatural: true,
      isFallback: true
    };
    this.activeVoiceInfo = fallbackResult;
    return fallbackResult;
  }

  /**
   * Backwards-compatible voice selection alias
   */
  public selectBestVoice(targetLang: DetectedVoiceLanguage): { voice: SpeechSynthesisVoice | null; langCode: string; voiceName: string } {
    const res = this.selectBestFemaleVoice(targetLang);
    return {
      voice: res.voice,
      langCode: res.langCode,
      voiceName: res.voiceName
    };
  }

  /**
   * Detects capabilities of current environment
   */
  public detectVoiceCapabilities(): {
    hasSpeechRecognition: boolean;
    hasSpeechSynthesis: boolean;
    isAndroidBridge: boolean;
    availableVoicesCount: number;
    hasNaturalVoice: boolean;
  } {
    const win = typeof window !== "undefined" ? (window as any) : null;
    const hasSpeechRec = win && ("SpeechRecognition" in win || "webkitSpeechRecognition" in win);
    const hasSpeechSynth = win && "speechSynthesis" in win;
    const isBridge = !!(win && (win.AndroidBridge || win.JSJAndroidBridge));
    const voices = this.availableVoices.length > 0 ? this.availableVoices : (this.synth ? this.synth.getVoices() : []);
    const hasNatural = voices.some(v => v.name.toLowerCase().includes("natural") || v.name.toLowerCase().includes("neural") || v.name.toLowerCase().includes("online"));

    return {
      hasSpeechRecognition: !!hasSpeechRec,
      hasSpeechSynthesis: !!hasSpeechSynth,
      isAndroidBridge: isBridge,
      availableVoicesCount: voices.length,
      hasNaturalVoice: hasNatural
    };
  }

  /**
   * Returns structured Voice Diagnostics object for UI and telemetry
   */
  public getVoiceDiagnostics(): VoiceDiagnostics {
    const caps = this.detectVoiceCapabilities();
    const currentProfile = this.getDeliveryProfile();
    const lang = this.detectLanguage(this.lastSpokenText || "नमस्ते");
    const langDisplay: "Hindi" | "English" | "Hinglish" = 
      lang === "hi" ? "Hindi" : lang === "en" ? "English" : "Hinglish";

    let ttsStat: "READY" | "SPEAKING" | "STOPPED" | "ERROR" | "UNAVAILABLE" = "UNAVAILABLE";
    if (this.state === "STOPPED") {
      ttsStat = "STOPPED";
    } else if (this.isSpeakingActive) {
      ttsStat = "SPEAKING";
    } else if (caps.hasSpeechSynthesis || caps.isAndroidBridge) {
      ttsStat = "READY";
    } else {
      ttsStat = "UNAVAILABLE";
    }

    let sttStat: "READY" | "LISTENING" | "PROCESSING" | "STOPPED" | "UNAVAILABLE" = "UNAVAILABLE";
    if (this.state === "STOPPED") {
      sttStat = "STOPPED";
    } else if (this.isListeningActive) {
      sttStat = "LISTENING";
    } else if (this.state === "PROCESSING") {
      sttStat = "PROCESSING";
    } else if (caps.hasSpeechRecognition) {
      sttStat = "READY";
    } else {
      sttStat = "UNAVAILABLE";
    }

    return {
      selectedVoice: this.activeVoiceInfo.voiceName,
      voiceGender: "Female",
      voiceLocale: this.activeVoiceInfo.langCode || "hi-IN / en-IN",
      voiceEngine: caps.isAndroidBridge ? "Native Android TTS Bridge" : "Web Speech API (Natural Neural Female)",
      pitch: Number(currentProfile.pitch.toFixed(2)),
      rate: Number(currentProfile.rate.toFixed(2)),
      currentState: this.state,
      deliveryState: this.deliveryState,
      ttsStatus: ttsStat,
      sttStatus: sttStat,
      bargeInStatus: this.state === "INTERRUPTED" ? "INTERRUPTED" : (this.isSpeakingActive ? "ACTIVE" : "READY"),
      fallbackStatus: this.activeVoiceInfo.isFallback ? "ON" : "OFF",
      isNaturalVoice: this.activeVoiceInfo.isNatural,
      detectedLanguage: lang,
      languageDisplay: langDisplay,
      voiceAvailability: this.availableVoices.length >= 2 ? "OPTIMAL" : (this.availableVoices.length === 1 ? "FALLBACK" : "MINIMAL")
    };
  }

  /**
   * Applies contextual natural pauses (80-250ms) to spoken text
   */
  public applyNaturalPauses(text: string): string {
    return JSJNaturalConversationEngine.getInstance().applyNaturalPauses(text);
  }

  private notifyDiagnostics(): void {
    if (this.callbacks.onDiagnosticsUpdate) {
      this.callbacks.onDiagnosticsUpdate(this.getVoiceDiagnostics());
    }
  }

  private getNativeAndroidHandle(): any {
    if (typeof window === "undefined") return null;
    const win = window as any;
    return win.AndroidBridge || win.JSJAndroidBridge || null;
  }

  public setCallbacks(callbacks: VoiceEngineEventCallbacks): void {
    this.callbacks = { ...this.callbacks, ...callbacks };
  }

  public setConfig(config: Partial<VoiceEngineConfig>): void {
    this.config = { ...this.config, ...config };
    if (config.deliveryState) {
      this.setDeliveryState(config.deliveryState);
    }
  }

  public getConfig(): VoiceEngineConfig {
    return { ...this.config };
  }

  public getState(): VoiceState {
    return this.state;
  }

  private setState(newState: VoiceState): void {
    if (this.state === newState || this.isDestroyed) return;
    this.state = newState;
    if (this.callbacks.onStateChange) {
      this.callbacks.onStateChange(newState);
    }
    this.notifyDiagnostics();
  }

  /**
   * Accurately detects language context:
   * Hindi (Devanagari), Hinglish (Romanized Hindi/Urdu keywords), or English.
   */
  public detectLanguage(text: string): DetectedVoiceLanguage {
    if (!text) return "en";
    const lower = text.toLowerCase();

    // Devanagari script detection
    if (/[\u0900-\u097F]/.test(text)) {
      return "hi";
    }

    // Hinglish indicators
    const hinglishTokens = [
      "kya", "hai", "karo", "kro", "batao", "btao", "kaise", "ho", "mera", "meri", "mere",
      "aap", "tum", "haan", "nahin", "nahi", "ruko", "ruk", "suno", "samjhao", "chahiye",
      "acha", "achha", "thik", "theek", "kaun", "kaha", "kahan", "kitna", "banao", "bnao",
      "sir", "ji", "dhanyawad", "shukriya", "kar", "kr", "wala", "wali", "isko", "aage",
      "gayi", "rahi", "dekh", "samajh", "karti", "bataungi"
    ];

    const words = lower.split(/\s+/);
    let matchCount = 0;
    for (const word of words) {
      const cleaned = word.replace(/[^a-z]/g, "");
      if (hinglishTokens.includes(cleaned)) {
        matchCount++;
      }
    }

    if (matchCount >= 1 || (words.length <= 3 && matchCount > 0)) {
      return "hinglish";
    }

    return "en";
  }

  /**
   * Sanitizes markdown, code, and telemetry for spoken audio output
   */
  public sanitizeForTTS(rawText: string): string {
    if (!rawText) return "";

    let clean = rawText
      // 1. Remove code blocks entirely (never speak code unless requested)
      .replace(/```[\s\S]*?```/g, "Code implementation screen par visible hai.")
      // 2. Remove inline code
      .replace(/`([^`]+)`/g, "$1")
      // 3. Remove markdown headers
      .replace(/^#{1,6}\s+/gm, "")
      // 4. Remove bold & italics markers
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/__([^_]+)__/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/_([^_]+)_/g, "$1")
      // 5. Remove markdown links [text](url) -> text
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      // 6. Remove raw URLs
      .replace(/https?:\/\/[^\s]+/g, "")
      // 7. Remove tables and table borders
      .replace(/\|[^\n]+\|/g, "")
      // 8. Remove bullet points and numbered lists markers
      .replace(/^[\s]*[-*+]\s+/gm, "")
      .replace(/^[\s]*\d+\.\s+/gm, "")
      // 9. Remove internal telemetry or bracketed tags e.g. [Agent: ...]
      .replace(/\[(?:Agent|Provider|Model|Status|Task|Debug|Metadata):[^\]]*\]/gi, "")
      // 10. Remove emojis
      .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, "")
      // 11. Normalize excessive whitespace
      .replace(/\n{2,}/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim();

    return clean;
  }

  /**
   * Human-Like Natural Conversation Response Adapter:
   * Converts written AI answers into natural, warm, respectful Indian female spoken conversation.
   * Uses feminine verb agreement in Hindi/Hinglish (e.g. "main check kar rahi hoon", "verify nahi kar payi").
   */
  public adaptResponseForNaturalConversation(rawText: string, inferredState: VoiceDeliveryState = "NORMAL"): string {
    return JSJNaturalConversationEngine.getInstance().transformForSpokenConversation(rawText, {
      userName: this.config.userName || "Sohil",
      deliveryState: inferredState
    });
  }

  /**
   * Backwards-compatible alias for adaptResponseForNaturalConversation
   */
  public adaptResponseForVoice(rawText: string, inferredState: VoiceDeliveryState = "NORMAL"): string {
    return this.adaptResponseForNaturalConversation(rawText, inferredState);
  }

  /**
   * Infers Voice Delivery State from response content
   */
  public inferDeliveryState(text: string): VoiceDeliveryState {
    const lower = text.toLowerCase();
    if (
      lower.includes("emergency stop") || 
      lower.includes("kill switch") || 
      lower.includes("sab band") || 
      lower.includes("🛑")
    ) {
      return "EMERGENCY";
    }
    if (
      lower.includes("warning") || 
      lower.includes("khatra") || 
      lower.includes("permission required") || 
      lower.includes("⚠️") ||
      lower.includes("confirmation required")
    ) {
      return "WARNING";
    }
    if (
      lower.includes("error") || 
      lower.includes("failed") || 
      lower.includes("nahi kar pay") || 
      lower.includes("fault") ||
      lower.includes("issue")
    ) {
      return "ERROR";
    }
    if (
      lower.includes("complete ho gaya") || 
      lower.includes("successfully") || 
      lower.includes("verify kar liya") || 
      lower.includes("done") || 
      lower.includes("✓") ||
      lower.includes("ho gaya, sir")
    ) {
      return "SUCCESS";
    }
    if (
      lower.includes("one moment") || 
      lower.includes("ek second") || 
      lower.includes("check kar rahi hoon") || 
      lower.includes("analyzing") || 
      lower.includes("processing")
    ) {
      return "PROCESSING";
    }
    if (
      lower.includes("hey sohil") || 
      lower.includes("namaste") || 
      lower.includes("kya karna hai aaj") ||
      lower.includes("bilkul")
    ) {
      return "FRIENDLY";
    }
    return "NORMAL";
  }

  /**
   * Splits into thought chunks and clauses for natural breathing pauses
   */
  public splitIntoSentences(text: string): string[] {
    if (!text) return [];
    // Split on sentence boundaries and natural thought pauses (. ! ? ;)
    const matches = text.match(/[^.!?;\n]+[.!?;\n]+|[^.!?;\n]+$/g);
    if (!matches) return [text];
    return matches.map(s => s.trim()).filter(s => s.length > 0);
  }

  public async requestMicrophonePermission(): Promise<boolean> {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
      return true;
    }
    if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.setState("ERROR");
      if (this.callbacks.onError) {
        this.callbacks.onError(
          "MIC_UNAVAILABLE",
          "Microphone access requires HTTPS and MediaDevices support."
        );
      }
      return false;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      return true;
    } catch (err: any) {
      const inIframe = (() => {
        try {
          return window.self !== window.top;
        } catch {
          return true;
        }
      })();
      const errName = err?.name || "";
      console.warn("[VoiceEngine] Microphone preflight error:", errName, err?.message || err);
      this.setState("ERROR");
      if (this.callbacks.onError) {
        if (errName === "NotFoundError" || errName === "DevicesNotFoundError") {
          this.callbacks.onError("MIC_NOT_FOUND", "No microphone hardware device detected.");
        } else if (errName === "SecurityError" || (inIframe && errName === "NotAllowedError")) {
          this.callbacks.onError(
            "IFRAME_MIC_RESTRICTED",
            "Microphone blocked by embedded preview iframe policy (Permissions-Policy / allow=\"microphone\"). Open in a standalone tab."
          );
        } else {
          this.callbacks.onError("MIC_PERMISSION_DENIED", "Microphone permission is required for voice conversation.");
        }
      }
      return false;
    }
  }

  public async startListening(): Promise<boolean> {
    if (this.isDestroyed) return false;

    // Check emergency stop first
    if (this.securityGate.isEmergencyStopped()) {
      this.setState("STOPPED");
      if (this.callbacks.onError) {
        this.callbacks.onError("EMERGENCY_STOP", "🛑 System is in Emergency Stop state. Voice input blocked.");
      }
      return false;
    }

    // Stop current speech if active
    this.cancelSpeech();

    const SpeechRecognition = typeof window !== "undefined"
      ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      : null;

    if (!SpeechRecognition) {
      this.setState("ERROR");
      if (this.callbacks.onError) {
        this.callbacks.onError("SPEECH_RECOGNITION_UNAVAILABLE", "SpeechRecognition is not supported in this browser. Please use Chrome or Android WebView.");
      }
      return false;
    }

    let micPreflightOk = false;
    if (typeof window !== "undefined" && typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia) {
      micPreflightOk = await this.requestMicrophonePermission();
      if (!micPreflightOk) {
        return false;
      }
    }

    try {
      if (this.recognition) {
        try {
          this.recognition.abort();
        } catch (_) {}
      }

      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;

      const preferred = this.config.preferredLanguage || "auto";
      if (preferred === "hi") {
        rec.lang = "hi-IN";
      } else if (preferred === "hinglish") {
        rec.lang = "en-IN";
      } else if (preferred === "en") {
        rec.lang = "en-US";
      } else {
        rec.lang = "hi-IN";
      }

      rec.onstart = () => {
        this.isListeningActive = true;
        this.setState("LISTENING");
        this.startWaveformAnimation(false);
      };

      rec.onresult = (event: any) => {
        // Barge-in: if JSJ is speaking and user speaks, immediately interrupt
        if (this.isSpeakingActive || this.state === "SPEAKING") {
          this.handleBargeInInterruption();
        }

        let interimText = "";
        let finalText = "";

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const trans = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalText += trans;
          } else {
            interimText += trans;
          }
        }

        const currentText = (finalText || interimText).trim();
        if (this.callbacks.onTranscript) {
          this.callbacks.onTranscript(currentText, !!finalText);
        }

        if (finalText && finalText.trim().length > 0) {
          this.handleFinalUtterance(finalText.trim());
        }
      };

      rec.onerror = (event: any) => {
        const errType = event.error || "UNKNOWN";
        if (errType === "no-speech") {
          // Normal silence, keep listening
        } else if (errType === "not-allowed" || errType === "service-not-allowed") {
          this.setState("ERROR");
          if (this.callbacks.onError) {
            const msg = micPreflightOk
              ? `Browser microphone is allowed, but Web Speech Recognition (${errType}) is blocked inside this iframe or browser engine. Open in a standalone tab.`
              : "Microphone permission is required for voice conversation.";
            this.callbacks.onError(micPreflightOk ? "SPEECH_SERVICE_BLOCKED" : "MIC_PERMISSION_DENIED", msg);
          }
          this.stopListening();
        } else if (errType !== "aborted") {
          this.setState("ERROR");
          if (this.callbacks.onError) {
            this.callbacks.onError("SPEECH_RECOGNITION_ERROR", `Speech recognition issue: ${errType}`);
          }
        }
      };

      rec.onend = () => {
        this.isListeningActive = false;
        if (this.state === "LISTENING" && !this.isDestroyed && !this.securityGate.isEmergencyStopped()) {
          try {
            rec.start();
          } catch (_) {}
        } else if (this.state !== "PROCESSING" && this.state !== "SPEAKING" && this.state !== "INTERRUPTED") {
          this.stopWaveformAnimation();
          if (this.state !== "STOPPED" && this.state !== "ERROR") {
            this.setState("IDLE");
          }
        }
      };

      this.recognition = rec;
      rec.start();
      return true;
    } catch (err: any) {
      console.warn("[VoiceEngine] Failed to initialize SpeechRecognition:", err?.message || err);
      this.setState("ERROR");
      if (this.callbacks.onError) {
        this.callbacks.onError("SPEECH_RECOGNITION_INIT_FAILED", err?.message || "Failed to start speech recognition.");
      }
      return false;
    }
  }

  public stopListening(): void {
    this.isListeningActive = false;
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (_) {}
    }
    this.stopWaveformAnimation();
    if (this.state === "LISTENING") {
      this.setState("STOPPED");
    }
  }

  /**
   * Barge-In / Interruption Handler
   * Instantly stops active TTS (<150ms) when the user speaks while JSJ is speaking.
   */
  public handleBargeInInterruption(): void {
    if (this.isSpeakingActive || this.state === "SPEAKING") {
      this.cancelSpeech();
      this.setState("INTERRUPTED");
      this.recordTelemetry("TTS_ONEND", "Speech interrupted by user barge-in");
      setTimeout(() => {
        if (!this.isDestroyed && !this.securityGate.isEmergencyStopped()) {
          this.setState("LISTENING");
        }
      }, 100);
    }
  }

  public handleBargeIn(): void {
    this.handleBargeInInterruption();
  }

  /**
   * Processes final transcribed utterance through Cognitive Core and speaks answer
   */
  private async handleFinalUtterance(transcript: string): Promise<void> {
    this.lastTranscribedText = transcript;
    const lower = transcript.toLowerCase().trim();

    // 1. EMERGENCY STOP VOICE COMMANDS
    if (
      lower === "emergency stop" ||
      lower === "kill switch" ||
      lower === "sab band karo" ||
      lower === "sab kuch band karo" ||
      lower === "emergency" ||
      lower === "stop all" ||
      lower === "stop all actions" ||
      lower === "abort" ||
      lower === "jsj stop" ||
      lower === "jsj emergency stop" ||
      lower.includes("emergency stop") ||
      lower.includes("kill switch") ||
      lower.includes("sab band karo")
    ) {
      this.cancelSpeech();
      this.stopListening();
      this.securityGate.triggerEmergencyStop();
      this.contextualResolver.updateTaskStatus("EMERGENCY_STOPPED");
      this.setState("STOPPED");
      this.setDeliveryState("EMERGENCY");
      this.recordTelemetry("TTS_ONEND", "Emergency Stop Triggered by voice command");

      // Short direct confirmation without long explanation
      const emergencyReply = "Emergency stop engaged.";
      if (this.callbacks.onResponse) {
        this.callbacks.onResponse("🛑 EMERGENCY STOP ENGAGED. All actions frozen.", emergencyReply);
      }
      return;
    }

    // 2. STOP SPEAKING VOICE COMMANDS (Normal Interruption)
    if (
      lower === "stop" ||
      lower === "ruk jao" ||
      lower === "bas" ||
      lower === "chup" ||
      lower === "stop speaking" ||
      lower === "ruko" ||
      lower === "chup ho jao"
    ) {
      this.cancelSpeech();
      this.setState("INTERRUPTED");
      this.recordTelemetry("TTS_ONEND", `Speech stopped by command: "${lower}"`);
      setTimeout(() => {
        if (!this.isDestroyed && !this.securityGate.isEmergencyStopped()) {
          this.setState("LISTENING");
        }
      }, 150);
      return;
    }

    // 3. TRANSITION TO PROCESSING STATE
    this.setState("PROCESSING");
    this.setDeliveryState("PROCESSING");

    const detectedLang = this.detectLanguage(transcript);
    if (this.callbacks.onLanguageDetected) {
      this.callbacks.onLanguageDetected(detectedLang);
    }

    try {
      // 4. CALL UNIFIED COGNITIVE CORE
      const chatEngineResult = await processV121ChatMessage(transcript, {
        activeAgent: "Conversational Specialist",
        selectedProvider: "Gemini 2.5 Flash Sovereign Pipeline",
        modelRoute: "JSJ Sovereign Reasoning Core",
        isOffline: typeof navigator !== "undefined" && !navigator.onLine,
        isEmergencyActive: this.securityGate.isEmergencyStopped(),
        memoriesCount: 0,
        tasksCount: 0
      });

      const replyText = chatEngineResult.reply || "JSJ AI sun rahi hai, Sohil Sir.";

      // 5. SECURITY & PERMISSION CHECK
      if (chatEngineResult.permissionRequired) {
        this.setDeliveryState("WARNING");
        const permNotice = `⚠️ ${chatEngineResult.permissionRequired.message}`;
        const spokenNotice = "Is action ke liye aapki confirmation chahiye.";
        if (this.callbacks.onResponse) {
          this.callbacks.onResponse(permNotice, spokenNotice);
        }
        await this.speak(spokenNotice, detectedLang, "WARNING");
        return;
      }

      // 6. INFER DELIVERY STATE & ADAPT FOR NATURAL SPOKEN VOICE
      const inferredState = this.inferDeliveryState(replyText);
      this.setDeliveryState(inferredState);
      const spokenText = this.adaptResponseForNaturalConversation(replyText, inferredState);

      // 7. EMIT TO TEXT UI
      if (this.callbacks.onResponse) {
        this.callbacks.onResponse(replyText, spokenText);
      }

      // 8. AUTOMATIC TEXT-TO-SPEECH WITH NATURAL FEMALE PROSODY
      await this.speak(spokenText, detectedLang, inferredState);

    } catch (err: any) {
      console.error("[VoiceEngine] Failed to process voice command:", err);
      this.setState("ERROR");
      this.setDeliveryState("ERROR");
      const errMsg = "Sir, voice command process karne me issue aaya hai. Main system check kar rahi hoon.";
      if (this.callbacks.onError) {
        this.callbacks.onError("PROCESSING_ERROR", errMsg);
      }
      await this.speak(errMsg, detectedLang, "ERROR");
    }
  }

  /**
   * Speaks natural text aloud using JSJ Signature Indian Female Voice prosody settings
   */
  public async speak(
    text: string, 
    language?: DetectedVoiceLanguage, 
    overrideDeliveryState?: VoiceDeliveryState
  ): Promise<void> {
    if (this.isDestroyed || !text) return;

    // Record Telemetry 1: TTS_REQUESTED
    this.recordTelemetry("TTS_REQUESTED", `Length: ${text.length} chars, requestedLang: ${language || 'auto'}`);

    // Check emergency stop
    if (this.securityGate.isEmergencyStopped()) {
      this.setState("STOPPED");
      this.setDeliveryState("EMERGENCY");
      this.recordTelemetry("TTS_ONERROR", "Blocked by Emergency Stop");
      return;
    }

    // Determine delivery state & profile
    const activeState = overrideDeliveryState || this.inferDeliveryState(text);
    this.setDeliveryState(activeState);
    const profile = this.getDeliveryProfile(activeState);

    // Sanitize for TTS
    const sanitizedText = this.sanitizeForTTS(text);
    if (!sanitizedText || sanitizedText.trim().length === 0) {
      this.recordTelemetry("TTS_SANITIZED", "Empty text after sanitization, skipping speech");
      this.handleSpeechComplete();
      return;
    }
    this.recordTelemetry("TTS_SANITIZED", `Clean text: "${sanitizedText.substring(0, 50)}..."`);

    // Clean previous speech and allow browser audio thread to settle
    this.cancelSpeech();
    await new Promise(resolve => setTimeout(resolve, 45));

    this.lastSpokenText = sanitizedText;

    // 1. Android Bridge Native TTS Support (if running inside APK)
    const nativeHandle = this.getNativeAndroidHandle();
    if (nativeHandle && typeof nativeHandle.speakText === "function") {
      this.recordTelemetry("TTS_ENGINE_SELECTED", "Native Android TTS Bridge");
      this.setState("SPEAKING");
      this.isSpeakingActive = true;
      this.startWaveformAnimation(true);
      try {
        nativeHandle.speakText(sanitizedText, language || "hinglish");
        this.recordTelemetry("TTS_SPEAK_CALLED", "Dispatched to AndroidBridge.speakText");
        return;
      } catch (e: any) {
        console.warn("[VoiceEngine] Native Android speakText failed, falling back to Web Speech:", e);
      }
    }

    // 2. Web Speech API SpeechSynthesis
    if (!this.synth) {
      this.recordTelemetry("TTS_ONERROR", "SpeechSynthesis unavailable in current environment");
      this.setState("ERROR");
      if (this.callbacks.onError) {
        this.callbacks.onError("TTS_UNAVAILABLE", "Voice output is unavailable in this browser environment.");
      }
      this.handleSpeechComplete();
      return;
    }

    this.recordTelemetry("TTS_ENGINE_SELECTED", "Web Speech API (Natural Neural Female)");

    try {
      // Resume browser speech synthesis if stuck in paused state (Chromium bug fix)
      if (this.synth.paused) {
        this.synth.resume();
      }

      // Select target voice & language using JSJ Signature Indian Female Voice selector
      const targetLang = language || this.detectLanguage(sanitizedText);
      const { voice, langCode, voiceName } = this.selectBestFemaleVoice(targetLang);
      this.recordTelemetry("TTS_VOICE_SELECTED", `Voice: ${voiceName}, Lang: ${langCode}, State: ${activeState}`);

      // Split into clauses to enable natural pauses between thoughts and prevent 15s Chromium timeout
      const sentences = this.splitIntoSentences(sanitizedText);
      if (sentences.length === 0) {
        this.handleSpeechComplete();
        return;
      }

      // V8 GC Protection: Hold utterances in global set so Garbage Collector doesn't drop audio mid-sentence
      if (typeof window !== "undefined") {
        if (!(window as any).__jsjActiveUtterances) {
          (window as any).__jsjActiveUtterances = new Set<SpeechSynthesisUtterance>();
        }
      }

      // Apply JSJ Signature Indian Female Voice Prosody:
      // Controlled warm pitch (0.95 - 1.04) and conversational cadence (0.96 - 1.02)
      const targetPitch = this.config.signatureVoiceMode 
        ? profile.pitch * (this.config.pitch || 1.0) 
        : (this.config.pitch || 1.0);
      const targetRate = this.config.signatureVoiceMode 
        ? profile.rate * (this.config.rate || 1.0) 
        : (this.config.rate || 1.0);
      const targetVolume = this.config.volume || profile.volume || 1.0;

      this.activeUtteranceQueue = sentences.map((sentence, index) => {
        const utterance = new SpeechSynthesisUtterance(sentence);
        utterance.rate = Math.max(0.8, Math.min(1.3, targetRate));
        utterance.pitch = Math.max(0.8, Math.min(1.25, targetPitch));
        utterance.volume = Math.max(0.1, Math.min(1.0, targetVolume));
        utterance.lang = langCode;
        if (voice) {
          utterance.voice = voice;
        }

        utterance.onstart = () => {
          if (index === 0) {
            this.recordTelemetry("TTS_ONSTART", `Started speaking: "${sentence.substring(0, 30)}..." [Pitch: ${targetPitch.toFixed(2)}, Rate: ${targetRate.toFixed(2)}]`);
            this.setState("SPEAKING");
            this.isSpeakingActive = true;
            this.startWaveformAnimation(true);
            this.notifyDiagnostics();
          }
        };

        utterance.onend = () => {
          if (typeof window !== "undefined") {
            (window as any).__jsjActiveUtterances?.delete(utterance);
          }
          if (index === sentences.length - 1) {
            this.recordTelemetry("TTS_ONEND", "Speech synthesis completed naturally");
            this.isSpeakingActive = false;
            this.stopChromeKeepAlive();
            this.handleSpeechComplete();
            this.notifyDiagnostics();
          }
        };

        utterance.onerror = (e: any) => {
          if (typeof window !== "undefined") {
            (window as any).__jsjActiveUtterances?.delete(utterance);
          }
          if (e.error !== "canceled" && e.error !== "interrupted") {
            this.recordTelemetry("TTS_ONERROR", `Utterance error: ${e.error || 'unknown'}`);
            console.warn("[VoiceEngine] Utterance error:", e.error);
            if (this.callbacks.onError) {
              this.callbacks.onError("TTS_ERROR", `TTS error: ${e.error || 'unknown'}`);
            }
          } else {
            this.recordTelemetry("TTS_ONEND", "Utterance interrupted or canceled");
          }
          this.isSpeakingActive = false;
          this.stopChromeKeepAlive();
          this.handleSpeechComplete();
          this.notifyDiagnostics();
        };

        return utterance;
      });

      // Retain all in GC protection set
      if (typeof window !== "undefined" && (window as any).__jsjActiveUtterances) {
        this.activeUtteranceQueue.forEach(u => (window as any).__jsjActiveUtterances.add(u));
      }

      // Enqueue speech synthesis
      this.activeUtteranceQueue.forEach(u => this.synth?.speak(u));
      this.recordTelemetry("TTS_SPEAK_CALLED", `Enqueued ${this.activeUtteranceQueue.length} sentence utterance(s) with ${profile.toneDescriptor}`);

      // Start keep-alive watchdog
      this.startChromeKeepAlive();

    } catch (err: any) {
      this.recordTelemetry("TTS_ONERROR", `Speech dispatch exception: ${err?.message || err}`);
      console.warn("[VoiceEngine] SpeechSynthesis dispatch failed:", err);
      this.isSpeakingActive = false;
      this.stopChromeKeepAlive();
      this.handleSpeechComplete();
      this.notifyDiagnostics();
    }
  }

  public speakNatural(text: string, language?: DetectedVoiceLanguage, deliveryState?: VoiceDeliveryState): Promise<void> {
    return this.speak(text, language, deliveryState);
  }

  public stopSpeaking(): void {
    this.cancelSpeech();
  }

  private startChromeKeepAlive(): void {
    this.stopChromeKeepAlive();
    this.chromeKeepAliveTimer = setInterval(() => {
      if (this.synth && this.isSpeakingActive) {
        if (this.synth.paused) {
          this.synth.resume();
        }
      }
    }, 4000);
  }

  private stopChromeKeepAlive(): void {
    if (this.chromeKeepAliveTimer) {
      clearInterval(this.chromeKeepAliveTimer);
      this.chromeKeepAliveTimer = null;
    }
  }

  /**
   * Action taken after JSJ finishes speaking an answer.
   * State Machine: SPEAKING -> LISTENING (if autoRestartListening is true)
   */
  private handleSpeechComplete(): void {
    this.stopWaveformAnimation();
    if (this.isDestroyed || this.securityGate.isEmergencyStopped()) {
      this.setState("STOPPED");
      return;
    }

    if (this.config.autoRestartListening && this.state !== "INTERRUPTED" && this.state !== "STOPPED") {
      this.setState("LISTENING");
      setTimeout(() => {
        if (this.state === "LISTENING" && !this.isDestroyed && !this.securityGate.isEmergencyStopped()) {
          this.startListening();
        }
      }, 300);
    } else if (this.state !== "INTERRUPTED" && this.state !== "STOPPED") {
      this.setState("IDLE");
    }
  }

  public replayLastAnswer(): void {
    if (this.lastSpokenText) {
      this.speak(this.lastSpokenText);
    }
  }

  public cancelSpeech(): void {
    this.isSpeakingActive = false;
    this.stopChromeKeepAlive();
    this.activeUtteranceQueue = [];
    if (this.synth) {
      try {
        this.synth.cancel();
      } catch (_) {}
    }
    if (typeof window !== "undefined" && (window as any).__jsjActiveUtterances) {
      (window as any).__jsjActiveUtterances.clear();
    }
    const nativeHandle = this.getNativeAndroidHandle();
    if (nativeHandle && typeof nativeHandle.stopSpeaking === "function") {
      try {
        nativeHandle.stopSpeaking();
      } catch (_) {}
    }
    this.stopWaveformAnimation();
    this.notifyDiagnostics();
  }

  public stopAll(): void {
    this.cancelSpeech();
    this.stopListening();
    this.setState("STOPPED");
  }

  private startWaveformAnimation(speaking: boolean): void {
    this.stopWaveformAnimation();
    this.waveformInterval = setInterval(() => {
      const bars: number[] = [];
      const count = 24;
      for (let i = 0; i < count; i++) {
        if (speaking || this.state === "SPEAKING") {
          // Organic, warm, pleasant female voice waveform harmonics
          bars.push(Math.round(20 + Math.random() * 80));
        } else if (this.state === "LISTENING") {
          bars.push(Math.round(12 + Math.random() * 40));
        } else {
          bars.push(Math.round(3 + Math.random() * 6));
        }
      }
      if (this.callbacks.onWaveform) {
        this.callbacks.onWaveform(bars);
      }
    }, 100);
  }

  private stopWaveformAnimation(): void {
    if (this.waveformInterval) {
      clearInterval(this.waveformInterval);
      this.waveformInterval = null;
    }
    if (this.callbacks.onWaveform) {
      this.callbacks.onWaveform(new Array(24).fill(4));
    }
  }

  public destroy(): void {
    this.isDestroyed = true;
    this.cancelSpeech();
    this.stopListening();
    this.stopWaveformAnimation();
    this.callbacks = {};
    this.setState("IDLE");
  }
}

export const JSJVoiceEngine = VoiceConversationEngine;
export const voiceEngine = VoiceConversationEngine.getInstance();

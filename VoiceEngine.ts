import { SpeechRecognitionService, SpeechResult } from "./SpeechRecognition";
import { TextToSpeechService } from "./TextToSpeech";
import { WakeWordDetector } from "./WakeWordDetector";
import { VoiceCommandsParser, VoiceCommandIntent } from "./VoiceCommands";
import { VoiceAgentRouter, VoiceRouterCallbacks } from "./VoiceAgentRouter";

export interface VoiceHistoryEntry {
  id: string;
  timestamp: string;
  type: "user" | "system";
  text: string;
  intentAction?: string;
}

export class VoiceEngine {
  private speechRecognition: SpeechRecognitionService;
  private tts: TextToSpeechService;
  private wakeWordDetector: WakeWordDetector;
  private parser: VoiceCommandsParser;
  private router: VoiceAgentRouter;

  private isListening: boolean = false;
  private isSpeaking: boolean = false;
  private wakeWordActive: boolean = false;

  private onStateChange: (state: {
    isListening: boolean;
    isSpeaking: boolean;
    wakeWordActive: boolean;
    currentTranscript: string;
    micLevel: number;
    history: VoiceHistoryEntry[];
  }) => void = () => {};

  private currentTranscript: string = "";
  private micLevel: number = 0;
  private history: VoiceHistoryEntry[] = [];
  
  // Real Mic Analyzer instances
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private dataArray: Uint8Array | null = null;
  private animationFrameId: number | null = null;
  private stream: MediaStream | null = null;

  constructor(callbacks: Omit<VoiceRouterCallbacks, "onFeedbackOutput">) {
    this.speechRecognition = new SpeechRecognitionService();
    this.tts = new TextToSpeechService();
    this.wakeWordDetector = new WakeWordDetector();
    this.parser = new VoiceCommandsParser();

    // Map router to speak actions and local state storage
    this.router = new VoiceAgentRouter({
      ...callbacks,
      onFeedbackOutput: (text, lang) => {
        this.addHistoryEntry("system", text);
        this.tts.speak(
          text,
          lang,
          () => {
            this.isSpeaking = true;
            this.notifyState();
          },
          () => {
            this.isSpeaking = false;
            this.notifyState();
            // If in continuous wake word mode, resume listening automatically
            if (this.wakeWordActive) {
              this.startListening();
            }
          }
        );
      }
    });
  }

  public registerStateListener(listener: typeof this.onStateChange) {
    this.onStateChange = listener;
    this.notifyState();
  }

  private notifyState() {
    this.onStateChange({
      isListening: this.isListening,
      isSpeaking: this.isSpeaking,
      wakeWordActive: this.wakeWordActive,
      currentTranscript: this.currentTranscript,
      micLevel: this.micLevel,
      history: [...this.history]
    });
  }

  private addHistoryEntry(type: "user" | "system", text: string, intentAction?: string) {
    const entry: VoiceHistoryEntry = {
      id: "v-" + Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      type,
      text,
      intentAction
    };
    this.history = [entry, ...this.history].slice(0, 50); // Keep last 50 transactions
    this.notifyState();
  }

  public setLanguage(lang: "en-US" | "hi-IN" | "hinglish") {
    this.speechRecognition.setLanguage(lang);
  }

  public toggleWakeWord(enabled: boolean) {
    this.wakeWordActive = enabled;
    if (enabled) {
      this.wakeWordDetector.start(() => {
        // Detected!
        this.tts.speak(
          "Yes, I am listening. How can I assist you?",
          "en-US",
          () => {
            this.isSpeaking = true;
            this.notifyState();
          },
          () => {
            this.isSpeaking = false;
            this.notifyState();
            this.startListening();
          }
        );
      });
      // Start listening for wake words
      this.startListening();
    } else {
      this.wakeWordDetector.stop();
      this.stopListening();
    }
    this.notifyState();
  }

  public startListening() {
    if (this.isListening) return;
    this.isSpeaking = false;
    this.tts.cancel();

    this.currentTranscript = "Listening...";
    this.notifyState();

    this.speechRecognition.start(
      (result: SpeechResult) => {
        this.currentTranscript = result.text;
        
        if (this.wakeWordActive) {
          const triggered = this.wakeWordDetector.processStreamText(result.text);
          if (triggered) {
            this.currentTranscript = "Wake Word Detected!";
            this.notifyState();
            return;
          }
        }

        if (result.isFinal) {
          const finalResult = result.text;
          this.addHistoryEntry("user", finalResult);
          
          // Parse & Route
          const intent = this.parser.parseTranscript(finalResult);
          this.router.routeIntent(intent);
          this.currentTranscript = "";
        }
        this.notifyState();
      },
      (error: string) => {
        console.error("VoiceEngine recognition error:", error);
        this.currentTranscript = `Error: ${error}`;
        this.isListening = false;
        this.notifyState();
      },
      () => {
        this.isListening = false;
        this.notifyState();
      }
    );

    this.isListening = true;
    this.startMicrophoneAnalysis();
    this.notifyState();
  }

  public stopListening() {
    this.speechRecognition.stop();
    this.isListening = false;
    this.currentTranscript = "";
    this.stopMicrophoneAnalysis();
    this.notifyState();
  }

  public speakManualResponse(text: string, lang: "en-US" | "hi-IN" = "en-US") {
    this.tts.speak(text, lang, () => {
      this.isSpeaking = true;
      this.notifyState();
    }, () => {
      this.isSpeaking = false;
      this.notifyState();
    });
  }

  public clearHistory() {
    this.history = [];
    this.notifyState();
  }

  // Micro-analyzer for sensitivity bar updating
  private startMicrophoneAnalysis() {
    if (typeof window === "undefined" || !navigator.mediaDevices) return;

    navigator.mediaDevices.getUserMedia({ audio: true }).then((mediaStream) => {
      this.stream = mediaStream;
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.audioContext = new AudioContextClass();
      const source = this.audioContext.createMediaStreamSource(mediaStream);
      
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 256;
      source.connect(this.analyser);
      
      const bufferLength = this.analyser.frequencyBinCount;
      this.dataArray = new Uint8Array(bufferLength);

      const updateMeter = () => {
        if (!this.analyser || !this.dataArray) return;
        this.analyser.getByteFrequencyData(this.dataArray);
        
        let sum = 0;
        for (let i = 0; i < this.dataArray.length; i++) {
          sum += this.dataArray[i];
        }
        
        // Map average frequency level into [0, 100] microscale
        const average = sum / this.dataArray.length;
        this.micLevel = Math.min(100, Math.round((average / 255) * 350)); // Scale up nicely
        
        this.notifyState();
        this.animationFrameId = requestAnimationFrame(updateMeter);
      };

      updateMeter();
    }).catch((err) => {
      console.warn("Failed to capture mic volume stream", err);
      // Fallback: simple animated sensitivity helper
      const simulateLevel = () => {
        if (!this.isListening) return;
        this.micLevel = Math.floor(Math.random() * 25) + (this.currentTranscript.length > 12 ? 40 : 10);
        this.notifyState();
        this.animationFrameId = requestAnimationFrame(simulateLevel);
      };
      simulateLevel();
    });
  }

  private stopMicrophoneAnalysis() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
    this.micLevel = 0;
    this.notifyState();
  }
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V116 — Native Voice Service & State Machine
 * Coordinates microphone input, wake-word detection boundaries,
 * and dynamic state dispatching for the JSJ Orb.
 */

import { VoiceState } from "./types";
import { AndroidBridgeDetector } from "./AndroidBridgeDetector";

export class V116NativeVoiceService {
  private static instance: V116NativeVoiceService;
  private state: VoiceState = "IDLE";
  private listeners: Set<(state: VoiceState) => void> = new Set();
  private detector: AndroidBridgeDetector;
  private recognitionInstance: any = null;
  private isWakeWordActive: boolean = false;

  private constructor() {
    this.detector = AndroidBridgeDetector.getInstance();
  }

  public static getInstance(): V116NativeVoiceService {
    if (!V116NativeVoiceService.instance) {
      V116NativeVoiceService.instance = new V116NativeVoiceService();
    }
    return V116NativeVoiceService.instance;
  }

  public getState(): VoiceState {
    return this.state;
  }

  public setState(newState: VoiceState): void {
    if (this.state !== newState) {
      this.state = newState;
      this.notify();
    }
  }

  public subscribe(cb: (state: VoiceState) => void): () => void {
    this.listeners.add(cb);
    cb(this.state);
    return () => this.listeners.delete(cb);
  }

  private notify() {
    this.listeners.forEach(cb => {
      try { cb(this.state); } catch (e) { console.error("[V116NativeVoiceService] Listener error:", e); }
    });
  }

  /**
   * Start listening for voice commands
   */
  public async startListening(onTranscript?: (text: string) => void): Promise<boolean> {
    const bridgeState = this.detector.getState();

    // 1. If in native Android APK with foreground service hook
    if (bridgeState.bridgeAvailable) {
      this.setState("LISTENING");
      // Hook into native speech recognition if supported by APK
      return true;
    }

    // 2. Web Speech Recognition fallback in browser
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        try {
          const recognition = new SpeechRecognition();
          recognition.continuous = false;
          recognition.interimResults = false;
          recognition.lang = "en-US";

          recognition.onstart = () => {
            this.setState("LISTENING");
          };

          recognition.onresult = (event: any) => {
            const transcript = event.results?.[0]?.[0]?.transcript || "";
            this.setState("PROCESSING");
            if (onTranscript && transcript) {
              onTranscript(transcript);
            }
          };

          recognition.onerror = () => {
            this.setState("ERROR");
            setTimeout(() => this.setState("IDLE"), 2000);
          };

          recognition.onend = () => {
            if (this.state === "LISTENING") {
              this.setState("IDLE");
            }
          };

          this.recognitionInstance = recognition;
          recognition.start();
          return true;
        } catch (err) {
          console.warn("[V116NativeVoiceService] SpeechRecognition failed to start:", err);
          this.setState("ERROR");
          return false;
        }
      }
    }

    this.setState("ERROR");
    return false;
  }

  /**
   * Stop listening
   */
  public stopListening(): void {
    if (this.recognitionInstance) {
      try { this.recognitionInstance.stop(); } catch {}
      this.recognitionInstance = null;
    }
    this.setState("STOPPED");
    setTimeout(() => this.setState("IDLE"), 500);
  }

  /**
   * Speak output text
   */
  public speak(text: string, onDone?: () => void): void {
    this.setState("SPEAKING");

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0;
        utterance.onend = () => {
          this.setState("IDLE");
          if (onDone) onDone();
        };
        utterance.onerror = () => {
          this.setState("IDLE");
          if (onDone) onDone();
        };
        window.speechSynthesis.speak(utterance);
        return;
      } catch (e) {
        console.warn("[V116NativeVoiceService] Web TTS error:", e);
      }
    }

    // Simulated speech completion timer if speech synthesis is blocked
    setTimeout(() => {
      this.setState("IDLE");
      if (onDone) onDone();
    }, 1500);
  }
}

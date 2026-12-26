/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Ambient Conversation Engine
 * 
 * Manages continuous natural conversational flow:
 * - Explicit user-controlled ambient mode (never uncontrolled always-on recording)
 * - 8 Canonical States: IDLE | LISTENING | THINKING | SPEAKING | WAITING | STOPPED | ERROR | OFFLINE
 * - Short Silence / Wait State: After speaking, enters a bounded WAITING window (4-6s)
 *   enabling natural back-and-forth dialogue ("haan", "nahi", "karo", "continue")
 * - Immediate Barge-In: Halts active speech synthesis on user utterance or tap
 * - Emergency Stop Intercept: Works universally across all states
 * - Conversational context tracking (remembers pending questions for short affirmations)
 */

import { SovereignSecurityGate } from "./SovereignSecurityGate";
import { JSJNaturalConversationEngine } from "./JSJNaturalConversationEngine";

export type AmbientState =
  | "IDLE"
  | "LISTENING"
  | "THINKING"
  | "SPEAKING"
  | "WAITING"
  | "STOPPED"
  | "ERROR"
  | "OFFLINE";

export interface AmbientConversationConfig {
  waitWindowMs: number; // Duration of WAITING state before returning to IDLE (default: 5000ms)
  bargeInEnabled: boolean;
  onStateChange?: (state: AmbientState) => void;
  onSpokenOutput?: (text: string) => void;
  onTriggerEmergency?: () => void;
}

export class AmbientConversationEngine {
  private static instance: AmbientConversationEngine;

  private state: AmbientState = "IDLE";
  private isAmbientModeActive: boolean = false;
  private pendingQuestion: string | null = null;
  private waitTimer: NodeJS.Timeout | null = null;
  private config: AmbientConversationConfig;

  private constructor() {
    this.config = {
      waitWindowMs: 5000,
      bargeInEnabled: true
    };
  }

  public static getInstance(): AmbientConversationEngine {
    if (!AmbientConversationEngine.instance) {
      AmbientConversationEngine.instance = new AmbientConversationEngine();
    }
    return AmbientConversationEngine.instance;
  }

  public setConfig(config: Partial<AmbientConversationConfig>): void {
    this.config = { ...this.config, ...config };
  }

  public getState(): AmbientState {
    if (SovereignSecurityGate.getInstance().isEmergencyStopped()) {
      return "STOPPED";
    }
    return this.state;
  }

  public isAmbientEnabled(): boolean {
    return this.isAmbientModeActive;
  }

  /**
   * User explicitly toggles ambient conversational mode on/off.
   */
  public toggleAmbientMode(enable?: boolean): boolean {
    const next = enable !== undefined ? enable : !this.isAmbientModeActive;
    this.isAmbientModeActive = next;

    if (!next) {
      this.clearWaitTimer();
      this.transitionTo("IDLE");
    } else {
      this.transitionTo("IDLE");
    }

    return this.isAmbientModeActive;
  }

  /**
   * Safe state machine transition.
   */
  public transitionTo(newState: AmbientState): void {
    if (this.state === newState) return;

    // Emergency lock
    if (SovereignSecurityGate.getInstance().isEmergencyStopped() && newState !== "STOPPED") {
      this.state = "STOPPED";
      this.config.onStateChange?.("STOPPED");
      return;
    }

    this.state = newState;
    this.config.onStateChange?.(newState);

    if (newState !== "WAITING") {
      this.clearWaitTimer();
    }
  }

  /**
   * When speech starts, mark SPEAKING.
   */
  public onSpeechStart(spokenText: string): void {
    if (SovereignSecurityGate.getInstance().isEmergencyStopped()) return;
    this.transitionTo("SPEAKING");

    // If the speech ends with a question, store it as the pending context for "haan"/"nahi"
    if (spokenText.includes("?") || spokenText.includes("karein") || spokenText.includes("karun")) {
      this.pendingQuestion = spokenText;
    } else {
      this.pendingQuestion = null;
    }
  }

  /**
   * When speech ends, enter the WAITING state if ambient mode is enabled,
   * allowing the user to reply without touching the mic again.
   */
  public onSpeechEnd(): void {
    if (SovereignSecurityGate.getInstance().isEmergencyStopped()) {
      this.transitionTo("STOPPED");
      return;
    }

    if (this.isAmbientModeActive) {
      this.transitionTo("WAITING");
      this.clearWaitTimer();
      this.waitTimer = setTimeout(() => {
        if (this.state === "WAITING") {
          this.transitionTo("IDLE");
          this.pendingQuestion = null;
        }
      }, this.config.waitWindowMs);
    } else {
      this.transitionTo("IDLE");
    }
  }

  /**
   * Immediate Barge-In: Halts audio synthesis and starts LISTENING immediately.
   */
  public handleBargeIn(): void {
    this.clearWaitTimer();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    this.transitionTo("LISTENING");
  }

  /**
   * Inspects if an incoming short response ("haan", "nahi", "karo") is answering a pending question.
   */
  public resolveContextualAnswer(input: string): { isAnsweringPendingQuestion: boolean; contextualPrompt: string } {
    const raw = input.trim();
    const lower = raw.toLowerCase().replace(/[.,!?]+$/, "");

    if (this.pendingQuestion && (lower === "haan" || lower === "ha" || lower === "yes" || lower === "karo" || lower === "proceed" || lower === "theek hai")) {
      const prompt = `User confirmed yes to pending question: "${this.pendingQuestion}"`;
      this.pendingQuestion = null;
      return { isAnsweringPendingQuestion: true, contextualPrompt: prompt };
    }

    if (this.pendingQuestion && (lower === "nahi" || lower === "no" || lower === "cancel" || lower === "mat karo")) {
      const prompt = `User declined pending question: "${this.pendingQuestion}"`;
      this.pendingQuestion = null;
      return { isAnsweringPendingQuestion: true, contextualPrompt: prompt };
    }

    return { isAnsweringPendingQuestion: false, contextualPrompt: raw };
  }

  /**
   * Global emergency stop interceptor.
   */
  public triggerEmergencyStop(): void {
    this.clearWaitTimer();
    this.pendingQuestion = null;
    this.isAmbientModeActive = false;
    this.transitionTo("STOPPED");
  }

  private clearWaitTimer(): void {
    if (this.waitTimer) {
      clearTimeout(this.waitTimer);
      this.waitTimer = null;
    }
  }
}

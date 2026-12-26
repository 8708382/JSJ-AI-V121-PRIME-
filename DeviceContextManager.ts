/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Device Context Manager
 * Context tracking, safe preference storage, and multi-turn device intent awareness.
 */

export interface DevicePreference {
  preferredLanguage: "en" | "hi" | "hinglish";
  preferredVoice: string;
  autoTorchTimeoutSeconds: number;
  batterySaverThreshold: number;
  hapticFeedback: boolean;
}

export class DeviceContextManager {
  private static instance: DeviceContextManager;
  private lastTargetRecipient?: string;
  private lastExecutedAction?: string;
  private lastBatteryCheck?: { percentage: number; timestamp: number };
  private preferences: DevicePreference = {
    preferredLanguage: "hinglish",
    preferredVoice: "default",
    autoTorchTimeoutSeconds: 60,
    batterySaverThreshold: 20,
    hapticFeedback: true
  };

  private constructor() {}

  public static getInstance(): DeviceContextManager {
    if (!DeviceContextManager.instance) {
      DeviceContextManager.instance = new DeviceContextManager();
    }
    return DeviceContextManager.instance;
  }

  public recordInteraction(action: string, target?: string): void {
    this.lastExecutedAction = action;
    if (target) {
      this.lastTargetRecipient = target;
    }
  }

  public getLastRecipient(): string | undefined {
    return this.lastTargetRecipient;
  }

  public getLastAction(): string | undefined {
    return this.lastExecutedAction;
  }

  public setBatteryCheck(percentage: number): void {
    this.lastBatteryCheck = { percentage, timestamp: Date.now() };
  }

  public getLastBatteryCheck(): { percentage: number; timestamp: number } | undefined {
    return this.lastBatteryCheck;
  }

  public getPreferences(): DevicePreference {
    return { ...this.preferences };
  }

  public updatePreferences(newPrefs: Partial<DevicePreference>): DevicePreference {
    // Security check: Sanitizing any unsafe keys
    const sanitized: Partial<DevicePreference> = {};
    if (newPrefs.preferredLanguage && ["en", "hi", "hinglish"].includes(newPrefs.preferredLanguage)) {
      sanitized.preferredLanguage = newPrefs.preferredLanguage;
    }
    if (newPrefs.preferredVoice) sanitized.preferredVoice = String(newPrefs.preferredVoice).slice(0, 50);
    if (typeof newPrefs.autoTorchTimeoutSeconds === "number") {
      sanitized.autoTorchTimeoutSeconds = Math.max(10, Math.min(600, newPrefs.autoTorchTimeoutSeconds));
    }
    if (typeof newPrefs.batterySaverThreshold === "number") {
      sanitized.batterySaverThreshold = Math.max(5, Math.min(50, newPrefs.batterySaverThreshold));
    }
    if (typeof newPrefs.hapticFeedback === "boolean") sanitized.hapticFeedback = newPrefs.hapticFeedback;

    this.preferences = { ...this.preferences, ...sanitized };
    return this.getPreferences();
  }
}

import { eventBus } from "./EventBus";
import { safeSetLocalStorage, safeGetLocalStorage, pruneOldJSJSessions } from "../services/safeStorage";

export type FailureDomain = "AI" | "IMAGE" | "STORAGE" | "DEVICE" | "NETWORK" | "COMPONENT";

export interface RecoveryAction {
  domain: FailureDomain;
  strategy: string;
  success: boolean;
  message: string;
  timestamp: number;
}

export class RecoveryManager {
  private static instance: RecoveryManager;
  private recoveryHistory: RecoveryAction[] = [];

  private constructor() {}

  public static getInstance(): RecoveryManager {
    if (!RecoveryManager.instance) {
      RecoveryManager.instance = new RecoveryManager();
    }
    return RecoveryManager.instance;
  }

  /**
   * AI Provider Failure Recovery:
   * Recommends or triggers next available fallback provider in order
   */
  public handleAIFailure(failedProvider: string, error: any, availableProviders: string[]): { fallbackProvider: string | null; message: string } {
    const nextProvider = availableProviders.find(p => p !== failedProvider) || null;
    const action: RecoveryAction = {
      domain: "AI",
      strategy: nextProvider ? `Fallback from ${failedProvider} to ${nextProvider}` : "Local offline inference fallback",
      success: Boolean(nextProvider),
      message: `AI provider ${failedProvider} failed. ${nextProvider ? `Routing to fallback ${nextProvider}` : "No remote providers left; switching to offline heuristic core."}`,
      timestamp: Date.now()
    };
    this.recordRecovery(action);
    eventBus.emit("SYSTEM_ERROR", { domain: "AI", failedProvider, error: String(error), action });

    return {
      fallbackProvider: nextProvider,
      message: action.message
    };
  }

  /**
   * Image Generation Recovery:
   * Offers fallback styles or prompt simplification
   */
  public handleImageFailure(prompt: string, error: any): { retryPrompt: string; advice: string } {
    const simplified = prompt.length > 200 ? prompt.slice(0, 180) + "..." : prompt;
    const action: RecoveryAction = {
      domain: "IMAGE",
      strategy: "Prompt simplification and resolution normalization",
      success: true,
      message: "Image pipeline degraded; retrying with normalized prompt parameters.",
      timestamp: Date.now()
    };
    this.recordRecovery(action);
    eventBus.emit("IMAGE_FAILED", { prompt, error: String(error) });

    return {
      retryPrompt: simplified,
      advice: "Try simplifying the prompt or selecting standard resolution."
    };
  }

  /**
   * Storage Quota Exceeded Recovery:
   * Cleans non-critical cache, prunes old sessions, continues in-memory
   */
  public handleStorageFailure(key: string, error: any): boolean {
    try {
      pruneOldJSJSessions();
      const action: RecoveryAction = {
        domain: "STORAGE",
        strategy: "Pruned old sessions and transient caches to free browser storage quota",
        success: true,
        message: `Freed browser local storage for key ${key}`,
        timestamp: Date.now()
      };
      this.recordRecovery(action);
      return true;
    } catch (e) {
      console.warn("[RecoveryManager] Storage recovery failed, staying in-memory:", e);
      return false;
    }
  }

  /**
   * Device Action Failure Recovery
   */
  public handleDeviceFailure(capability: string, error: any): { status: string; advice: string } {
    const errMsg = String(error?.message || error || "").toLowerCase();
    let advice = "Check Android browser device permissions.";
    let status = "FAILED";

    if (errMsg.includes("permission") || errMsg.includes("denied")) {
      status = "PERMISSION_REQUIRED";
      advice = "Please grant camera/torch/device permission in your browser or Android settings.";
    } else if (errMsg.includes("not supported") || errMsg.includes("unsupported")) {
      status = "UNSUPPORTED";
      advice = `Device capability [${capability}] is not hardware-supported on this browser.`;
    }

    const action: RecoveryAction = {
      domain: "DEVICE",
      strategy: "Permission and hardware compatibility classification",
      success: false,
      message: `${capability} action failed: ${advice}`,
      timestamp: Date.now()
    };
    this.recordRecovery(action);
    eventBus.emit("DEVICE_ACTION_FAILED", { capability, error: errMsg, status });

    return { status, advice };
  }

  /**
   * Network Offline Recovery
   */
  public handleNetworkFailure(): { isOnline: boolean; advice: string } {
    const isOnline = typeof navigator !== "undefined" ? navigator.onLine : true;
    const action: RecoveryAction = {
      domain: "NETWORK",
      strategy: "Offline fallback core activation",
      success: true,
      message: isOnline ? "Network latency spike detected; connection active." : "Offline mode active. Using cached offline brain.",
      timestamp: Date.now()
    };
    this.recordRecovery(action);
    return {
      isOnline,
      advice: isOnline ? "Slow network. Retrying request." : "Offline: local tools, device actions, and cached memories remain active."
    };
  }

  private recordRecovery(action: RecoveryAction) {
    this.recoveryHistory.unshift(action);
    if (this.recoveryHistory.length > 50) {
      this.recoveryHistory.pop();
    }
  }

  public getRecoveryHistory(): RecoveryAction[] {
    return [...this.recoveryHistory];
  }
}

export const recoveryManager = RecoveryManager.getInstance();

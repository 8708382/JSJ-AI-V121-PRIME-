/**
 * JSJ AI V112 — Self-Healing Engine
 * Autonomous fault detection, classification, bounded retry, and graceful degradation.
 * Strictly avoids infinite retry loops by imposing bounded circuit breakers.
 */

import { eventBusV112 } from "./EventBusV112";

export type FaultCategory = 
  | "AI_TIMEOUT" 
  | "RATE_LIMIT" 
  | "NETWORK_OFFLINE" 
  | "STORAGE_QUOTA" 
  | "AUTH_INVALID" 
  | "HARDWARE_PERMISSION" 
  | "UNKNOWN_ERROR";

export interface FaultReport {
  id: string;
  subsystem: string;
  category: FaultCategory;
  rawError: string;
  retryAttempt: number;
  maxRetries: number;
  resolved: boolean;
  actionTaken: string;
  timestamp: string;
}

export class SelfHealingEngine {
  private static instance: SelfHealingEngine;
  private faultHistory: FaultReport[] = [];
  private retryTracker: Map<string, number> = new Map(); // key -> retry count
  private readonly MAX_RETRIES = 2; // Strict safety ceiling

  private constructor() {}

  public static getInstance(): SelfHealingEngine {
    if (!SelfHealingEngine.instance) {
      SelfHealingEngine.instance = new SelfHealingEngine();
    }
    return SelfHealingEngine.instance;
  }

  /**
   * Classifies error string or object into deterministic category
   */
  public classifyError(error: any): FaultCategory {
    const msg = (error?.message || String(error || "")).toLowerCase();

    if (msg.includes("timeout") || msg.includes("timed out") || msg.includes("deadline exceeded")) {
      return "AI_TIMEOUT";
    }
    if (msg.includes("429") || msg.includes("rate limit") || msg.includes("quota exceeded") || msg.includes("resource exhausted")) {
      return "RATE_LIMIT";
    }
    if (msg.includes("offline") || msg.includes("failed to fetch") || msg.includes("network error") || msg.includes("enetunreach")) {
      return "NETWORK_OFFLINE";
    }
    if (msg.includes("quota") || msg.includes("storage full") || msg.includes("localstorage")) {
      return "STORAGE_QUOTA";
    }
    if (msg.includes("401") || msg.includes("403") || msg.includes("api key") || msg.includes("unauthorized") || msg.includes("invalid key")) {
      return "AUTH_INVALID";
    }
    if (msg.includes("permission") || msg.includes("notallowederror")) {
      return "HARDWARE_PERMISSION";
    }

    return "UNKNOWN_ERROR";
  }

  /**
   * Heals an execution failure using safe fallback cascading
   */
  public async handleFault<T>(params: {
    subsystem: string;
    actionKey: string;
    error: any;
    primaryFn: () => Promise<T>;
    fallbackFn?: () => Promise<T>;
  }): Promise<{ success: boolean; result?: T; report: FaultReport }> {
    const { subsystem, actionKey, error, primaryFn, fallbackFn } = params;
    const category = this.classifyError(error);
    const currentRetries = this.retryTracker.get(actionKey) || 0;

    eventBusV112.emit("RECOVERY_STARTED", { subsystem, category, retryAttempt: currentRetries });

    // 1. Auth failure: Stop immediately, do not loop
    if (category === "AUTH_INVALID") {
      this.retryTracker.set(actionKey, 0);
      const report: FaultReport = {
        id: `fault_${Date.now()}`,
        subsystem,
        category,
        rawError: error?.message || String(error),
        retryAttempt: currentRetries,
        maxRetries: this.MAX_RETRIES,
        resolved: false,
        actionTaken: "Reported missing or invalid API credentials to user. Stopped immediately to prevent lockout.",
        timestamp: new Date().toISOString()
      };
      this.recordFault(report);
      return { success: false, report };
    }

    // 2. Safe Retry if below ceiling
    if (currentRetries < this.MAX_RETRIES && (category === "AI_TIMEOUT" || category === "RATE_LIMIT")) {
      this.retryTracker.set(actionKey, currentRetries + 1);
      const delay = (currentRetries + 1) * 800;
      await new Promise(r => setTimeout(r, delay));

      try {
        const res = await primaryFn();
        this.retryTracker.set(actionKey, 0);
        const report: FaultReport = {
          id: `fault_${Date.now()}`,
          subsystem,
          category,
          rawError: error?.message || String(error),
          retryAttempt: currentRetries + 1,
          maxRetries: this.MAX_RETRIES,
          resolved: true,
          actionTaken: `Executed safe backoff retry (${delay}ms) successfully.`,
          timestamp: new Date().toISOString()
        };
        this.recordFault(report);
        eventBusV112.emit("RECOVERY_COMPLETED", { subsystem, resolved: true });
        return { success: true, result: res, report };
      } catch (retryErr: any) {
        console.warn(`[SelfHealingEngine] Retry ${currentRetries + 1} failed:`, retryErr);
      }
    }

    // 3. Fallback Cascade if primary retry failed or exhausted
    if (fallbackFn) {
      try {
        const fallbackRes = await fallbackFn();
        this.retryTracker.set(actionKey, 0);
        const report: FaultReport = {
          id: `fault_${Date.now()}`,
          subsystem,
          category,
          rawError: error?.message || String(error),
          retryAttempt: currentRetries,
          maxRetries: this.MAX_RETRIES,
          resolved: true,
          actionTaken: "Engaged safe secondary fallback cascade successfully.",
          timestamp: new Date().toISOString()
        };
        this.recordFault(report);
        eventBusV112.emit("RECOVERY_COMPLETED", { subsystem, resolved: true, fallback: true });
        return { success: true, result: fallbackRes, report };
      } catch (fallbackErr: any) {
        console.warn(`[SelfHealingEngine] Secondary fallback also failed:`, fallbackErr);
      }
    }

    // 4. Clean Unresolved Graceful Reporting
    this.retryTracker.set(actionKey, 0);
    const report: FaultReport = {
      id: `fault_${Date.now()}`,
      subsystem,
      category,
      rawError: error?.message || String(error),
      retryAttempt: currentRetries,
      maxRetries: this.MAX_RETRIES,
      resolved: false,
      actionTaken: "Fault could not be auto-recovered. Graceful degradation response generated.",
      timestamp: new Date().toISOString()
    };
    this.recordFault(report);
    eventBusV112.emit("RECOVERY_COMPLETED", { subsystem, resolved: false });
    return { success: false, report };
  }

  private recordFault(report: FaultReport): void {
    this.faultHistory.unshift(report);
    if (this.faultHistory.length > 50) {
      this.faultHistory.pop();
    }
  }

  public getHistory(): FaultReport[] {
    return [...this.faultHistory];
  }
}

export const selfHealingEngine = SelfHealingEngine.getInstance();

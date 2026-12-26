/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Process Lifecycle Monitor
 * Monitors Android process death, WebView recreation, background suspension,
 * and foreground restoration. Marks interrupted operations as INTERRUPTED
 * rather than falsely claiming success.
 */

import { ProcessLifecycleState } from "./types/reliability";
import { DeviceEventBus } from "../v117/DeviceEventBus";

export interface ActiveInFlightOperation {
  operationId: string;
  action: string;
  startedAt: number;
  status: "IN_FLIGHT" | "INTERRUPTED" | "COMPLETED";
}

export class ProcessLifecycleMonitor {
  private static instance: ProcessLifecycleMonitor;
  private eventBus: DeviceEventBus;

  private currentState: ProcessLifecycleState = "FOREGROUND_ACTIVE";
  private isForeground: boolean = true;
  private inFlightOperations: Map<string, ActiveInFlightOperation> = new Map();
  private lastRecreationTimestamp: number = 0;
  private interruptedCount: number = 0;

  private constructor() {
    this.eventBus = DeviceEventBus.getInstance();
    this.setupBrowserLifecycleHooks();
  }

  public static getInstance(): ProcessLifecycleMonitor {
    if (!ProcessLifecycleMonitor.instance) {
      ProcessLifecycleMonitor.instance = new ProcessLifecycleMonitor();
    }
    return ProcessLifecycleMonitor.instance;
  }

  private setupBrowserLifecycleHooks(): void {
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          this.transitionState("BACKGROUND_SUSPENDED");
          this.isForeground = false;
        } else {
          this.transitionState("FOREGROUND_ACTIVE");
          this.isForeground = true;
        }
      });
    }

    if (typeof window !== "undefined") {
      window.addEventListener("pagehide", () => {
        this.transitionState("TERMINATING");
      });
    }
  }

  public registerInFlight(operationId: string, action: string): void {
    this.inFlightOperations.set(operationId, {
      operationId,
      action,
      startedAt: Date.now(),
      status: "IN_FLIGHT"
    });
  }

  public markCompleted(operationId: string): void {
    this.inFlightOperations.delete(operationId);
  }

  public getState(): ProcessLifecycleState {
    return this.currentState;
  }

  public getIsForeground(): boolean {
    return this.isForeground;
  }

  public getInterruptedCount(): number {
    return this.interruptedCount;
  }

  /**
   * Simulate or handle Android process death / activity kill / WebView refresh
   */
  public handleProcessDeathOrRecreation(): { interruptedOperations: ActiveInFlightOperation[] } {
    this.lastRecreationTimestamp = Date.now();
    this.transitionState("PROCESS_RECREATED");

    const interrupted: ActiveInFlightOperation[] = [];
    for (const [id, op] of this.inFlightOperations.entries()) {
      if (op.status === "IN_FLIGHT") {
        op.status = "INTERRUPTED";
        interrupted.push(op);
        this.interruptedCount++;
      }
    }

    this.inFlightOperations.clear();

    setTimeout(() => {
      this.transitionState("FOREGROUND_ACTIVE");
    }, 500);

    return { interruptedOperations: interrupted };
  }

  /**
   * Simulate or handle WebView restart / reload
   */
  public handleWebViewRestored(): void {
    this.lastRecreationTimestamp = Date.now();
    this.transitionState("WEBVIEW_RESTORED");
    setTimeout(() => {
      this.transitionState("FOREGROUND_ACTIVE");
    }, 400);
  }

  private transitionState(newState: ProcessLifecycleState): void {
    if (this.currentState !== newState) {
      this.currentState = newState;
    }
  }
}

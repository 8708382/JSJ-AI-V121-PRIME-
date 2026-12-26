/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Network Resilience Engine
 * Decouples cloud intelligence from local hardware execution.
 * Ensures offline mode executes safe deterministic hardware actions
 * while gracefully preventing network-dependent calls.
 */

import { NetworkResilienceState } from "./types/reliability";

export class NetworkResilienceEngine {
  private static instance: NetworkResilienceEngine;
  private state: NetworkResilienceState = "ONLINE";
  private simulatedOffline: boolean = false;

  private constructor() {
    this.detectInitialState();
    this.setupListeners();
  }

  public static getInstance(): NetworkResilienceEngine {
    if (!NetworkResilienceEngine.instance) {
      NetworkResilienceEngine.instance = new NetworkResilienceEngine();
    }
    return NetworkResilienceEngine.instance;
  }

  private detectInitialState(): void {
    if (typeof navigator !== "undefined" && typeof navigator.onLine === "boolean") {
      this.state = navigator.onLine ? "ONLINE" : "OFFLINE";
    } else {
      this.state = "ONLINE";
    }
  }

  private setupListeners(): void {
    if (typeof window !== "undefined") {
      window.addEventListener("online", () => {
        this.transitionState("RECOVERING");
        setTimeout(() => this.transitionState("ONLINE"), 1000);
      });
      window.addEventListener("offline", () => {
        this.transitionState("OFFLINE");
      });
    }
  }

  public getState(): NetworkResilienceState {
    if (this.simulatedOffline) return "OFFLINE";
    return this.state;
  }

  public isOnline(): boolean {
    return this.getState() === "ONLINE" || this.getState() === "RECOVERING";
  }

  /**
   * Evaluates if an action is supported offline.
   * Local hardware operations (torch, battery query, app launch, camera) can work offline on native Android.
   * Remote model generation or cloud sync cannot.
   */
  public isActionSupportedOffline(action: string): boolean {
    const offlineSupported = [
      "TOGGLE_TORCH",
      "CHECK_BATTERY",
      "DEVICE_INFO",
      "OPEN_APP",
      "OPEN_CAMERA",
      "GET_CONTACTS",
      "MAKE_CALL",
      "SEND_SMS"
    ];
    return offlineSupported.includes(action.toUpperCase());
  }

  public simulateOffline(offline: boolean): void {
    this.simulatedOffline = offline;
    this.transitionState(offline ? "OFFLINE" : "ONLINE");
  }

  private transitionState(newState: NetworkResilienceState): void {
    this.state = newState;
  }
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Bridge Watchdog
 * Continuous heartbeat monitoring, timeout detection, controlled reconnection,
 * and execution locking for the V116 Android Bridge.
 */

import { BridgeWatchdogState } from "./types/reliability";
import { AndroidBridgeDetector } from "../v116/AndroidBridgeDetector";
import { DeviceEventBus } from "../v117/DeviceEventBus";

export class BridgeWatchdog {
  private static instance: BridgeWatchdog;
  private detector: AndroidBridgeDetector;
  private eventBus: DeviceEventBus;

  private currentState: BridgeWatchdogState = "DISCONNECTED";
  private lastHeartbeatTimestamp: number = 0;
  private heartbeatIntervalMs: number = 2000;
  private timeoutThresholdMs: number = 4000;
  private disconnectCount: number = 0;
  private watchdogTimer: any = null;
  private mockDisconnected: boolean = false;

  private constructor() {
    this.detector = AndroidBridgeDetector.getInstance();
    this.eventBus = DeviceEventBus.getInstance();
    this.checkBridgeStatus();
    this.startHeartbeat();
  }

  public static getInstance(): BridgeWatchdog {
    if (!BridgeWatchdog.instance) {
      BridgeWatchdog.instance = new BridgeWatchdog();
    }
    return BridgeWatchdog.instance;
  }

  public startHeartbeat(): void {
    if (this.watchdogTimer) clearInterval(this.watchdogTimer);
    this.watchdogTimer = setInterval(() => {
      this.tick();
    }, this.heartbeatIntervalMs);
    if (this.watchdogTimer && typeof this.watchdogTimer.unref === "function") {
      this.watchdogTimer.unref();
    }
  }

  public stopHeartbeat(): void {
    if (this.watchdogTimer) {
      clearInterval(this.watchdogTimer);
      this.watchdogTimer = null;
    }
  }

  private tick(): void {
    if (this.mockDisconnected) {
      this.transitionState("DISCONNECTED");
      return;
    }

    const detectorState = this.detector.getState();
    const isPresent = detectorState.bridgeAvailable;

    if (isPresent) {
      this.lastHeartbeatTimestamp = Date.now();
      if (this.currentState === "DISCONNECTED" || this.currentState === "RECONNECTING") {
        this.transitionState("RECOVERED");
        setTimeout(() => this.transitionState("CONNECTED"), 1000);
      } else if (this.currentState !== "RECOVERED") {
        this.transitionState("CONNECTED");
      }
    } else {
      const elapsed = Date.now() - this.lastHeartbeatTimestamp;
      if (elapsed > this.timeoutThresholdMs && this.currentState === "CONNECTED") {
        this.disconnectCount++;
        this.transitionState("DEGRADED");
        setTimeout(() => {
          if (this.currentState === "DEGRADED") {
            this.transitionState("DISCONNECTED");
          }
        }, 1500);
      } else if (this.currentState !== "DEGRADED") {
        this.transitionState("DISCONNECTED");
      }
    }
  }

  public checkBridgeStatus(): BridgeWatchdogState {
    this.tick();
    return this.currentState;
  }

  public getState(): BridgeWatchdogState {
    return this.currentState;
  }

  public getDisconnectCount(): number {
    return this.disconnectCount;
  }

  public getLastHeartbeat(): number {
    return this.lastHeartbeatTimestamp;
  }

  /**
   * Enforce Execution Lock:
   * If bridge is not CONNECTED or RECOVERED, blocks device execution.
   */
  public assertExecutionAllowed(): { allowed: boolean; reason?: string } {
    if (this.mockDisconnected || this.currentState === "DISCONNECTED" || this.currentState === "FAILED") {
      return {
        allowed: false,
        reason: "DEVICE_EXECUTION_BLOCKED: Bridge is currently DISCONNECTED or FAILED."
      };
    }
    if (this.currentState === "DEGRADED" || this.currentState === "RECONNECTING") {
      return {
        allowed: false,
        reason: "DEVICE_EXECUTION_BLOCKED: Bridge state is UNCERTAIN (reconnecting/degraded)."
      };
    }
    return { allowed: true };
  }

  /**
   * Attempt controlled reconnection
   */
  public async attemptReconnect(): Promise<BridgeWatchdogState> {
    this.transitionState("RECONNECTING");
    await new Promise((r) => setTimeout(r, 600));

    if (!this.mockDisconnected && this.detector.getState().bridgeAvailable) {
      this.lastHeartbeatTimestamp = Date.now();
      this.transitionState("RECOVERED");
      setTimeout(() => this.transitionState("CONNECTED"), 500);
      return "RECOVERED";
    }

    this.transitionState("FAILED");
    setTimeout(() => this.transitionState("DISCONNECTED"), 1000);
    return "FAILED";
  }

  private transitionState(newState: BridgeWatchdogState): void {
    if (this.currentState !== newState) {
      const prev = this.currentState;
      this.currentState = newState;
      this.eventBus.emit("DEVICE_BRIDGE_UNAVAILABLE", {
        previous: prev,
        current: newState,
        timestamp: Date.now()
      });
    }
  }

  // Testing & Simulation overrides
  public simulateDisconnect(disconnected: boolean): void {
    this.mockDisconnected = disconnected;
    if (disconnected) {
      this.disconnectCount++;
      this.transitionState("DISCONNECTED");
    } else {
      this.transitionState("CONNECTED");
      this.lastHeartbeatTimestamp = Date.now();
    }
  }
}

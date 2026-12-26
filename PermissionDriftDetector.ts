/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Permission Drift Detector
 * Monitors and intercepts runtime permission changes (GRANTED -> DENIED),
 * immediately updating the capability registry instead of assuming stale state.
 */

import { JSJPermissionManager } from "../v116/JSJPermissionManager";
import { DeviceCapabilityRegistry } from "../v117/DeviceCapabilityRegistry";
import { DeviceEventBus } from "../v117/DeviceEventBus";
import { AndroidPermission } from "../v116/types";

export interface PermissionDriftEvent {
  permission: string;
  previousState: boolean;
  currentState: boolean;
  timestamp: number;
}

export class PermissionDriftDetector {
  private static instance: PermissionDriftDetector;
  private permManager: JSJPermissionManager;
  private capabilityRegistry: DeviceCapabilityRegistry;
  private eventBus: DeviceEventBus;

  private knownPermissions: Map<string, boolean> = new Map();
  private driftHistory: PermissionDriftEvent[] = [];
  private checkIntervalMs: number = 3000;
  private timer: any = null;

  private constructor() {
    this.permManager = JSJPermissionManager.getInstance();
    this.capabilityRegistry = DeviceCapabilityRegistry.getInstance();
    this.eventBus = DeviceEventBus.getInstance();
    this.initializeBaseline();
  }

  public static getInstance(): PermissionDriftDetector {
    if (!PermissionDriftDetector.instance) {
      PermissionDriftDetector.instance = new PermissionDriftDetector();
    }
    return PermissionDriftDetector.instance;
  }

  private initializeBaseline(): void {
    const defaultPermissions: AndroidPermission[] = [
      "CAMERA", "RECORD_AUDIO", "READ_CONTACTS", "CALL_PHONE", "POST_NOTIFICATIONS"
    ];

    for (const perm of defaultPermissions) {
      const state = this.permManager.getPermissionState(perm);
      this.knownPermissions.set(perm, state === "GRANTED");
    }
  }

  public startMonitoring(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = setInterval(() => {
      this.scanForDrift();
    }, this.checkIntervalMs);
  }

  public stopMonitoring(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  /**
   * Scans current permission states and detects runtime revocations or grants
   */
  public scanForDrift(): PermissionDriftEvent[] {
    const detectedDrifts: PermissionDriftEvent[] = [];

    for (const [perm, wasGranted] of this.knownPermissions.entries()) {
      const currentState = this.permManager.getPermissionState(perm as AndroidPermission) === "GRANTED";
      if (wasGranted !== currentState) {
        const drift: PermissionDriftEvent = {
          permission: perm,
          previousState: wasGranted,
          currentState,
          timestamp: Date.now()
        };
        this.driftHistory.push(drift);
        detectedDrifts.push(drift);
        this.knownPermissions.set(perm, currentState);

        // Update capability registry immediately
        this.syncCapabilityForPermission(perm, currentState);

        // Emit drift notification
        this.eventBus.emit("DEVICE_PERMISSION_REQUIRED", {
          drift,
          action: "PERMISSION_DRIFT_INTERCEPTED"
        });
      }
    }

    return detectedDrifts;
  }

  private syncCapabilityForPermission(permission: string, granted: boolean): void {
    if (permission === "CAMERA") {
      this.capabilityRegistry.setCapabilityOverride("camera", granted);
    } else if (permission === "RECORD_AUDIO") {
      this.capabilityRegistry.setCapabilityOverride("voiceService", granted);
    } else if (permission === "READ_CONTACTS") {
      this.capabilityRegistry.setCapabilityOverride("contacts", granted);
    } else if (permission === "CALL_PHONE") {
      this.capabilityRegistry.setCapabilityOverride("calls", granted);
    }
  }

  public getDriftHistory(): PermissionDriftEvent[] {
    return [...this.driftHistory];
  }

  public getKnownPermissions(): Record<string, boolean> {
    const obj: Record<string, boolean> = {};
    for (const [k, v] of this.knownPermissions.entries()) {
      obj[k] = v;
    }
    return obj;
  }

  /**
   * For test suites: simulate runtime permission revocation
   */
  public simulateRuntimeRevocation(permission: AndroidPermission): PermissionDriftEvent {
    const was = this.knownPermissions.get(permission) ?? true;
    const drift: PermissionDriftEvent = {
      permission,
      previousState: was,
      currentState: false,
      timestamp: Date.now()
    };
    this.knownPermissions.set(permission, false);
    this.driftHistory.push(drift);
    this.syncCapabilityForPermission(permission, false);
    return drift;
  }

  public simulateRuntimeGrant(permission: AndroidPermission): PermissionDriftEvent {
    const was = this.knownPermissions.get(permission) ?? false;
    const drift: PermissionDriftEvent = {
      permission,
      previousState: was,
      currentState: true,
      timestamp: Date.now()
    };
    this.knownPermissions.set(permission, true);
    this.driftHistory.push(drift);
    this.syncCapabilityForPermission(permission, true);
    return drift;
  }
}

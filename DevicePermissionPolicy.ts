/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Device Permission Policy
 * Just-in-time runtime permission enforcement building on V116 Permission Manager.
 */

import { JSJPermissionManager } from "../v116/JSJPermissionManager";
import { AndroidPermission } from "../v116/types";
import { AndroidBridgeDetector } from "../v116/AndroidBridgeDetector";

export class DevicePermissionPolicy {
  private static instance: DevicePermissionPolicy;
  private permManager: JSJPermissionManager;
  private detector: AndroidBridgeDetector;
  private overrides: Map<string, boolean> = new Map();

  private constructor() {
    this.permManager = JSJPermissionManager.getInstance();
    this.detector = AndroidBridgeDetector.getInstance();
  }

  public static getInstance(): DevicePermissionPolicy {
    if (!DevicePermissionPolicy.instance) {
      DevicePermissionPolicy.instance = new DevicePermissionPolicy();
    }
    return DevicePermissionPolicy.instance;
  }

  /**
   * Determine required Android permission for a given action.
   */
  public getRequiredPermission(action: string): AndroidPermission | null {
    switch (action) {
      case "OPEN_CAMERA":
        return "CAMERA";
      case "GET_CONTACTS":
        return "READ_CONTACTS";
      case "MAKE_CALL":
        return "CALL_PHONE";
      case "START_VOICE_SERVICE":
        return "RECORD_AUDIO";
      case "SHOW_NOTIFICATION":
        return "POST_NOTIFICATIONS";
      default:
        return null;
    }
  }

  /**
   * Check if the required permission is already granted.
   */
  public isPermissionGranted(actionOrPerm: string): boolean {
    const perm = (this.getRequiredPermission(actionOrPerm) || actionOrPerm) as AndroidPermission;
    if (this.overrides.has(perm)) {
      return Boolean(this.overrides.get(perm));
    }
    return this.permManager.getPermissionState(perm) === "GRANTED";
  }

  /**
   * Request permission JIT (Just-In-Time) when action is initiated.
   */
  public async ensurePermission(action: string): Promise<{ granted: boolean; permission?: AndroidPermission; error?: string }> {
    const required = this.getRequiredPermission(action);
    if (!required) return { granted: true };

    if (this.overrides.has(required)) {
      const isGranted = Boolean(this.overrides.get(required));
      return {
        granted: isGranted,
        permission: required,
        error: isGranted ? undefined : "PERMISSION_DENIED"
      };
    }

    if (this.isPermissionGranted(required)) {
      return { granted: true, permission: required };
    }

    // JIT Request through V116
    const bridgeState = this.detector.getState();
    const res = await this.permManager.requestJustInTime(
      required,
      bridgeState.bridgeAvailable,
      (this.detector as any).simulatedBridge
    );

    return {
      granted: res.granted,
      permission: required,
      error: res.granted ? undefined : "PERMISSION_DENIED"
    };
  }

  /**
   * Override for test suites or simulated profiles
   */
  public setPermissionOverride(perm: string, granted?: boolean): void {
    if (granted === undefined) {
      this.overrides.delete(perm);
    } else {
      this.overrides.set(perm, granted);
    }
  }
}

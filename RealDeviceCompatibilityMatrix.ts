/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Real-Device Compatibility Matrix
 * Evaluates device hardware profiles, Android versions, manufacturer restrictions,
 * and API capabilities to reject unsupported or hazardous operations before execution.
 */

import { RealDeviceProfile } from "./types/reliability";

export class RealDeviceCompatibilityMatrix {
  private static instance: RealDeviceCompatibilityMatrix;
  private currentProfile: RealDeviceProfile;

  private constructor() {
    this.currentProfile = this.createDefaultProfile();
  }

  public static getInstance(): RealDeviceCompatibilityMatrix {
    if (!RealDeviceCompatibilityMatrix.instance) {
      RealDeviceCompatibilityMatrix.instance = new RealDeviceCompatibilityMatrix();
    }
    return RealDeviceCompatibilityMatrix.instance;
  }

  private createDefaultProfile(): RealDeviceProfile {
    return {
      deviceKey: "generic_android_14",
      androidVersion: "14",
      apiLevel: 34,
      manufacturer: "Google",
      model: "Pixel 8 Pro",
      webViewVersion: "128.0.6613.88",
      bridgeVersion: "116.0",
      supportedCapabilities: [
        "CAMERA", "TORCH", "BATTERY", "APPS", "CONTACTS", "CALLS", "SMS", "VOICE"
      ],
      knownRestrictions: [
        "BACKGROUND_CAMERA_RESTRICTED",
        "BATTERY_OPTIMIZER_AGGRESSIVE"
      ],
      maxConcurrency: 3,
      requiresForegroundForCamera: true,
      requiresSpecialBackgroundPermission: false
    };
  }

  public getProfile(): RealDeviceProfile {
    return { ...this.currentProfile };
  }

  public updateProfile(updates: Partial<RealDeviceProfile>): void {
    this.currentProfile = { ...this.currentProfile, ...updates };
  }

  /**
   * Evaluates if a given device action is compatible with the current hardware profile
   */
  public evaluateCompatibility(action: string, isForeground: boolean = true): {
    compatible: boolean;
    reason?: string;
  } {
    const act = action.toUpperCase();

    // Check minimum API level
    if (this.currentProfile.apiLevel < 26) {
      return {
        compatible: false,
        reason: `Unsupported Android API level (${this.currentProfile.apiLevel}). Minimum supported API level is 26 (Android 8.0).`
      };
    }

    // Camera requires foreground on API 28+ (Android 9 Pie+)
    if (act.includes("CAMERA") && this.currentProfile.requiresForegroundForCamera && !isForeground) {
      return {
        compatible: false,
        reason: `Camera cannot be activated while application is in the background (Android API ${this.currentProfile.apiLevel} security policy).`
      };
    }

    return { compatible: true };
  }
}

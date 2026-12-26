/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Device Capability Registry
 * Dynamic discovery and honest tracking of physical device capabilities.
 */

import { DeviceCapabilityMap } from "./types/device";
import { AndroidBridgeDetector } from "../v116/AndroidBridgeDetector";

export class DeviceCapabilityRegistry {
  private static instance: DeviceCapabilityRegistry;
  private detector: AndroidBridgeDetector;
  private customOverrides: Partial<DeviceCapabilityMap> = {};

  private constructor() {
    this.detector = AndroidBridgeDetector.getInstance();
  }

  public static getInstance(): DeviceCapabilityRegistry {
    if (!DeviceCapabilityRegistry.instance) {
      DeviceCapabilityRegistry.instance = new DeviceCapabilityRegistry();
    }
    return DeviceCapabilityRegistry.instance;
  }

  /**
   * Discover and return current device capabilities based on environment.
   * Truthful discovery: browser sandbox does NOT simulate native hardware.
   */
  public getCapabilities(): DeviceCapabilityMap {
    const bridgeState = this.detector.getState();
    const isNative = (bridgeState.environment === "ANDROID" || bridgeState.environment === "SIMULATED") && bridgeState.bridgeAvailable;

    const baseCapabilities: DeviceCapabilityMap = {
      camera: isNative,
      torch: isNative,
      battery: isNative,
      contacts: isNative,
      calls: isNative,
      sms: isNative,
      apps: isNative,
      nativeAndroid: isNative,
      voiceService: true, // Voice cognitive logic available; physical foreground service requires bridge
      taskGraph: true,
      hitlApproval: true
    };

    return {
      ...baseCapabilities,
      ...this.customOverrides
    };
  }

  public isCapabilityAvailable(capability: keyof DeviceCapabilityMap): boolean {
    const caps = this.getCapabilities();
    return Boolean(caps[capability]);
  }

  public setCapabilityOverride(cap: keyof DeviceCapabilityMap, available: boolean): void {
    this.customOverrides[cap] = available;
  }

  public clearOverrides(): void {
    this.customOverrides = {};
  }
}

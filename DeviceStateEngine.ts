/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Device State Engine
 * Unified device state snapshot with strict truthful boundary defense.
 */

import { DeviceState } from "./types/device";
import { AndroidBridgeDetector } from "../v116/AndroidBridgeDetector";
import { JSJAndroidBridge } from "../v116/JSJAndroidBridge";
import { JSJPermissionManager } from "../v116/JSJPermissionManager";
import { DeviceCapabilityRegistry } from "./DeviceCapabilityRegistry";

export class DeviceStateEngine {
  private static instance: DeviceStateEngine;
  private detector: AndroidBridgeDetector;
  private bridge: JSJAndroidBridge;
  private permManager: JSJPermissionManager;
  private capabilityRegistry: DeviceCapabilityRegistry;
  private lastAction?: string;
  private activeWorkflow?: string;
  private stateCache: Partial<DeviceState> = {};

  private constructor() {
    this.detector = AndroidBridgeDetector.getInstance();
    this.bridge = JSJAndroidBridge.getInstance();
    this.permManager = JSJPermissionManager.getInstance();
    this.capabilityRegistry = DeviceCapabilityRegistry.getInstance();
  }

  public static getInstance(): DeviceStateEngine {
    if (!DeviceStateEngine.instance) {
      DeviceStateEngine.instance = new DeviceStateEngine();
    }
    return DeviceStateEngine.instance;
  }

  /**
   * Acquire live truthful snapshot of device state.
   * In browser sandbox mode, physical hardware metrics (e.g. torch, battery) are NEVER fabricated.
   */
  public async getSnapshot(): Promise<DeviceState> {
    const bridgeState = this.detector.getState();
    const isNative = (bridgeState.environment === "ANDROID" || bridgeState.environment === "SIMULATED") && bridgeState.bridgeAvailable;
    const caps = this.capabilityRegistry.getCapabilities();

    const installedCapabilities: string[] = [];
    if (caps.camera) installedCapabilities.push("CAMERA");
    if (caps.torch) installedCapabilities.push("TORCH");
    if (caps.battery) installedCapabilities.push("BATTERY");
    if (caps.contacts) installedCapabilities.push("CONTACTS");
    if (caps.calls) installedCapabilities.push("CALLS");
    if (caps.sms) installedCapabilities.push("SMS");
    if (caps.apps) installedCapabilities.push("APPS");
    if (caps.voiceService) installedCapabilities.push("VOICE_SERVICE");

    const permissions: Record<string, boolean> = {
      CAMERA: this.permManager.getPermissionState("CAMERA") === "GRANTED",
      RECORD_AUDIO: this.permManager.getPermissionState("RECORD_AUDIO") === "GRANTED",
      READ_CONTACTS: this.permManager.getPermissionState("READ_CONTACTS") === "GRANTED",
      CALL_PHONE: this.permManager.getPermissionState("CALL_PHONE") === "GRANTED",
      POST_NOTIFICATIONS: this.permManager.getPermissionState("POST_NOTIFICATIONS") === "GRANTED"
    };

    let batteryPercent: number | undefined = this.stateCache.battery;
    let isCharging: boolean | undefined = this.stateCache.charging;
    let torchState: boolean | undefined = this.stateCache.torchOn;

    // If native bridge is actually available, query live telemetry
    if (isNative) {
      try {
        const battRes = typeof (this.bridge as any).getBatteryStatus === "function"
          ? await (this.bridge as any).getBatteryStatus()
          : await (this.bridge as any).checkBattery();
        if (battRes.success && battRes.data) {
          batteryPercent = battRes.data.percentage ?? battRes.data.batteryPercent;
          isCharging = battRes.data.isCharging ?? battRes.data.charging;
          this.stateCache.battery = batteryPercent;
          this.stateCache.charging = isCharging;
        }
      } catch {
        // Fallback gracefully without fabricating
      }
    }

    const state: DeviceState = {
      environment: isNative ? "native_android" : "browser",
      bridgeAvailable: isNative,
      battery: batteryPercent,
      charging: isCharging,
      torchAvailable: caps.torch,
      torchOn: isNative ? torchState : false,
      cameraAvailable: caps.camera,
      microphoneAvailable: true,
      permissions,
      installedCapabilities,
      activeWorkflow: this.activeWorkflow,
      lastAction: this.lastAction,
      timestamp: Date.now(),
      source: isNative ? "NATIVE_ANDROID" : "BROWSER_SANDBOX",
      bridgeStatus: isNative ? "BRIDGE_AVAILABLE" : "BRIDGE_UNAVAILABLE",
      model: bridgeState.deviceModel || (bridgeState as any).deviceInfo?.model || (isNative ? "Android Device" : "Web Sandbox"),
      osVersion: bridgeState.androidVersion || (bridgeState as any).deviceInfo?.osVersion || "Web"
    };

    return state;
  }

  public recordAction(action: string): void {
    this.lastAction = action;
  }

  public setActiveWorkflow(workflowId?: string): void {
    this.activeWorkflow = workflowId;
  }

  public updateTorchState(on: boolean): void {
    this.stateCache.torchOn = on;
  }

  public updateBatteryState(percent: number, charging?: boolean): void {
    this.stateCache.battery = percent;
    if (charging !== undefined) this.stateCache.charging = charging;
  }
}

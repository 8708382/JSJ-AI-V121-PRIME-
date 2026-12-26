/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V116 — Android Bridge Detector
 * Reliably detects whether the client is running inside a physical Android
 * APK WebView with the verified JSJAndroidBridge interface, or in a standard Web Browser.
 */

import { AndroidBridgeDetectorState, DeviceActionType, AndroidPermission, PermissionState } from "./types";
import { JSJPermissionManager } from "./JSJPermissionManager";

export class AndroidBridgeDetector {
  private static instance: AndroidBridgeDetector;
  private state: AndroidBridgeDetectorState;
  private listeners: Set<(state: AndroidBridgeDetectorState) => void> = new Set();
  private simulatedBridge: any = null;

  private constructor() {
    this.state = this.detectCurrentEnvironment();
    if (typeof window !== "undefined") {
      // Monitor DOM / window lifecycle for delayed JSInterface injections
      window.addEventListener("load", () => this.refresh());
      // Periodically check in the first 5 seconds after mount
      let checks = 0;
      const interval = setInterval(() => {
        checks++;
        this.refresh();
        if (checks > 10 || this.state.bridgeAvailable) {
          clearInterval(interval);
        }
      }, 500);
    }
  }

  public static getInstance(): AndroidBridgeDetector {
    if (!AndroidBridgeDetector.instance) {
      AndroidBridgeDetector.instance = new AndroidBridgeDetector();
    }
    return AndroidBridgeDetector.instance;
  }

  /**
   * Evaluates the current runtime environment truthfully.
   */
  public detectCurrentEnvironment(): AndroidBridgeDetectorState {
    const isClient = typeof window !== "undefined";
    const permissionManager = JSJPermissionManager.getInstance();

    if (!isClient && !this.simulatedBridge) {
      return {
        environment: "WEB",
        bridgeAvailable: false,
        bridgeVersion: "116.0",
        hardwareExecution: false,
        executionMode: "BROWSER_RESTRICTED",
        permissions: permissionManager.getAllPermissions(),
        capabilities: []
      };
    }

    const win = isClient ? (window as any) : {};
    const nativeBridge = this.simulatedBridge || win.JSJAndroidBridge || win.AndroidBridge || null;

    // Check for Android User-Agent signatures (Chrome Mobile / WebView)
    const ua = (isClient && navigator && navigator.userAgent) ? navigator.userAgent : "";
    const isAndroidUA = /Android/i.test(ua);
    const isWebView = isAndroidUA && (
      /wv/.test(ua) || 
      /Version\/[0-9.]+\s+(?:Chrome\/[0-9.]+\s+)?(?:Mobile\s+)?Safari\/[0-9.]+/i.test(ua) ||
      !!nativeBridge
    );

    if (nativeBridge) {
      let bridgeVersion = "116.0";
      try {
        if (typeof nativeBridge.getVersion === "function") {
          bridgeVersion = nativeBridge.getVersion();
        } else if (nativeBridge.version) {
          bridgeVersion = String(nativeBridge.version);
        }
      } catch (e) {
        console.warn("[AndroidBridgeDetector] getVersion query error:", e);
      }

      let detectedModel = "Android Physical Device";
      let androidVer = "14.0";
      try {
        if (typeof nativeBridge.getDeviceInfo === "function") {
          const info = nativeBridge.getDeviceInfo();
          const parsed = typeof info === "string" ? JSON.parse(info) : info;
          detectedModel = parsed.model || detectedModel;
          androidVer = parsed.osVersion || androidVer;
        }
      } catch {}

      const allCapabilities: DeviceActionType[] = [
        "OPEN_CAMERA",
        "TOGGLE_TORCH",
        "CHECK_BATTERY",
        "DEVICE_INFO",
        "OPEN_APP",
        "GET_CONTACTS",
        "MAKE_CALL",
        "SEND_SMS",
        "SHARE_TEXT",
        "SHOW_NOTIFICATION",
        "START_VOICE_SERVICE",
        "STOP_VOICE_SERVICE",
        "SEND_MESSAGE"
      ];

      return {
        environment: "ANDROID",
        bridgeAvailable: true,
        bridgeVersion,
        hardwareExecution: true,
        executionMode: "NATIVE_DIRECT",
        permissions: permissionManager.getAllPermissions(),
        capabilities: allCapabilities,
        deviceModel: detectedModel,
        androidVersion: androidVer,
        connectedAt: new Date().toISOString()
      };
    }

    // Pure Web Browser environment
    return {
      environment: "WEB",
      bridgeAvailable: false,
      bridgeVersion: "116.0",
      hardwareExecution: false,
      executionMode: "BROWSER_RESTRICTED",
      permissions: permissionManager.getAllPermissions(),
      capabilities: []
    };
  }

  public getState(): AndroidBridgeDetectorState {
    return { ...this.state };
  }

  public refresh(): AndroidBridgeDetectorState {
    const fresh = this.detectCurrentEnvironment();
    const changed = JSON.stringify(fresh) !== JSON.stringify(this.state);
    this.state = fresh;
    if (changed) {
      this.notify();
    }
    return this.state;
  }

  public subscribe(cb: (state: AndroidBridgeDetectorState) => void): () => void {
    this.listeners.add(cb);
    cb({ ...this.state });
    return () => this.listeners.delete(cb);
  }

  private notify() {
    const copy = { ...this.state };
    this.listeners.forEach(cb => {
      try { cb(copy); } catch (e) { console.error("[AndroidBridgeDetector] Listener error:", e); }
    });
  }

  /**
   * For automated test suites: allows simulating an active Android Bridge
   */
  public setSimulatedBridge(bridge: any): void {
    this.simulatedBridge = bridge;
    this.refresh();
  }

  public clearSimulatedBridge(): void {
    this.simulatedBridge = null;
    this.refresh();
  }
}

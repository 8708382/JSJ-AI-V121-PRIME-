/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V116 — Just-In-Time Android Permission Manager
 * Strictly requests permissions only at the point of action need.
 * Never floods user with bulk prompts at startup.
 */

import { AndroidPermission, PermissionState } from "./types";

export class JSJPermissionManager {
  private static instance: JSJPermissionManager;
  private permissions: Record<AndroidPermission, PermissionState> = {
    CAMERA: "NOT_REQUESTED",
    RECORD_AUDIO: "NOT_REQUESTED",
    READ_CONTACTS: "NOT_REQUESTED",
    CALL_PHONE: "NOT_REQUESTED",
    POST_NOTIFICATIONS: "NOT_REQUESTED",
    USE_BIOMETRIC: "NOT_REQUESTED",
    BLUETOOTH: "NOT_REQUESTED"
  };

  private listeners: Set<(permissions: Record<AndroidPermission, PermissionState>) => void> = new Set();

  private constructor() {}

  public static getInstance(): JSJPermissionManager {
    if (!JSJPermissionManager.instance) {
      JSJPermissionManager.instance = new JSJPermissionManager();
    }
    return JSJPermissionManager.instance;
  }

  public subscribe(cb: (permissions: Record<AndroidPermission, PermissionState>) => void): () => void {
    this.listeners.add(cb);
    cb({ ...this.permissions });
    return () => this.listeners.delete(cb);
  }

  private notify() {
    const copy = { ...this.permissions };
    this.listeners.forEach(cb => {
      try { cb(copy); } catch (e) { console.error("[JSJPermissionManager] Listener error:", e); }
    });
  }

  public getPermissionState(perm: AndroidPermission): PermissionState {
    return this.permissions[perm] || "NOT_REQUESTED";
  }

  public getAllPermissions(): Record<AndroidPermission, PermissionState> {
    return { ...this.permissions };
  }

  public setPermissionState(perm: AndroidPermission, state: PermissionState): void {
    this.permissions[perm] = state;
    this.notify();
  }

  /**
   * Just-in-Time Permission Request
   * Invoked strictly when an action requiring that permission is dispatched.
   */
  public async requestJustInTime(
    perm: AndroidPermission,
    bridgeAvailable: boolean,
    nativeBridgeHandle?: any
  ): Promise<{ granted: boolean; state: PermissionState; reason?: string }> {
    // 1. If Native Android Bridge exists with permission hook
    if (bridgeAvailable && nativeBridgeHandle && typeof nativeBridgeHandle.requestPermission === "function") {
      try {
        const rawRes = nativeBridgeHandle.requestPermission(perm);
        let isGranted = rawRes === true || rawRes === "GRANTED" || rawRes === 1;
        if (!isGranted && typeof rawRes === "string") {
          try {
            const parsed = JSON.parse(rawRes);
            if (parsed.granted === true || parsed.state === "GRANTED") isGranted = true;
          } catch {}
        }
        const newState: PermissionState = isGranted ? "GRANTED" : "DENIED";
        this.setPermissionState(perm, newState);
        return { granted: isGranted, state: newState };
      } catch (err: any) {
        this.setPermissionState(perm, "DENIED");
        return { granted: false, state: "DENIED", reason: err?.message || "Bridge permission query failed" };
      }
    }

    // 2. Browser Fallback (truthful querying where Web Standards support it)
    if (typeof window !== "undefined") {
      if (perm === "CAMERA" && navigator.mediaDevices?.getUserMedia) {
        try {
          // Check if already allowed or prompt user via mediaDevices
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          stream.getTracks().forEach(t => t.stop());
          this.setPermissionState(perm, "GRANTED");
          return { granted: true, state: "GRANTED" };
        } catch (e: any) {
          this.setPermissionState(perm, "DENIED");
          return { granted: false, state: "DENIED", reason: "Web Camera access denied by user or policy" };
        }
      }

      if (perm === "RECORD_AUDIO" && navigator.mediaDevices?.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          stream.getTracks().forEach(t => t.stop());
          this.setPermissionState(perm, "GRANTED");
          return { granted: true, state: "GRANTED" };
        } catch (e: any) {
          this.setPermissionState(perm, "DENIED");
          return { granted: false, state: "DENIED", reason: "Web Microphone access denied by user or policy" };
        }
      }

      if (perm === "POST_NOTIFICATIONS" && typeof Notification !== "undefined") {
        try {
          const status = await Notification.requestPermission();
          const newState: PermissionState = status === "granted" ? "GRANTED" : "DENIED";
          this.setPermissionState(perm, newState);
          return { granted: newState === "GRANTED", state: newState };
        } catch (e: any) {
          this.setPermissionState(perm, "DENIED");
          return { granted: false, state: "DENIED", reason: e?.message || "Web Notification request failed" };
        }
      }
    }

    // Native telephony/contacts permissions do not exist in standard browser environments
    const fallbackState: PermissionState = bridgeAvailable ? "NOT_REQUESTED" : "UNAVAILABLE";
    this.setPermissionState(perm, fallbackState);
    return {
      granted: false,
      state: fallbackState,
      reason: `Permission [${perm}] requires physical Android OS environment with Native Bridge.`
    };
  }
}

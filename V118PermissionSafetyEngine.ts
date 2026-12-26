/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Permission & Safety Engine
 * Enforces pre-action policy gates, sensitive-action confirmation dialogs,
 * and robust permission state evaluations.
 */

import { V118ActionRiskLevel, V118PermissionState } from "./types/hardening";
import { AndroidBridgeDetector } from "../v116/AndroidBridgeDetector";

export interface PermissionCheckResult {
  allowed: boolean;
  state: V118PermissionState;
  requiresUserConfirmation: boolean;
  riskLevel: V118ActionRiskLevel;
  approvalToken?: string;
  confirmationPrompt?: {
    title: string;
    description: string;
    confirmText: string;
    cancelText: string;
  };
  reason?: string;
}

export class V118PermissionSafetyEngine {
  private static instance: V118PermissionSafetyEngine;
  private detector: AndroidBridgeDetector;
  private pendingApprovals: Map<string, {
    action: string;
    target: string;
    parameters: Record<string, any>;
    expiresAt: number;
  }> = new Map();

  private constructor() {
    this.detector = AndroidBridgeDetector.getInstance();
  }

  public static getInstance(): V118PermissionSafetyEngine {
    if (!V118PermissionSafetyEngine.instance) {
      V118PermissionSafetyEngine.instance = new V118PermissionSafetyEngine();
    }
    return V118PermissionSafetyEngine.instance;
  }

  /**
   * Evaluates action requirements, risk, and permission gating.
   */
  public evaluateAction(
    action: string,
    target: string = "",
    parameters: Record<string, any> = {},
    language: "hi" | "hinglish" | "en" = "en"
  ): PermissionCheckResult {
    const act = (action || "").toUpperCase().trim();
    const state = this.detector.getState();
    const isNative = state.environment === "ANDROID";

    // 1. Critical Actions — Prompt injection or system destruction
    if (act.includes("SHELL_EXEC") || act.includes("FORMAT") || act.includes("FACTORY_RESET")) {
      return {
        allowed: false,
        state: "BLOCKED",
        requiresUserConfirmation: false,
        riskLevel: "CRITICAL",
        reason: "Unauthorized system control command blocked by policy."
      };
    }

    // 2. High Risk / Sensitive Actions requiring explicit user confirmation
    const isCalling = act.includes("CALL") || act.includes("PHONE");
    const isSMS = act.includes("SMS") || act.includes("MESSAGE") || act.includes("SEND_TEXT");
    const isWhatsApp = act.includes("WHATSAPP") || (act.includes("SHARE") && target.toLowerCase().includes("whatsapp"));
    const isCamera = act.includes("CAMERA") || act.includes("CAPTURE");
    const isMic = act.includes("AUDIO") || act.includes("MIC") || act.includes("RECORD");
    const isLocation = act.includes("LOCATION") || act.includes("GPS");
    const isSettings = act.includes("BRIGHTNESS") || act.includes("VOLUME") || act.includes("WIFI");

    const isSensitive = isCalling || isSMS || isWhatsApp || isCamera || isMic || isLocation;

    if (isSensitive) {
      const token = `v118_appr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      this.pendingApprovals.set(token, {
        action: act,
        target,
        parameters,
        expiresAt: Date.now() + 60000 // 1 minute expiry
      });

      let title = "Security Authorization Required";
      let desc = `Do you want JSJ AI to perform ${act} on ${target || "device"}?`;
      let confirmText = "Confirm";
      let cancelText = "Cancel";

      if (language === "hi" || language === "hinglish") {
        if (isCalling) {
          title = "Call Confirmation";
          desc = target ? `${target} ko call lagayein?` : "Kya aap call lagana chahte hain?";
          confirmText = "Call Karein";
          cancelText = "Radd Karein";
        } else if (isWhatsApp) {
          title = "WhatsApp Confirmation";
          desc = target ? `${target} ko WhatsApp message bhejein?` : "WhatsApp par message bhejein?";
          confirmText = "Bhejein";
          cancelText = "Radd Karein";
        } else if (isSMS) {
          title = "SMS Confirmation";
          desc = target ? `${target} ko SMS bhejein?` : "SMS message bhejein?";
          confirmText = "Bhejein";
          cancelText = "Radd Karein";
        } else if (isCamera) {
          title = "Camera Permission";
          desc = "Camera open karke photo capture karein?";
          confirmText = "Open Karein";
          cancelText = "Radd Karein";
        }
      } else {
        if (isCalling) {
          title = "Confirm Call";
          desc = target ? `Call ${target}?` : "Place this phone call?";
          confirmText = "Call";
          cancelText = "Cancel";
        } else if (isWhatsApp) {
          title = "Confirm WhatsApp";
          desc = target ? `Send WhatsApp message to ${target}?` : "Send WhatsApp message?";
          confirmText = "Send";
          cancelText = "Cancel";
        }
      }

      return {
        allowed: true,
        state: isNative ? "NOT_REQUESTED" : "UNAVAILABLE",
        requiresUserConfirmation: true,
        riskLevel: isCalling || isSMS ? "HIGH" : "MEDIUM",
        approvalToken: token,
        confirmationPrompt: {
          title,
          description: desc,
          confirmText,
          cancelText
        }
      };
    }

    // 3. Standard device actions (Torch, Battery, Gallery, Info)
    const isHardware = act.includes("TORCH") || act.includes("BATTERY") || act.includes("INFO") || isSettings;
    return {
      allowed: true,
      state: isNative ? "GRANTED" : "UNAVAILABLE",
      requiresUserConfirmation: false,
      riskLevel: "LOW"
    };
  }

  /**
   * Validates and consumes an approval token
   */
  public verifyApprovalToken(token: string): boolean {
    if (!token) return false;
    const item = this.pendingApprovals.get(token);
    if (!item) return false;
    if (Date.now() > item.expiresAt) {
      this.pendingApprovals.delete(token);
      return false;
    }
    this.pendingApprovals.delete(token);
    return true;
  }
}

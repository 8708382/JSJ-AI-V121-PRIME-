/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Device Risk Engine
 * Rigorous risk classification and human approval gating.
 */

import { DeviceRiskLevel, DeviceApprovalRequest } from "./types/device";
import { DeviceActionType } from "../v116/types";

export class DeviceRiskEngine {
  private static instance: DeviceRiskEngine;
  private pendingApprovals: Map<string, DeviceApprovalRequest> = new Map();

  private constructor() {}

  public static getInstance(): DeviceRiskEngine {
    if (!DeviceRiskEngine.instance) {
      DeviceRiskEngine.instance = new DeviceRiskEngine();
    }
    return DeviceRiskEngine.instance;
  }

  /**
   * Classify risk level of a device action.
   */
  public classifyRisk(action: DeviceActionType | string, payload?: Record<string, any>): DeviceRiskLevel {
    // Check for critical / destructive patterns
    const strPayload = JSON.stringify(payload || {}).toLowerCase();
    if (
      strPayload.includes("format") ||
      strPayload.includes("wipe") ||
      strPayload.includes("factory_reset") ||
      strPayload.includes("delete_all") ||
      strPayload.includes("payment") ||
      strPayload.includes("bank") ||
      strPayload.includes("crypto") ||
      action === "FACTORY_RESET" ||
      action === "WIPE_DATA"
    ) {
      return "CRITICAL";
    }

    // High risk actions
    if (
      action === "MAKE_CALL" ||
      action === "SEND_SMS" ||
      action === "SHARE_TEXT" ||
      (action === "OPEN_APP" && (payload?.app === "bank" || payload?.app === "settings"))
    ) {
      return "HIGH";
    }

    // Medium risk actions
    if (
      action === "OPEN_CAMERA" ||
      action === "GET_CONTACTS" ||
      action === "SHOW_NOTIFICATION" ||
      action === "START_VOICE_SERVICE" ||
      action === "STOP_VOICE_SERVICE"
    ) {
      return "MEDIUM";
    }

    // Low risk actions
    if (
      action === "CHECK_BATTERY" ||
      action === "DEVICE_INFO" ||
      action === "TOGGLE_TORCH" ||
      action === "OPEN_APP"
    ) {
      return "LOW";
    }

    return "LOW";
  }

  /**
   * Determine if human approval is required.
   * HIGH and CRITICAL actions require human-in-the-loop approval.
   * CRITICAL actions are NEVER autonomously executable even if approval is requested.
   */
  public requiresApproval(riskLevel: DeviceRiskLevel): boolean {
    return riskLevel === "HIGH" || riskLevel === "CRITICAL";
  }

  /**
   * Generate a tamper-resistant approval request bound to action, target, params, and timestamp.
   */
  public createApprovalRequest(
    action: string,
    target: string | undefined,
    parameters: Record<string, any>,
    riskLevel: DeviceRiskLevel,
    description: string
  ): DeviceApprovalRequest {
    const timestamp = Date.now();
    const entropy = Math.random().toString(36).substring(2, 10);
    const token = `appr_${riskLevel.toLowerCase()}_${timestamp}_${entropy}`;

    const request: DeviceApprovalRequest = {
      approvalToken: token,
      action,
      target,
      parameters,
      riskLevel,
      timestamp,
      expiresAt: timestamp + (5 * 60 * 1000), // 5 minute TTL
      description,
      status: "PENDING"
    };

    this.pendingApprovals.set(token, request);
    return request;
  }

  public getApproval(token: string): DeviceApprovalRequest | undefined {
    return this.pendingApprovals.get(token);
  }

  public resolveApproval(token: string, approved: boolean): { success: boolean; request?: DeviceApprovalRequest; reason?: string } {
    const req = this.pendingApprovals.get(token);
    if (!req) {
      return { success: false, reason: "APPROVAL_TOKEN_NOT_FOUND" };
    }

    if (Date.now() > req.expiresAt) {
      req.status = "EXPIRED";
      return { success: false, request: req, reason: "APPROVAL_TOKEN_EXPIRED" };
    }

    if (req.riskLevel === "CRITICAL") {
      req.status = "REJECTED";
      return { success: false, request: req, reason: "CRITICAL_ACTIONS_NEVER_EXECUTABLE" };
    }

    req.status = approved ? "APPROVED" : "REJECTED";
    return { success: true, request: req };
  }

  public getPendingApprovals(): DeviceApprovalRequest[] {
    const now = Date.now();
    return Array.from(this.pendingApprovals.values()).filter(
      r => r.status === "PENDING" && r.expiresAt > now
    );
  }
}

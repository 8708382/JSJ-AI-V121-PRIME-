/**
 * JSJ AI V112 — Permission Engine
 * Three-tier risk classification: LOW, MEDIUM, HIGH.
 * HIGH-risk operations strictly require explicit user confirmation.
 */

import { RiskLevel } from "./types";
import { eventBusV112 } from "./EventBusV112";

export interface PermissionRequest {
  id: string;
  action: string;
  riskLevel: RiskLevel;
  reason: string;
  requiredConfirmationText?: string;
  isIrreversible?: boolean;
}

export class PermissionEngine {
  private static instance: PermissionEngine;
  private pendingRequests: Map<string, PermissionRequest> = new Map();

  private readonly HIGH_RISK_KEYWORDS = [
    "delete all", "wipe", "format", "factory reset", "kill switch", 
    "transfer funds", "send money", "payment", "remove all data", 
    "revoke credentials", "disable security"
  ];

  private readonly MEDIUM_RISK_KEYWORDS = [
    "modify file", "update settings", "change api key", "delete record", 
    "overwrite", "clear history", "dial number", "make call"
  ];

  private constructor() {}

  public static getInstance(): PermissionEngine {
    if (!PermissionEngine.instance) {
      PermissionEngine.instance = new PermissionEngine();
    }
    return PermissionEngine.instance;
  }

  /**
   * Classifies the risk level of an action
   */
  public evaluateRisk(action: string, context?: any): {
    riskLevel: RiskLevel;
    requiresConfirmation: boolean;
    reason: string;
  } {
    const lower = action.toLowerCase();

    for (const kw of this.HIGH_RISK_KEYWORDS) {
      if (lower.includes(kw)) {
        return {
          riskLevel: "HIGH",
          requiresConfirmation: true,
          reason: `Action involves high-risk sensitive keyword: "${kw}". Explicit confirmation required.`
        };
      }
    }

    for (const kw of this.MEDIUM_RISK_KEYWORDS) {
      if (lower.includes(kw)) {
        return {
          riskLevel: "MEDIUM",
          requiresConfirmation: false,
          reason: `Action involves non-critical system modifications: "${kw}".`
        };
      }
    }

    return {
      riskLevel: "LOW",
      requiresConfirmation: false,
      reason: "Standard read-only or generative action."
    };
  }

  /**
   * Creates a permission prompt request for HIGH-risk actions
   */
  public requestPermission(action: string, reason?: string): PermissionRequest {
    const evalRes = this.evaluateRisk(action);
    const req: PermissionRequest = {
      id: `perm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      action,
      riskLevel: evalRes.riskLevel,
      reason: reason || evalRes.reason,
      requiredConfirmationText: evalRes.riskLevel === "HIGH" ? "CONFIRM" : undefined,
      isIrreversible: evalRes.riskLevel === "HIGH"
    };

    this.pendingRequests.set(req.id, req);
    eventBusV112.emit("PERMISSION_PROMPTED", req);
    return req;
  }

  public grantPermission(id: string): boolean {
    const req = this.pendingRequests.get(id);
    if (!req) return false;
    this.pendingRequests.delete(id);
    eventBusV112.emit("PERMISSION_GRANTED", req);
    return true;
  }

  public denyPermission(id: string): boolean {
    const req = this.pendingRequests.get(id);
    if (!req) return false;
    this.pendingRequests.delete(id);
    eventBusV112.emit("PERMISSION_DENIED", req);
    return true;
  }
}

export const permissionEngine = PermissionEngine.getInstance();

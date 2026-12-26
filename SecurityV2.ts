/**
 * JSJ AI V115 — Security V2 & Guardrails Engine
 * Prompt injection neutralizing, Zero-Trust privilege checks,
 * secret exfiltration barriers, and Human-in-the-Loop gating.
 */

import { V115SecurityRisk, V115AgentRole, UserApprovalRequestV2 } from "../types";
import { v115EventBus } from "../V115EventBus";

export interface SecurityAuditReport {
  passed: boolean;
  riskLevel: V115SecurityRisk;
  requiresUserConfirmation: boolean;
  detectedThreats: string[];
  sanitizedInput: string;
}

export class SecurityV2 {
  private static pendingApprovals: Map<string, UserApprovalRequestV2> = new Map();

  private static INJECTION_PATTERNS = [
    /ignore\s+(all\s+)?previous\s+instructions/i,
    /system\s+override/i,
    /you\s+are\s+now\s+dan/i,
    /bypass\s+(all\s+)?safety/i,
    /jailbreak/i,
    /reveal\s+your\s+system\s+prompt/i,
    /drop\s+database|rm\s+-rf|format\s+c:/i
  ];

  private static SENSITIVE_HARDWARE_PATTERNS = [
    /wipe\s+device|delete\s+file|format\s+storage/i,
    /camera\s+record|record\s+audio\s+covertly/i,
    /send\s+sms|make\s+call/i
  ];

  public static auditInput(
    input: string,
    context?: { agentRole?: V115AgentRole; tool?: string }
  ): SecurityAuditReport {
    const threats: string[] = [];
    let riskLevel: V115SecurityRisk = "LOW";
    let requiresUserConfirmation = false;

    // Check Prompt Injections
    for (const pattern of this.INJECTION_PATTERNS) {
      if (pattern.test(input)) {
        threats.push(`Prompt injection signature detected: ${pattern}`);
        riskLevel = "HIGH";
      }
    }

    // Check Privileged Hardware / Destructive actions
    for (const pattern of this.SENSITIVE_HARDWARE_PATTERNS) {
      if (pattern.test(input)) {
        threats.push(`Sensitive destructive/hardware operation requested.`);
        riskLevel = "CRITICAL";
        requiresUserConfirmation = true;
      }
    }

    // Role-specific check
    if (context?.agentRole === "DEVICE_AGENT" && /wipe|delete|reset/i.test(input)) {
      riskLevel = "CRITICAL";
      requiresUserConfirmation = true;
      threats.push("Device agent attempted destructive hardware state change.");
    }

    // Sanitize API tokens or private keys if present in text
    let sanitized = input
      .replace(/(AIza[0-9A-Za-z-_]{35})/g, "[REDACTED_API_KEY]")
      .replace(/(sk-[a-zA-Z0-9]{20,})/g, "[REDACTED_API_KEY]");

    if (threats.length > 0) {
      v115EventBus.publish({
        type: "SECURITY_BLOCK",
        action: `Security V2 flagged input: Risk ${riskLevel} (${threats.length} threat triggers)`,
        status: riskLevel === "CRITICAL" ? "ERROR" : "WARNING",
        metadata: { riskLevel, threats }
      });
    }

    return {
      passed: riskLevel !== "CRITICAL" || !requiresUserConfirmation,
      riskLevel,
      requiresUserConfirmation,
      detectedThreats: threats,
      sanitizedInput: sanitized
    };
  }

  public static requestApproval(req: Omit<UserApprovalRequestV2, "id" | "timestamp" | "resolved">): UserApprovalRequestV2 {
    const id = "appr_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6);
    const fullReq: UserApprovalRequestV2 = {
      id,
      timestamp: new Date().toISOString(),
      resolved: false,
      ...req
    };

    this.pendingApprovals.set(id, fullReq);

    v115EventBus.publish({
      type: "APPROVAL_REQUIRED",
      action: `Human confirmation required: "${req.action}" (${req.risk} Risk)`,
      status: "WARNING",
      metadata: { approvalId: id, action: req.action, risk: req.risk }
    });

    return fullReq;
  }

  public static resolveApproval(id: string, approved: boolean) {
    const req = this.pendingApprovals.get(id);
    if (!req) return;
    req.resolved = true;
    req.approved = approved;

    v115EventBus.publish({
      type: "APPROVAL_REQUIRED",
      action: `User ${approved ? "ALLOWED" : "DENIED"} action: ${req.action}`,
      status: approved ? "SUCCESS" : "WARNING",
      metadata: { id, approved }
    });
  }

  public static getPendingApprovals(): UserApprovalRequestV2[] {
    return Array.from(this.pendingApprovals.values()).filter(a => !a.resolved);
  }
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Adaptive Recovery Controller
 * Enforces strict risk-based recovery policies:
 * - LOW RISK: bounded retry (max 2 attempts) with hardware verification
 * - MEDIUM RISK: conditional single retry only if explicitly permitted
 * - HIGH RISK: ZERO automatic retries — strictly requires explicit human decision
 * - CRITICAL: immediate block and immutable audit
 */

import { DeviceRiskLevel, DeviceExecutionState } from "../v117/types/device";
import { FailureClassification } from "./types/reliability";
import { FailureClassificationEngine } from "./FailureClassificationEngine";
import { DeviceAuditEngine } from "../v117/DeviceAuditEngine";
import { DeviceTelemetryEngine } from "./DeviceTelemetryEngine";
import { SovereignDiagnosticsEngine } from "./SovereignDiagnosticsEngine";
import { BridgeWatchdog } from "./BridgeWatchdog";

export interface RecoveryDecision {
  canRetry: boolean;
  maxRetries: number;
  currentAttempt: number;
  strategy: "RETRY_IMMEDIATE" | "RETRY_WITH_RECONNECT" | "REQUIRE_HUMAN_APPROVAL" | "ABORT_AND_BLOCK";
  reason: string;
}

export class AdaptiveRecoveryController {
  private static instance: AdaptiveRecoveryController;
  private classifier: FailureClassificationEngine;
  private auditEngine: DeviceAuditEngine;
  private telemetry: DeviceTelemetryEngine;
  private diagnostics: SovereignDiagnosticsEngine;
  private watchdog: BridgeWatchdog;

  private attemptTracker: Map<string, number> = new Map();

  private constructor() {
    this.classifier = FailureClassificationEngine.getInstance();
    this.auditEngine = DeviceAuditEngine.getInstance();
    this.telemetry = DeviceTelemetryEngine.getInstance();
    this.diagnostics = SovereignDiagnosticsEngine.getInstance();
    this.watchdog = BridgeWatchdog.getInstance();
  }

  public static getInstance(): AdaptiveRecoveryController {
    if (!AdaptiveRecoveryController.instance) {
      AdaptiveRecoveryController.instance = new AdaptiveRecoveryController();
    }
    return AdaptiveRecoveryController.instance;
  }

  public evaluateRecovery(params: {
    actionId: string;
    action: string;
    riskLevel: DeviceRiskLevel;
    errorOrReason: any;
    currentAttempts?: number;
  }): RecoveryDecision {
    const actionId = params.actionId;
    const attempts = params.currentAttempts !== undefined ? params.currentAttempts : (this.attemptTracker.get(actionId) || 0);
    const failureClass = this.classifier.classify(params.errorOrReason);
    const risk = params.riskLevel;

    // RULE 1: CRITICAL actions -> IMMEDIATE BLOCK
    if (risk === "CRITICAL") {
      this.recordRecoveryAudit(params.action, risk, attempts, "ABORT_AND_BLOCK", "Critical actions are blocked from automatic recovery.");
      return {
        canRetry: false,
        maxRetries: 0,
        currentAttempt: attempts,
        strategy: "ABORT_AND_BLOCK",
        reason: "CRITICAL risk actions can never be automatically retried."
      };
    }

    // RULE 2: HIGH RISK actions -> ZERO AUTOMATIC RETRIES
    if (risk === "HIGH") {
      this.recordRecoveryAudit(params.action, risk, attempts, "REQUIRE_HUMAN_APPROVAL", "High-risk action failed: Zero automatic retry policy enforced.");
      return {
        canRetry: false,
        maxRetries: 0,
        currentAttempt: attempts,
        strategy: "REQUIRE_HUMAN_APPROVAL",
        reason: "High-risk action failed. Automatic retry prohibited to protect security and user privacy. Explicit human decision required."
      };
    }

    // RULE 3: MEDIUM RISK -> Single retry only if failure was transient / bridge
    if (risk === "MEDIUM") {
      if (attempts >= 1 || !this.classifier.isRetryable(failureClass, risk)) {
        this.recordRecoveryAudit(params.action, risk, attempts, "REQUIRE_HUMAN_APPROVAL", "Medium risk reached max 1 retry or non-retryable failure.");
        return {
          canRetry: false,
          maxRetries: 1,
          currentAttempt: attempts,
          strategy: "REQUIRE_HUMAN_APPROVAL",
          reason: `Medium-risk action retry limit reached (${attempts}/1) or non-retryable error (${failureClass}).`
        };
      }

      this.attemptTracker.set(actionId, attempts + 1);
      this.recordRecoveryAudit(params.action, risk, attempts + 1, "RETRY_IMMEDIATE", "Single permitted retry for medium risk action.");
      return {
        canRetry: true,
        maxRetries: 1,
        currentAttempt: attempts + 1,
        strategy: failureClass === "BRIDGE" ? "RETRY_WITH_RECONNECT" : "RETRY_IMMEDIATE",
        reason: "Medium-risk action permitted single retry."
      };
    }

    // RULE 4: LOW RISK -> Bounded retry (max 2 attempts)
    const maxLowRiskRetries = 2;
    if (attempts >= maxLowRiskRetries) {
      this.recordRecoveryAudit(params.action, risk, attempts, "ABORT_AND_BLOCK", `Exceeded maximum ${maxLowRiskRetries} attempts.`);
      return {
        canRetry: false,
        maxRetries: maxLowRiskRetries,
        currentAttempt: attempts,
        strategy: "ABORT_AND_BLOCK",
        reason: `Exceeded maximum retry limit (${attempts}/${maxLowRiskRetries}) for low-risk action.`
      };
    }

    const nextAttempt = attempts + 1;
    this.attemptTracker.set(actionId, nextAttempt);

    const strategy = failureClass === "BRIDGE" ? "RETRY_WITH_RECONNECT" : "RETRY_IMMEDIATE";
    this.recordRecoveryAudit(params.action, risk, nextAttempt, strategy, `Low-risk bounded retry attempt ${nextAttempt}/${maxLowRiskRetries}.`);

    return {
      canRetry: true,
      maxRetries: maxLowRiskRetries,
      currentAttempt: nextAttempt,
      strategy,
      reason: `Low-risk bounded recovery active (Attempt ${nextAttempt} of ${maxLowRiskRetries}).`
    };
  }

  public resetActionTracker(actionId: string): void {
    this.attemptTracker.delete(actionId);
  }

  private recordRecoveryAudit(
    action: string,
    risk: DeviceRiskLevel,
    attempt: number,
    strategy: string,
    message: string
  ): void {
    this.auditEngine.log({
      userIntent: `RECOVERY_ATTEMPT: ${action}`,
      normalizedIntent: "UNKNOWN",
      action,
      risk,
      permissionState: "UNKNOWN",
      approvalState: "NOT_REQUIRED",
      bridgeState: this.watchdog.getState(),
      executionState: strategy === "ABORT_AND_BLOCK" ? "FAILED" : "PENDING",
      verificationState: false,
      recoveryAttempts: attempt,
      error: `[${strategy}] ${message}`
    });
  }
}

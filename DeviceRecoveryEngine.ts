/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Device Recovery Engine
 * Bounded fault recovery for hardware actions.
 * Enforces: Maximum 2 automatic retries for low/medium risk. Zero auto-retries for high/critical risk.
 */

import { DeviceRecoveryResult, DeviceRiskLevel } from "./types/device";
import { AndroidBridgeDetector } from "../v116/AndroidBridgeDetector";
import { DeviceCapabilityRegistry } from "./DeviceCapabilityRegistry";
import { DevicePermissionPolicy } from "./DevicePermissionPolicy";

export class DeviceRecoveryEngine {
  private static instance: DeviceRecoveryEngine;
  private detector: AndroidBridgeDetector;
  private capabilityRegistry: DeviceCapabilityRegistry;
  private permissionPolicy: DevicePermissionPolicy;
  private retryCounters: Map<string, number> = new Map();

  private constructor() {
    this.detector = AndroidBridgeDetector.getInstance();
    this.capabilityRegistry = DeviceCapabilityRegistry.getInstance();
    this.permissionPolicy = DevicePermissionPolicy.getInstance();
  }

  public static getInstance(): DeviceRecoveryEngine {
    if (!DeviceRecoveryEngine.instance) {
      DeviceRecoveryEngine.instance = new DeviceRecoveryEngine();
    }
    return DeviceRecoveryEngine.instance;
  }

  /**
   * Determine recovery strategy for a failed device action.
   */
  public async planRecovery(
    action: string,
    riskLevel: DeviceRiskLevel,
    failureReason?: string,
    actionKey?: string
  ): Promise<DeviceRecoveryResult> {
    const key = actionKey || `${action}_${Date.now()}`;
    const currentAttempts = this.retryCounters.get(key) || 0;
    const maxAttempts = (riskLevel === "HIGH" || riskLevel === "CRITICAL") ? 0 : 2;

    // Rule: High and Critical risk actions MUST NEVER be automatically retried!
    if (riskLevel === "HIGH" || riskLevel === "CRITICAL") {
      return {
        attempted: false,
        action,
        attemptNumber: 0,
        maxAttempts: 0,
        recovered: false,
        strategy: "ABORT_REPORT",
        message: `Automatic retry prohibited for high-risk action [${action}]. Requires manual user intervention.`,
        timestamp: Date.now()
      };
    }

    // Check if bridge is unavailable
    const bridgeState = this.detector.getState();
    if (!bridgeState.bridgeAvailable) {
      return {
        attempted: false,
        action,
        attemptNumber: currentAttempts,
        maxAttempts,
        recovered: false,
        strategy: "ABORT_REPORT",
        message: "Native bridge is unavailable. Retries cannot succeed in web sandbox.",
        timestamp: Date.now()
      };
    }

    // If failed due to permission denial:
    if (failureReason?.includes("PERMISSION") || failureReason?.includes("DENIED")) {
      return {
        attempted: true,
        action,
        attemptNumber: currentAttempts + 1,
        maxAttempts,
        recovered: false,
        strategy: "PERMISSION_REQUEST",
        message: `Action [${action}] blocked by missing permission. Prompting user for permission grant.`,
        timestamp: Date.now()
      };
    }

    // Check attempt limits
    if (currentAttempts >= maxAttempts) {
      return {
        attempted: false,
        action,
        attemptNumber: currentAttempts,
        maxAttempts,
        recovered: false,
        strategy: "ABORT_REPORT",
        message: `Maximum recovery attempts (${maxAttempts}) exceeded for [${action}].`,
        timestamp: Date.now()
      };
    }

    // Increment attempts
    this.retryCounters.set(key, currentAttempts + 1);

    return {
      attempted: true,
      action,
      attemptNumber: currentAttempts + 1,
      maxAttempts,
      recovered: false,
      strategy: "RETRY",
      message: `Initiating bounded retry attempt ${currentAttempts + 1}/${maxAttempts} for [${action}].`,
      timestamp: Date.now()
    };
  }

  public resetRetryCounter(key: string): void {
    this.retryCounters.delete(key);
  }
}

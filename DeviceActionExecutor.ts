/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Device Action Executor
 * Dispatches hardware actions through the V116 Android Bridge with KillSwitch safety.
 */

import { JSJAndroidBridge } from "../v116/JSJAndroidBridge";
import { AndroidBridgeDetector } from "../v116/AndroidBridgeDetector";
import { DeviceVerificationEngine } from "./DeviceVerificationEngine";
import { DeviceRecoveryEngine } from "./DeviceRecoveryEngine";
import { DevicePermissionPolicy } from "./DevicePermissionPolicy";
import { DeviceRiskEngine } from "./DeviceRiskEngine";
import { DeviceAuditEngine } from "./DeviceAuditEngine";
import { DeviceEventBus } from "./DeviceEventBus";
import { EmergencyKillSwitch } from "../core/v110_4/EmergencyKillSwitch";
import { DeviceExecutionState, DeviceRiskLevel } from "./types/device";

export interface ExecutionDispatchOptions {
  action: string;
  payload?: Record<string, any>;
  target?: string;
  approvalToken?: string;
  userPrompt?: string;
  bypassApprovalCheck?: boolean; // Only for internal verified test/worker flows
}

export class DeviceActionExecutor {
  private static instance: DeviceActionExecutor;
  private bridge: JSJAndroidBridge;
  private detector: AndroidBridgeDetector;
  private verifier: DeviceVerificationEngine;
  private recovery: DeviceRecoveryEngine;
  private permPolicy: DevicePermissionPolicy;
  private riskEngine: DeviceRiskEngine;
  private auditEngine: DeviceAuditEngine;
  private eventBus: DeviceEventBus;

  private constructor() {
    this.bridge = JSJAndroidBridge.getInstance();
    this.detector = AndroidBridgeDetector.getInstance();
    this.verifier = DeviceVerificationEngine.getInstance();
    this.recovery = DeviceRecoveryEngine.getInstance();
    this.permPolicy = DevicePermissionPolicy.getInstance();
    this.riskEngine = DeviceRiskEngine.getInstance();
    this.auditEngine = DeviceAuditEngine.getInstance();
    this.eventBus = DeviceEventBus.getInstance();
  }

  public static getInstance(): DeviceActionExecutor {
    if (!DeviceActionExecutor.instance) {
      DeviceActionExecutor.instance = new DeviceActionExecutor();
    }
    return DeviceActionExecutor.instance;
  }

  /**
   * Primary execution pipeline enforcing:
   * 1. Emergency KillSwitch verification
   * 2. Risk classification
   * 3. Approval verification
   * 4. Permission assurance
   * 5. V116 Android Bridge dispatch
   * 6. Verification
   * 7. Safe bounded recovery if failed
   * 8. Immutable audit logging
   */
  public async execute(opts: ExecutionDispatchOptions): Promise<{
    success: boolean;
    executed: boolean;
    executionState: DeviceExecutionState;
    verified: boolean;
    data?: any;
    reason?: string;
    message: string;
    approvalStatus?: string;
    approvalToken?: string;
    auditEventId?: string;
  }> {
    const { action, payload, target, approvalToken, userPrompt } = opts;
    const bridgeState = this.detector.getState();
    const riskLevel = this.riskEngine.classifyRisk(action, payload);

    this.eventBus.emit("DEVICE_EXECUTION_STARTED", { action, target, riskLevel, payload });

    // 1. KillSwitch Check
    const killStatus = EmergencyKillSwitch.getInstance().getStatus();
    if (killStatus.isKilled) {
      const audit = this.auditEngine.log({
        userIntent: userPrompt || action,
        normalizedIntent: "DEVICE_AUTOMATION",
        action,
        target,
        risk: riskLevel,
        permissionState: "BLOCKED",
        approvalState: "BLOCKED",
        bridgeState: bridgeState.bridgeAvailable ? "ONLINE" : "OFFLINE",
        executionState: "BLOCKED",
        verificationState: true,
        error: "EMERGENCY_KILL_SWITCH_ACTIVE"
      });

      this.eventBus.emit("DEVICE_EXECUTION_FAILED", { action, error: "KILL_SWITCH_ACTIVE" });

      return {
        success: false,
        executed: false,
        executionState: "BLOCKED",
        verified: true,
        reason: "EMERGENCY_KILL_SWITCH_ACTIVE",
        message: "Device execution halted: Emergency Kill Switch is engaged.",
        auditEventId: audit.eventId
      };
    }

    // 2. Critical Risk Check (Must never execute autonomously)
    if (riskLevel === "CRITICAL") {
      const audit = this.auditEngine.log({
        userIntent: userPrompt || action,
        normalizedIntent: "DEVICE_AUTOMATION",
        action,
        target,
        risk: "CRITICAL",
        permissionState: "BLOCKED",
        approvalState: "REJECTED",
        bridgeState: bridgeState.bridgeAvailable ? "ONLINE" : "OFFLINE",
        executionState: "BLOCKED",
        verificationState: true,
        error: "CRITICAL_ACTION_PROHIBITED"
      });

      return {
        success: false,
        executed: false,
        executionState: "BLOCKED",
        verified: true,
        reason: "CRITICAL_ACTION_PROHIBITED",
        message: "Critical risk action rejected. Potentially destructive operations are strictly prohibited.",
        auditEventId: audit.eventId
      };
    }

    // 3. Approval Gate for High-Risk actions
    if (this.riskEngine.requiresApproval(riskLevel) && !opts.bypassApprovalCheck) {
      if (!approvalToken) {
        // Create an approval request
        const req = this.riskEngine.createApprovalRequest(
          action,
          target,
          payload || {},
          riskLevel,
          `Action [${action}] targeting [${target || "System"}] requires explicit human authorization.`
        );

        this.eventBus.emit("DEVICE_APPROVAL_REQUIRED", { approvalToken: req.approvalToken, action, target, riskLevel });

        const audit = this.auditEngine.log({
          userIntent: userPrompt || action,
          normalizedIntent: "DEVICE_AUTOMATION",
          action,
          target,
          risk: riskLevel,
          permissionState: "CHECK_PENDING",
          approvalState: "PENDING",
          bridgeState: bridgeState.bridgeAvailable ? "ONLINE" : "OFFLINE",
          executionState: "PENDING",
          verificationState: false
        });

        return {
          success: true,
          executed: false,
          executionState: "PENDING",
          verified: false,
          reason: "REQUIRES_APPROVAL",
          message: `Action [${action}] is classified as ${riskLevel} risk. Approval required before dispatching to hardware.`,
          approvalStatus: "PENDING",
          approvalToken: req.approvalToken,
          auditEventId: audit.eventId
        };
      } else {
        // Validate provided approval token
        const check = this.riskEngine.resolveApproval(approvalToken, true);
        if (!check.success || check.request?.status !== "APPROVED") {
          return {
            success: false,
            executed: false,
            executionState: "REJECTED",
            verified: false,
            reason: check.reason || "APPROVAL_NOT_GRANTED",
            message: `Approval failed: ${check.reason || "Not authorized"}`
          };
        }
        this.eventBus.emit("DEVICE_APPROVED", { approvalToken, action, target });
      }
    }

    // 4. JIT Permission Check
    const permResult = await this.permPolicy.ensurePermission(action);
    if (!permResult.granted) {
      const audit = this.auditEngine.log({
        userIntent: userPrompt || action,
        normalizedIntent: "DEVICE_AUTOMATION",
        action,
        target,
        risk: riskLevel,
        permissionState: "DENIED",
        approvalState: "APPROVED",
        bridgeState: bridgeState.bridgeAvailable ? "ONLINE" : "OFFLINE",
        executionState: "BLOCKED",
        verificationState: true,
        error: permResult.error || "PERMISSION_DENIED"
      });

      this.eventBus.emit("DEVICE_EXECUTION_FAILED", { action, error: "PERMISSION_DENIED" });

      return {
        success: false,
        executed: false,
        executionState: "BLOCKED",
        verified: true,
        reason: "PERMISSION_DENIED",
        message: `Hardware action [${action}] blocked: Required permission [${permResult.permission}] was not granted.`,
        auditEventId: audit.eventId
      };
    }

    // 5. Native Bridge Availability & Truthful Boundary
    if (!bridgeState.bridgeAvailable) {
      this.eventBus.emit("DEVICE_BRIDGE_UNAVAILABLE", { action, environment: "browser" });

      const audit = this.auditEngine.log({
        userIntent: userPrompt || action,
        normalizedIntent: "DEVICE_AUTOMATION",
        action,
        target,
        risk: riskLevel,
        permissionState: "SKIPPED_SANDBOX",
        approvalState: "APPROVED",
        bridgeState: "UNAVAILABLE",
        executionState: "UNAVAILABLE",
        verificationState: false,
        error: "ANDROID_BRIDGE_UNAVAILABLE"
      });

      return {
        success: false,
        executed: false,
        executionState: "UNAVAILABLE",
        verified: false,
        reason: "ANDROID_BRIDGE_UNAVAILABLE",
        message: `JSJ AI Android Bridge available nahi hai, isliye main [${action}] physically execute nahi kar saka. Web browser mode does not have direct hardware access.`,
        auditEventId: audit.eventId
      };
    }

    // 6. Real Hardware Dispatch via V116 Android Bridge
    let bridgeResult: any;
    try {
      bridgeResult = await this.dispatchToV116Bridge(action, payload);
    } catch (err: any) {
      bridgeResult = { success: false, executed: false, message: err.message || "Native bridge error" };
    }

    // 7. Post-Execution Verification
    this.eventBus.emit("DEVICE_VERIFICATION_STARTED", { action });
    const verification = await this.verifier.verify(action, bridgeResult, payload);
    this.eventBus.emit("DEVICE_VERIFICATION_COMPLETED", { action, verification });

    // 8. Safe Recovery if verification failed
    if (!verification.success && verification.executionState === "FAILED") {
      this.eventBus.emit("DEVICE_RECOVERY_STARTED", { action, reason: verification.reason });
      const recoveryPlan = await this.recovery.planRecovery(action, riskLevel, verification.reason);

      if (recoveryPlan.strategy === "RETRY" && recoveryPlan.attempted) {
        // Attempt bounded retry once
        try {
          bridgeResult = await this.dispatchToV116Bridge(action, payload);
          const secondVerification = await this.verifier.verify(action, bridgeResult, payload);
          if (secondVerification.success) {
            verification.success = true;
            verification.executionState = "EXECUTED";
            verification.verified = true;
            verification.reason = "Recovered after safe retry.";
          }
        } catch {
          // Bounded retry ended
        }
      }
    }

    // 9. Record Final Audit Entry
    const finalAudit = this.auditEngine.log({
      userIntent: userPrompt || action,
      normalizedIntent: "DEVICE_AUTOMATION",
      action,
      target,
      risk: riskLevel,
      permissionState: "GRANTED",
      approvalState: "APPROVED",
      bridgeState: "ONLINE",
      executionState: verification.executionState,
      verificationState: verification.verified,
      result: bridgeResult,
      error: verification.success ? undefined : verification.reason
    });

    if (verification.success) {
      this.eventBus.emit("DEVICE_EXECUTION_COMPLETED", { action, data: bridgeResult?.data });
    } else {
      this.eventBus.emit("DEVICE_EXECUTION_FAILED", { action, reason: verification.reason });
    }

    return {
      success: verification.success,
      executed: Boolean(bridgeResult?.executed),
      executionState: verification.executionState,
      verified: verification.verified,
      data: bridgeResult?.data,
      reason: verification.reason,
      message: bridgeResult?.message || verification.reason || "Executed",
      auditEventId: finalAudit.eventId
    };
  }

  private async dispatchToV116Bridge(action: string, payload?: Record<string, any>): Promise<any> {
    switch (action) {
      case "TOGGLE_TORCH":
        return await this.bridge.toggleTorch(payload?.state ?? true);
      case "OPEN_CAMERA":
        return await this.bridge.openCamera();
      case "CHECK_BATTERY": {
        const res = typeof (this.bridge as any).getBatteryStatus === "function"
          ? await (this.bridge as any).getBatteryStatus()
          : await (this.bridge as any).checkBattery();
        if (res?.data) {
          res.data.percentage = res.data.percentage ?? res.data.batteryPercent;
          res.data.isCharging = res.data.isCharging ?? res.data.charging;
        }
        return res;
      }
      case "DEVICE_INFO":
        return await this.bridge.getDeviceInfo();
      case "OPEN_APP":
        return await this.bridge.openApp(payload?.app || payload?.packageName || "");
      case "GET_CONTACTS":
        return await this.bridge.getContacts(payload?.query || "");
      case "MAKE_CALL":
        return await this.bridge.makePhoneCall(payload?.number || payload?.recipient || "", true);
      case "SEND_SMS":
        return await this.bridge.sendSms(payload?.recipient || payload?.number || "", payload?.message || "", true);
      case "SHARE_TEXT":
        return await this.bridge.shareText(payload?.text || "", payload?.title);
      case "SHOW_NOTIFICATION":
        return await this.bridge.showNotification(payload?.title || "JSJ AI", payload?.message || "");
      case "START_VOICE_SERVICE":
        return await this.bridge.startVoiceService();
      case "STOP_VOICE_SERVICE":
        return await this.bridge.stopVoiceService();
      default:
        throw new Error(`Unknown hardware action: ${action}`);
    }
  }
}

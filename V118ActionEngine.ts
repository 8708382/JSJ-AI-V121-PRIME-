/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Action Engine
 * Lifecycle manager for structured Action Tasks:
 * QUEUED → RUNNING → WAITING_PERMISSION → SUCCESS | FAILED | CANCELLED | ROLLED_BACK | VERIFICATION_FAILED.
 * Strictly prevents premature "Done" claims.
 */

import { V118ActionTask, V118AuditRecord, V118TaskStatus } from "./types/hardening";
import { V118PermissionSafetyEngine } from "./V118PermissionSafetyEngine";
import { V118ActionVerificationEngine } from "./V118ActionVerificationEngine";
import { AndroidBridgeDetector } from "../v116/AndroidBridgeDetector";
import { JSJAndroidBridge } from "../v116/JSJAndroidBridge";
import { DeviceEventBus } from "../v117/DeviceEventBus";
import { DeviceActionExecutor } from "../v117/DeviceActionExecutor";

export class V118ActionEngine {
  private static instance: V118ActionEngine;
  private tasks: Map<string, V118ActionTask> = new Map();
  private auditLog: V118AuditRecord[] = [];
  private permissionEngine: V118PermissionSafetyEngine;
  private verificationEngine: V118ActionVerificationEngine;
  private bridge: JSJAndroidBridge;
  private detector: AndroidBridgeDetector;
  private eventBus: DeviceEventBus;
  private emergencyStopped: boolean = false;

  private constructor() {
    this.permissionEngine = V118PermissionSafetyEngine.getInstance();
    this.verificationEngine = V118ActionVerificationEngine.getInstance();
    this.bridge = JSJAndroidBridge.getInstance();
    this.detector = AndroidBridgeDetector.getInstance();
    this.eventBus = DeviceEventBus.getInstance();
  }

  public static getInstance(): V118ActionEngine {
    if (!V118ActionEngine.instance) {
      V118ActionEngine.instance = new V118ActionEngine();
    }
    return V118ActionEngine.instance;
  }

  /**
   * Emergency Stop / Kill Switch activation
   */
  public triggerEmergencyStop(): { stoppedTasks: number; message: string } {
    this.emergencyStopped = true;
    let count = 0;
    for (const task of this.tasks.values()) {
      if (task.status === "QUEUED" || task.status === "RUNNING" || task.status === "WAITING_PERMISSION") {
        task.status = "CANCELLED";
        task.completedAt = new Date().toISOString();
        task.error = "Operation terminated by Emergency Kill Switch.";
        count++;
      }
    }

    this.eventBus.emit("DEVICE_WORKFLOW_COMPLETED", {
      type: "KILL_SWITCH_ENGAGED",
      stoppedCount: count,
      timestamp: new Date().toISOString()
    });

    return {
      stoppedTasks: count,
      message: `🛑 EMERGENCY STOP: All ${count} active and queued tasks were immediately terminated.`
    };
  }

  /**
   * Reset emergency stop flag
   */
  public resetEmergencyStop(): void {
    this.emergencyStopped = false;
  }

  public isEmergencyStopped(): boolean {
    return this.emergencyStopped;
  }

  /**
   * Creates a new structured Action Task
   */
  public createTask(input: {
    intent: string;
    target?: string;
    parameters?: Record<string, any>;
    permissionRequired?: string;
    userLanguage?: "hi" | "hinglish" | "en";
  }): V118ActionTask {
    const actionId = `act_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const task: V118ActionTask = {
      actionId,
      intent: input.intent,
      target: input.target || "",
      parameters: input.parameters || {},
      permissionRequired: input.permissionRequired || "NONE",
      permissionState: "NOT_REQUESTED",
      riskLevel: "LOW",
      status: "QUEUED",
      createdAt: new Date().toISOString(),
      userLanguage: input.userLanguage || "en"
    };

    this.tasks.set(actionId, task);
    return task;
  }

  /**
   * Executes a task through the strict V118 pipeline:
   * POLICY/PERMISSION → BRIDGE EXECUTION → REAL RESULT VERIFICATION → AUDIT → TRUTHFUL SUMMARY
   */
  public async executeTask(
    task: V118ActionTask,
    options?: { approvalToken?: string }
  ): Promise<{ task: V118ActionTask; reply: string; success: boolean }> {
    if (this.emergencyStopped) {
      task.status = "CANCELLED";
      task.error = "Emergency Kill Switch is active. Task blocked.";
      return { task, reply: "🛑 Task cancelled: Emergency Kill Switch is currently active.", success: false };
    }

    task.startedAt = new Date().toISOString();
    task.status = "RUNNING";

    const detectorState = this.detector.getState();
    const isNative = detectorState.environment === "ANDROID";
    const lang = task.userLanguage || "en";

    // 1. Policy & Permission Check
    const permEval = this.permissionEngine.evaluateAction(
      task.intent,
      task.target,
      task.parameters,
      lang
    );

    task.riskLevel = permEval.riskLevel;
    task.permissionState = permEval.state;

    if (!permEval.allowed) {
      task.status = "FAILED";
      task.completedAt = new Date().toISOString();
      task.error = permEval.reason || "Blocked by security policy.";
      this.recordAudit(task, "UNVERIFIED", task.error);
      return {
        task,
        reply: `⚠️ Suraksha niyam: Action [${task.intent}] block kar diya gaya hai: ${task.error}`,
        success: false
      };
    }

    // If sensitive confirmation required and token not provided
    if (permEval.requiresUserConfirmation) {
      if (!options?.approvalToken || !this.permissionEngine.verifyApprovalToken(options.approvalToken)) {
        task.status = "WAITING_PERMISSION";
        task.approvalToken = permEval.approvalToken;
        task.approvalPrompt = permEval.confirmationPrompt?.description;

        return {
          task,
          reply: permEval.confirmationPrompt?.description || `Confirmation required for ${task.intent}.`,
          success: false
        };
      }
      task.permissionState = "GRANTED";
    }

    // 2. Execution via Bridge / Executor
    let executionSucceeded = false;
    let rawResult: any = null;
    let rawError = "";

    try {
      if (!isNative && !detectorState.bridgeAvailable) {
        executionSucceeded = false;
        rawError = "ANDROID_BRIDGE_UNAVAILABLE";
      } else {
        const executorRes = await DeviceActionExecutor.getInstance().execute({
          action: task.intent,
          target: task.target,
          payload: task.parameters,
          approvalToken: options?.approvalToken
        });
        executionSucceeded = executorRes.success;
        rawResult = executorRes.data || executorRes;
        if (!executionSucceeded) {
          rawError = executorRes.reason || executorRes.message || "Bridge execution failed";
        }
      }
    } catch (err: any) {
      executionSucceeded = false;
      rawError = err.message || "Bridge exception";
    }

    // 3. Real Result Verification
    const verificationRes = this.verificationEngine.verifyResult({
      action: task.intent,
      expectedState: task.parameters,
      actualResult: rawResult,
      executionSucceeded,
      environment: isNative ? "native_android" : "browser",
      rawError,
      language: lang
    });

    task.completedAt = new Date().toISOString();
    task.result = rawResult;
    task.verification = verificationRes.verification;

    if (verificationRes.passed) {
      task.status = "SUCCESS";
    } else if (executionSucceeded && !verificationRes.passed) {
      task.status = "VERIFICATION_FAILED";
    } else {
      task.status = "FAILED";
      task.error = rawError;
    }

    // 4. Audit Log Recording
    this.recordAudit(task, verificationRes.verification.status, verificationRes.truthfulResponse);

    return {
      task,
      reply: verificationRes.truthfulResponse,
      success: verificationRes.passed
    };
  }

  private recordAudit(task: V118ActionTask, vStatus: "PASS" | "FAIL" | "UNVERIFIED", summary: string): void {
    const record: V118AuditRecord = {
      actionId: task.actionId,
      timestamp: new Date().toISOString(),
      intent: task.intent,
      device: this.detector.getState().environment === "ANDROID" ? "NATIVE_APK" : "BROWSER",
      permission: task.permissionRequired,
      permissionState: task.permissionState,
      executionStatus: task.status,
      verificationStatus: vStatus,
      error: task.error,
      finalResult: task.result,
      truthfulSummary: summary
    };

    this.auditLog.unshift(record);
    if (this.auditLog.length > 200) {
      this.auditLog = this.auditLog.slice(0, 200);
    }
  }

  public getTask(actionId: string): V118ActionTask | undefined {
    return this.tasks.get(actionId);
  }

  public getAllTasks(): V118ActionTask[] {
    return Array.from(this.tasks.values()).reverse();
  }

  public getAuditRecords(limit: number = 50): V118AuditRecord[] {
    return this.auditLog.slice(0, limit);
  }
}

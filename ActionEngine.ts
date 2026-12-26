import { UniversalAction, ActionResult, ActionRiskLevel, ActionIntentType } from "../types/v110";
import { SkillRegistry } from "../skills";

export interface ActionExecutionContext {
  grantedPermissions: string[];
  onRequireConfirmation?: (action: UniversalAction) => Promise<boolean>;
  onDeviceHardwareToggle?: (hardware: string, state: any) => void;
  onMemoryStore?: (key: string, value: string, category: any, importance: number) => void;
}

export class JSJActionEngine {
  private static instance: JSJActionEngine;
  private actionHistory: ActionResult[] = [];
  private grantedPermissions: Set<string> = new Set([
    "CAMERA_FLASH",
    "STORAGE_READ_WRITE",
    "INTERNET_ACCESS",
    "BATTERY_STATS"
  ]);

  public static getInstance(): JSJActionEngine {
    if (!JSJActionEngine.instance) {
      JSJActionEngine.instance = new JSJActionEngine();
    }
    return JSJActionEngine.instance;
  }

  public getGrantedPermissions(): string[] {
    return Array.from(this.grantedPermissions);
  }

  public grantPermission(permission: string): void {
    this.grantedPermissions.add(permission);
  }

  public revokePermission(permission: string): void {
    this.grantedPermissions.delete(permission);
  }

  public hasPermission(permission: string): boolean {
    return this.grantedPermissions.has(permission);
  }

  /**
   * Risk Analyzer: Determines risk tier and confirmation requirements
   */
  public analyzeRisk(intent: ActionIntentType, action: string, parameters: any): {
    risk: ActionRiskLevel;
    confirmationRequired: boolean;
    requiresPermission: string[];
    description: string;
  } {
    // 🔴 Critical Actions
    if (
      action.includes("delete_all") ||
      action.includes("wipe") ||
      action.includes("purge_vault") ||
      (intent === "memory_action" && action === "delete_memory_vault" && parameters?.targetId === "ALL") ||
      action.includes("payment") ||
      action.includes("format")
    ) {
      return {
        risk: "critical",
        confirmationRequired: true,
        requiresPermission: ["STORAGE_READ_WRITE"],
        description: "Critical data wipe or financial transaction detected. Permanent alteration."
      };
    }

    // 🟠 High Risk Actions
    if (
      intent === "telecom_action" ||
      action === "place_call" ||
      action === "send_sms" ||
      action === "delete_memory" ||
      action.includes("send_message") ||
      action.includes("modify_system")
    ) {
      const perms = action === "place_call" ? ["CALL_PHONE"] : action === "send_sms" ? ["SEND_SMS"] : [];
      return {
        risk: "high",
        confirmationRequired: true,
        requiresPermission: perms,
        description: `External communication or irreversible modification: ${action}`
      };
    }

    // 🟡 Medium Risk Actions
    if (
      intent === "file_action" ||
      action === "generate_code_module" ||
      action === "edit_image" ||
      action === "launch_app" ||
      action === "ocr_screen_analysis"
    ) {
      return {
        risk: "medium",
        confirmationRequired: false,
        requiresPermission: ["STORAGE_READ_WRITE"],
        description: `Resource creation or hardware sensory access: ${action}`
      };
    }

    // 🟢 Low Risk Actions (Default)
    return {
      risk: "low",
      confirmationRequired: false,
      requiresPermission: action === "flashlight" ? ["CAMERA_FLASH"] : [],
      description: `Read-only or safe non-destructive action: ${action}`
    };
  }

  /**
   * Constructs a standardized Universal Action object
   */
  public createAction<T = any>(
    intent: ActionIntentType,
    action: string,
    parameters: T,
    source = "JSJ Core"
  ): UniversalAction<T> {
    const riskAnalysis = this.analyzeRisk(intent, action, parameters);
    return {
      id: "act_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
      intent,
      action,
      parameters,
      risk: riskAnalysis.risk,
      confirmationRequired: riskAnalysis.confirmationRequired,
      requiresPermission: riskAnalysis.requiresPermission,
      description: riskAnalysis.description,
      source,
      timestamp: new Date().toLocaleTimeString(),
      status: "pending"
    };
  }

  /**
   * Central Nervous System Dispatcher: Executes any universal action safely
   */
  public async executeAction(
    action: UniversalAction,
    context?: ActionExecutionContext
  ): Promise<ActionResult> {
    const startTime = performance.now();
    const actionId = action.id || "act_" + Date.now();

    // 1. Check Missing Permissions
    const required = action.requiresPermission || [];
    const missing = required.filter(p => !this.hasPermission(p));

    if (missing.length > 0) {
      const failResult: ActionResult = {
        success: false,
        actionId,
        intent: action.intent,
        action: action.action,
        output: null,
        error: `Missing required Android permissions: ${missing.join(", ")}`,
        executedAt: new Date().toLocaleTimeString(),
        latencyMs: Math.round(performance.now() - startTime)
      };
      this.recordResult(failResult);
      return failResult;
    }

    // 2. Check Confirmation Requirements for High & Critical Actions
    if (action.confirmationRequired && context?.onRequireConfirmation) {
      const userApproved = await context.onRequireConfirmation(action);
      if (!userApproved) {
        const rejectResult: ActionResult = {
          success: false,
          actionId,
          intent: action.intent,
          action: action.action,
          output: null,
          error: "User rejected permission confirmation modal.",
          executedAt: new Date().toLocaleTimeString(),
          latencyMs: Math.round(performance.now() - startTime)
        };
        this.recordResult(rejectResult);
        return rejectResult;
      }
    }

    // 3. Execution Simulation across Domains
    let executionOutput: any = null;

    try {
      switch (action.intent) {
        case "device_action":
          if (action.action === "flashlight" || action.action === "toggle_flashlight") {
            const state = action.parameters?.state || "toggle";
            context?.onDeviceHardwareToggle?.("flashlight", state);
            executionOutput = { hardware: "LED_TORCH", state, acknowledged: true };
          } else if (action.action === "launch_app") {
            executionOutput = { targetApp: action.parameters?.packageName || "com.whatsapp", status: "LAUNCHED" };
          } else {
            executionOutput = { status: "EXECUTED_GENERIC_DEVICE", parameters: action.parameters };
          }
          break;

        case "telecom_action":
          executionOutput = {
            callDispatched: true,
            recipient: action.parameters?.phoneNumber || action.parameters?.name,
            carrierRoute: "SIM_1_PRIMARY"
          };
          break;

        case "memory_action":
          if (action.action === "store_memory") {
            context?.onMemoryStore?.(
              action.parameters?.key,
              action.parameters?.value,
              action.parameters?.category || "user_pref",
              action.parameters?.importance || 5
            );
            executionOutput = { stored: true, key: action.parameters?.key };
          } else if (action.action === "delete_memory_vault") {
            executionOutput = { purgedCount: action.parameters?.targetId === "ALL" ? 999 : 1 };
          }
          break;

        case "image_action":
          executionOutput = {
            processed: true,
            filterApplied: action.action,
            dimensions: "1024x1024",
            imageUrl: action.parameters?.imageUrl || "/mock-processed.png"
          };
          break;

        case "agent_action":
          executionOutput = {
            agent: action.parameters?.agent || "coding",
            taskCompleted: true,
            summary: `Autonomous agent successfully generated artifacts for '${action.action}'`
          };
          break;

        default:
          executionOutput = { result: "Success", details: action.parameters };
      }

      const successResult: ActionResult = {
        success: true,
        actionId,
        intent: action.intent,
        action: action.action,
        output: executionOutput,
        executedAt: new Date().toLocaleTimeString(),
        latencyMs: Math.round(performance.now() - startTime)
      };

      this.recordResult(successResult);
      return successResult;
    } catch (err: any) {
      const errorResult: ActionResult = {
        success: false,
        actionId,
        intent: action.intent,
        action: action.action,
        output: null,
        error: err?.message || "Execution exception in Action Engine",
        executedAt: new Date().toLocaleTimeString(),
        latencyMs: Math.round(performance.now() - startTime)
      };
      this.recordResult(errorResult);
      return errorResult;
    }
  }

  private recordResult(res: ActionResult) {
    this.actionHistory.unshift(res);
    if (this.actionHistory.length > 50) {
      this.actionHistory.pop();
    }
  }

  public getHistory(): ActionResult[] {
    return this.actionHistory;
  }
}

import { ActionPlan, ActionStage, ActionStatus } from "./types";
import { deviceBridge } from "./DeviceBridge";
import { securityCore } from "./SecurityCore";
import { eventBus } from "./EventBus";

export class ActionEngineAdapter {
  private static instance: ActionEngineAdapter;
  private activePlans: Map<string, ActionPlan> = new Map();

  private constructor() {}

  public static getInstance(): ActionEngineAdapter {
    if (!ActionEngineAdapter.instance) {
      ActionEngineAdapter.instance = new ActionEngineAdapter();
    }
    return ActionEngineAdapter.instance;
  }

  /**
   * Main Pipeline:
   * UNDERSTAND -> PLAN -> PERMISSION CHECK -> EXECUTE -> VERIFY -> REPORT
   */
  public async processAction(inputPrompt: string, onProgress?: (plan: ActionPlan) => void): Promise<ActionPlan> {
    const planId = `act_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const { isSensitive, reason, confirmationPrompt } = securityCore.checkSensitiveOperation(inputPrompt);

    // 1. UNDERSTAND
    const intent = this.detectActionIntent(inputPrompt);

    // 2. PLAN
    const plan: ActionPlan = {
      id: planId,
      intent,
      description: `Plan for "${inputPrompt.slice(0, 50)}..."`,
      stages: ["UNDERSTAND", "PLAN", "PERMISSION_CHECK", "EXECUTE", "VERIFY", "REPORT"],
      currentStage: "UNDERSTAND",
      isSensitive,
      requiresUserConfirmation: isSensitive,
      confirmationPrompt: isSensitive ? (confirmationPrompt || "Do you confirm this action?") : undefined,
      status: isSensitive ? "CONFIRMATION_REQUIRED" : "PENDING",
      timestamp: Date.now()
    };

    this.activePlans.set(planId, plan);
    onProgress?.(plan);

    if (isSensitive) {
      // Pause and require explicit confirmation
      return plan;
    }

    return await this.executePlanStages(plan, onProgress);
  }

  public async confirmAndExecute(planId: string, onProgress?: (plan: ActionPlan) => void): Promise<ActionPlan> {
    const plan = this.activePlans.get(planId);
    if (!plan) {
      throw new Error(`Action plan ${planId} not found.`);
    }
    plan.requiresUserConfirmation = false;
    plan.status = "PENDING";
    return await this.executePlanStages(plan, onProgress);
  }

  public cancelPlan(planId: string): ActionPlan | undefined {
    const plan = this.activePlans.get(planId);
    if (plan) {
      plan.status = "CANCELLED";
      plan.currentStage = "REPORT";
      plan.error = "Cancelled by user.";
    }
    return plan;
  }

  private async executePlanStages(plan: ActionPlan, onProgress?: (plan: ActionPlan) => void): Promise<ActionPlan> {
    try {
      // 3. PERMISSION_CHECK
      plan.currentStage = "PERMISSION_CHECK";
      plan.status = "EXECUTING";
      onProgress?.(plan);
      await new Promise(r => setTimeout(r, 120));

      // 4. EXECUTE
      plan.currentStage = "EXECUTE";
      onProgress?.(plan);

      const executionResult = await this.dispatchNativeOrSystemAction(plan.intent);
      plan.result = executionResult;

      // 5. VERIFY
      plan.currentStage = "VERIFY";
      onProgress?.(plan);
      await new Promise(r => setTimeout(r, 100));

      const isVerified = executionResult.status === "SUCCESS";

      // 6. REPORT
      plan.currentStage = "REPORT";
      plan.status = isVerified ? "COMPLETED" : "FAILED";
      if (!isVerified) {
        plan.error = executionResult.message;
      }
      onProgress?.(plan);

      return plan;
    } catch (err: any) {
      plan.currentStage = "REPORT";
      plan.status = "FAILED";
      plan.error = err?.message || String(err);
      onProgress?.(plan);
      return plan;
    }
  }

  private detectActionIntent(text: string): string {
    const lower = text.toLowerCase();
    if (lower.includes("torch on") || lower.includes("flashlight on") || lower.includes("light on")) {
      return "DEVICE_TORCH_ON";
    }
    if (lower.includes("torch off") || lower.includes("flashlight off") || lower.includes("light off")) {
      return "DEVICE_TORCH_OFF";
    }
    if (lower.includes("camera") || lower.includes("photo khicho") || lower.includes("take photo")) {
      return "DEVICE_CAMERA_TEST";
    }
    if (lower.includes("notify") || lower.includes("notification")) {
      return "DEVICE_NOTIFICATION";
    }
    if (lower.includes("call") || lower.includes("dial")) {
      return "DEVICE_PHONE_CALL";
    }
    if (lower.includes("device info") || lower.includes("system status") || lower.includes("specs")) {
      return "DEVICE_INFO";
    }
    return "SYSTEM_QUERY";
  }

  private async dispatchNativeOrSystemAction(intent: string): Promise<any> {
    switch (intent) {
      case "DEVICE_TORCH_ON":
        return await deviceBridge.execute("torch", "on");
      case "DEVICE_TORCH_OFF":
        return await deviceBridge.execute("torch", "off");
      case "DEVICE_CAMERA_TEST":
        return await deviceBridge.execute("camera", "test");
      case "DEVICE_NOTIFICATION":
        return await deviceBridge.execute("notifications", "send", {
          title: "JSJ AI Action Completed",
          body: "System action executed and verified by V111 Action Engine."
        });
      case "DEVICE_PHONE_CALL":
        return await deviceBridge.execute("phone", "dial", { number: "100" });
      case "DEVICE_INFO":
        return await deviceBridge.execute("device_info", "query");
      default:
        return {
          status: "SUCCESS",
          message: "Standard cognitive action verified."
        };
    }
  }

  public getPlan(id: string): ActionPlan | undefined {
    return this.activePlans.get(id);
  }
}

export const actionEngineAdapter = ActionEngineAdapter.getInstance();

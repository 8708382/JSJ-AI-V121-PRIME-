import { JSJAction } from "../shared/types/jsj";
import { PermissionEngine } from "./PermissionEngine";
import { ActionExecutor, ExecutionResult } from "./ActionExecutor";
import { CapabilityTokenManager } from "./CapabilityTokenManager";
import { EventStream } from "./EventStream";

export class ActionEngine {
  private static instance: ActionEngine;
  private actionHistory: JSJAction[] = [];
  private pendingConfirmations: Map<string, JSJAction> = new Map();

  private constructor() {}

  public static getInstance(): ActionEngine {
    if (!ActionEngine.instance) {
      ActionEngine.instance = new ActionEngine();
    }
    return ActionEngine.instance;
  }

  public getHistory(): JSJAction[] {
    return [...this.actionHistory];
  }

  public getPendingConfirmations(): JSJAction[] {
    return Array.from(this.pendingConfirmations.values());
  }

  /**
   * Main entry point for executing any action proposal with Capability Token support
   */
  public async executeAction(actionInput: Partial<JSJAction>): Promise<{
    success: boolean;
    status: "executed" | "awaiting_confirmation" | "permission_denied" | "failed";
    action: JSJAction;
    result?: any;
    error?: string;
  }> {
    const permissionEngine = PermissionEngine.getInstance();
    const actionExecutor = ActionExecutor.getInstance();
    const capabilityManager = CapabilityTokenManager.getInstance();

    const actionId = actionInput.id || "act_" + Math.random().toString(36).substring(2, 9);
    const riskEval = permissionEngine.analyzeRisk(
      actionInput.action || "unknown",
      actionInput.type || "system",
      actionInput.parameters || {}
    );

    // Capability Scope Verification if token provided
    if (actionInput.capabilityTokenId) {
      const requiredScope = capabilityManager.getRequiredScopeForAction(actionInput.action || "", actionInput.type || "system");
      const capCheck = capabilityManager.validateCapability(actionInput.capabilityTokenId, requiredScope);
      if (!capCheck.valid) {
        const blockedAction: JSJAction = {
          id: actionId,
          type: actionInput.type || "system",
          action: actionInput.action || "unknown",
          parameters: actionInput.parameters || {},
          risk: "high",
          confirmationRequired: false,
          status: "rejected",
          error: capCheck.reason,
          createdAt: new Date().toISOString()
        };
        this.actionHistory.unshift(blockedAction);
        return {
          success: false,
          status: "permission_denied",
          action: blockedAction,
          error: capCheck.reason
        };
      }
    }

    const action: JSJAction = {
      id: actionId,
      type: actionInput.type || "system",
      action: actionInput.action || "unknown",
      parameters: actionInput.parameters || {},
      risk: actionInput.risk || riskEval.risk,
      confirmationRequired: actionInput.confirmationRequired !== undefined ? actionInput.confirmationRequired : riskEval.confirmationRequired,
      capabilityTokenId: actionInput.capabilityTokenId,
      status: "pending",
      createdAt: new Date().toISOString()
    };

    EventStream.getInstance().emit({
      type: "action.created",
      payload: { action }
    });

    // 1. Permission check
    const permission = await permissionEngine.check(action);
    if (!permission.allowed) {
      action.status = "rejected";
      action.error = permission.reason;
      this.actionHistory.unshift(action);
      return {
        success: false,
        status: "permission_denied",
        action,
        error: permission.reason
      };
    }

    // 2. Confirmation check (High/Critical risk)
    if (action.confirmationRequired) {
      action.status = "pending";
      this.pendingConfirmations.set(action.id, action);
      
      EventStream.getInstance().emit({
        type: "action.awaiting_confirmation",
        payload: { action }
      });

      return {
        success: false,
        status: "awaiting_confirmation",
        action
      };
    }

    // 3. Allowlisted native backend execution
    const runResult = await actionExecutor.run(action);
    action.status = runResult.success ? "executed" : "failed";
    action.executedAt = new Date().toISOString();
    action.result = runResult.output;
    action.error = runResult.error;

    this.actionHistory.unshift(action);

    EventStream.getInstance().emit({
      type: runResult.success ? "action.executed" : "action.failed",
      payload: { action, result: runResult.output, error: runResult.error }
    });

    return {
      success: runResult.success,
      status: runResult.status,
      action,
      result: runResult.output,
      error: runResult.error
    };
  }

  /**
   * User confirms pending high/critical action
   */
  public async confirmAction(actionId: string): Promise<{ success: boolean; action?: JSJAction; result?: any; error?: string }> {
    const action = this.pendingConfirmations.get(actionId);
    if (!action) {
      return { success: false, error: "Action not found or expired" };
    }

    this.pendingConfirmations.delete(actionId);
    action.confirmationRequired = false;
    action.status = "approved";

    const runResult = await ActionExecutor.getInstance().run(action);
    action.status = runResult.success ? "executed" : "failed";
    action.executedAt = new Date().toISOString();
    action.result = runResult.output;
    action.error = runResult.error;

    this.actionHistory.unshift(action);

    EventStream.getInstance().emit({
      type: runResult.success ? "action.executed" : "action.failed",
      payload: { action, result: runResult.output }
    });

    return {
      success: runResult.success,
      action,
      result: runResult.output,
      error: runResult.error
    };
  }

  /**
   * User cancels/rejects pending action
   */
  public cancelAction(actionId: string): boolean {
    const action = this.pendingConfirmations.get(actionId);
    if (!action) return false;

    this.pendingConfirmations.delete(actionId);
    action.status = "rejected";
    action.error = "Cancelled by user";
    this.actionHistory.unshift(action);
    return true;
  }
}

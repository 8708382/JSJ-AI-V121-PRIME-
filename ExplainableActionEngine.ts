import { ExplainableAction, ActionRiskTier } from "../../shared/types/v110_5";

export class ExplainableActionEngine {
  private static instance: ExplainableActionEngine;

  private actions: ExplainableAction[] = [
    {
      id: "exp-act-101",
      timestamp: Date.now() - 1000 * 60 * 5,
      goal: "Improve Image Resolution & Dynamic Range",
      reason: "Image Agent detected 72dpi rendering in exported banner assets.",
      expectedResult: "Sharper 4K vector-aligned upscaling with crisp typography.",
      risk: "LOW",
      isReversible: true,
      initiatingAgent: "Image Optimization Agent",
      parameters: { targetScale: "4x", algorithm: "ESRGAN-Neural" },
      status: "pending_approval",
    },
    {
      id: "exp-act-102",
      timestamp: Date.now() - 1000 * 60 * 22,
      goal: "Purge Stale Local Model Weights from Offline Cache",
      reason: "Disk storage warning triggered: cache exceeds 1.8GB.",
      expectedResult: "Frees 850MB disk space without impacting active running agents.",
      risk: "MEDIUM",
      isReversible: false,
      initiatingAgent: "System Housekeeper",
      parameters: { directory: "/storage/models/cache", olderThanDays: 14 },
      status: "approved",
    },
  ];

  private constructor() {}

  public static getInstance(): ExplainableActionEngine {
    if (!ExplainableActionEngine.instance) {
      ExplainableActionEngine.instance = new ExplainableActionEngine();
    }
    return ExplainableActionEngine.instance;
  }

  public getActions(): ExplainableAction[] {
    return [...this.actions];
  }

  public createAction(
    goal: string,
    reason: string,
    expectedResult: string,
    risk: ActionRiskTier,
    isReversible: boolean,
    initiatingAgent: string,
    parameters: Record<string, any>
  ): ExplainableAction {
    const action: ExplainableAction = {
      id: `exp-act-${Date.now()}`,
      timestamp: Date.now(),
      goal,
      reason,
      expectedResult,
      risk,
      isReversible,
      initiatingAgent,
      parameters,
      status: "pending_approval",
    };
    this.actions.unshift(action);
    return action;
  }

  public updateActionStatus(
    actionId: string,
    status: "approved" | "modified" | "cancelled" | "executed",
    feedback?: string
  ): ExplainableAction | undefined {
    const action = this.actions.find((a) => a.id === actionId);
    if (!action) return undefined;

    action.status = status;
    if (feedback) action.userFeedback = feedback;
    return action;
  }
}

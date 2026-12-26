import {
  CognitiveControlPlaneState,
  CognitiveRoutingDecision,
  WorldState,
  WorldStateResolution,
  AgentConflict,
  TestingLabReport,
  DigitalTwinState,
  DigitalTwinSimulationResult,
  GovernorTelemetry,
  ResourceGovernorConfig,
  ExplainableAction,
  SystemEvent,
  CriticReview,
  SovereignAuditRecord,
  CopilotGoalSession,
  PriorityTier,
  ActionRiskTier,
} from "../shared/types/v110_5";

export class V110_5_Service {
  // 1. Cognitive Control Plane
  static async getControlPlane(): Promise<{ state: CognitiveControlPlaneState; decisions: CognitiveRoutingDecision[] }> {
    const res = await fetch("/api/v110_5/control-plane");
    return res.json();
  }

  static async evaluateRequest(input: string, source: string, priority?: PriorityTier): Promise<CognitiveRoutingDecision> {
    const res = await fetch("/api/v110_5/control-plane/evaluate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ input, source, priority }),
    });
    const data = await res.json();
    return data.decision;
  }

  // 2. World State Engine
  static async getWorldState(): Promise<WorldState> {
    const res = await fetch("/api/v110_5/world-state");
    const data = await res.json();
    return data.worldState;
  }

  static async resolveWorldQuery(query: string): Promise<WorldStateResolution> {
    const res = await fetch("/api/v110_5/world-state/resolve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    const data = await res.json();
    return data.resolution;
  }

  // 3. Conflict Resolution Engine
  static async getConflicts(): Promise<AgentConflict[]> {
    const res = await fetch("/api/v110_5/conflicts");
    const data = await res.json();
    return data.conflicts || [];
  }

  static async resolveConflict(conflictId: string, overrideWinner?: string): Promise<AgentConflict> {
    const res = await fetch("/api/v110_5/conflicts/resolve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conflictId, overrideWinner }),
    });
    const data = await res.json();
    return data.conflict;
  }

  // 4. Autonomous Testing Lab
  static async getTestingReports(): Promise<TestingLabReport[]> {
    const res = await fetch("/api/v110_5/testing-lab");
    const data = await res.json();
    return data.reports || [];
  }

  static async runTestSuite(moduleName: string, proposedChangeSummary: string, codeDiff: string): Promise<TestingLabReport> {
    const res = await fetch("/api/v110_5/testing-lab/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ moduleName, proposedChangeSummary, codeDiff }),
    });
    const data = await res.json();
    return data.report;
  }

  static async applyTestingLabChange(reportId: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch("/api/v110_5/testing-lab/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reportId }),
    });
    return res.json();
  }

  // 5. Digital Twin Sandbox
  static async getDigitalTwin(): Promise<{ state: DigitalTwinState; history: DigitalTwinSimulationResult[] }> {
    const res = await fetch("/api/v110_5/digital-twin");
    return res.json();
  }

  static async simulateTwin(actionTitle: string, sourceModule: string, simulatedChanges: any[]): Promise<DigitalTwinSimulationResult> {
    const res = await fetch("/api/v110_5/digital-twin/simulate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ actionTitle, sourceModule, simulatedChanges }),
    });
    const data = await res.json();
    return data.result;
  }

  // 6. Intelligent Resource Governor
  static async getResourceGovernor(): Promise<{ telemetry: GovernorTelemetry; config: ResourceGovernorConfig }> {
    const res = await fetch("/api/v110_5/resource-governor");
    return res.json();
  }

  static async requestAdmission(priority: PriorityTier, estimatedTokens?: number, estimatedCostUsd?: number) {
    const res = await fetch("/api/v110_5/resource-governor/admit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ priority, estimatedTokens, estimatedCostUsd }),
    });
    return res.json();
  }

  // 7. Explainable AI Actions
  static async getExplainableActions(): Promise<ExplainableAction[]> {
    const res = await fetch("/api/v110_5/explainable-actions");
    const data = await res.json();
    return data.actions || [];
  }

  static async updateActionStatus(actionId: string, status: string, feedback?: string): Promise<ExplainableAction> {
    const res = await fetch("/api/v110_5/explainable-actions/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ actionId, status, feedback }),
    });
    const data = await res.json();
    return data.action;
  }

  // 8. Event Intelligence Bus
  static async getEvents(): Promise<SystemEvent[]> {
    const res = await fetch("/api/v110_5/event-bus");
    const data = await res.json();
    return data.events || [];
  }

  static async publishEvent(topic: string, source: string, payload: any): Promise<SystemEvent> {
    const res = await fetch("/api/v110_5/event-bus/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, source, payload }),
    });
    const data = await res.json();
    return data.event;
  }

  // 9. Critic Agent
  static async getCriticReviews(): Promise<CriticReview[]> {
    const res = await fetch("/api/v110_5/critic");
    const data = await res.json();
    return data.reviews || [];
  }

  static async critiqueOutput(taskId: string, proposingAgent: string, taskTitle: string, outputSnippet: string): Promise<CriticReview> {
    const res = await fetch("/api/v110_5/critic/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ taskId, proposingAgent, taskTitle, outputSnippet }),
    });
    const data = await res.json();
    return data.review;
  }

  // 10. Sovereign Audit Timeline
  static async getAuditTimeline(): Promise<SovereignAuditRecord[]> {
    const res = await fetch("/api/v110_5/audit");
    const data = await res.json();
    return data.records || [];
  }

  // 11. Sovereign Copilot Mode
  static async getCopilotSession(): Promise<CopilotGoalSession> {
    const res = await fetch("/api/v110_5/copilot");
    const data = await res.json();
    return data.session;
  }

  static async selectCopilotPlan(planId: string): Promise<CopilotGoalSession> {
    const res = await fetch("/api/v110_5/copilot/select", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planId }),
    });
    const data = await res.json();
    return data.session;
  }

  static async executeCopilotPlan(): Promise<CopilotGoalSession> {
    const res = await fetch("/api/v110_5/copilot/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();
    return data.session;
  }

  static async rollbackCopilot(): Promise<CopilotGoalSession> {
    const res = await fetch("/api/v110_5/copilot/rollback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();
    return data.session;
  }

  static async submitCopilotGoal(goal: string): Promise<CopilotGoalSession> {
    const res = await fetch("/api/v110_5/copilot/goal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ goal }),
    });
    const data = await res.json();
    return data.session;
  }
}

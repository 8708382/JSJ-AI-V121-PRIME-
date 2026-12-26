import {
  KillSwitchStatus,
  SystemSnapshot,
  CompressedContext,
  UniversalTool,
  ToolExecutionResult,
  SimulationPlan,
  PersonalityConfig,
  DetectedUserStyle,
  Workflow,
  ProactiveSuggestion,
  CollaborationProject,
  LearnedStrategy,
  IntelligenceTelemetry,
  MarketplaceSkill,
} from "../shared/types/v110_4";

export class V110_4_Service {
  // 1. Emergency Kill Switch
  static async getKillSwitch(): Promise<{ status: KillSwitchStatus; snapshots: SystemSnapshot[] }> {
    const res = await fetch("/api/v110_4/kill-switch");
    return res.json();
  }

  static async triggerEmergencyStop(reason: string, triggeredBy: string = "Operator"): Promise<{
    success: boolean;
    status: KillSwitchStatus;
    snapshot: SystemSnapshot;
  }> {
    const res = await fetch("/api/v110_4/kill-switch/stop", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reason, triggeredBy }),
    });
    return res.json();
  }

  static async resumeSystem(): Promise<{ success: boolean; status: KillSwitchStatus }> {
    const res = await fetch("/api/v110_4/kill-switch/resume", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    return res.json();
  }

  static async restoreSnapshot(snapshotId: string): Promise<{ success: boolean; message: string; snapshot?: SystemSnapshot }> {
    const res = await fetch("/api/v110_4/kill-switch/restore", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ snapshotId }),
    });
    return res.json();
  }

  // 2. Context Compression
  static async getCompressionHistory(): Promise<CompressedContext[]> {
    const res = await fetch("/api/v110_4/compression/history");
    const data = await res.json();
    return data.history || [];
  }

  static async compressMessages(messages: string[]): Promise<CompressedContext> {
    const res = await fetch("/api/v110_4/compression/compress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
    });
    const data = await res.json();
    return data.compressed;
  }

  // 3. Universal Tool Gateway
  static async getTools(): Promise<{ tools: UniversalTool[]; logs: ToolExecutionResult[] }> {
    const res = await fetch("/api/v110_4/tools");
    const data = await res.json();
    return { tools: data.tools || [], logs: data.logs || [] };
  }

  static async executeTool(toolId: string, parameters: Record<string, any>, callerAgent: string = "Operator"): Promise<ToolExecutionResult> {
    const res = await fetch("/api/v110_4/tools/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toolId, parameters, callerAgent }),
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || "Tool execution failed");
    return data.result;
  }

  // 4. Simulation Mode
  static async getSimulationPlans(): Promise<SimulationPlan[]> {
    const res = await fetch("/api/v110_4/simulation/plans");
    const data = await res.json();
    return data.plans || [];
  }

  static async runSimulation(taskDescription: string): Promise<SimulationPlan> {
    const res = await fetch("/api/v110_4/simulation/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ taskDescription }),
    });
    const data = await res.json();
    return data.plan;
  }

  static async updateSimulationStatus(id: string, status: "executed" | "cancelled" | "modified"): Promise<SimulationPlan> {
    const res = await fetch("/api/v110_4/simulation/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    const data = await res.json();
    return data.plan;
  }

  // 5. Adaptive Personality
  static async getPersonality(): Promise<{ config: PersonalityConfig; detectedStyle: DetectedUserStyle }> {
    const res = await fetch("/api/v110_4/personality");
    return res.json();
  }

  static async updatePersonality(config: Partial<PersonalityConfig>): Promise<PersonalityConfig> {
    const res = await fetch("/api/v110_4/personality/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ config }),
    });
    const data = await res.json();
    return data.config;
  }

  static async analyzePrompt(text: string): Promise<{ detected: DetectedUserStyle; sampleResponse: string }> {
    const res = await fetch("/api/v110_4/personality/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    return res.json();
  }

  // 6. Workflow Builder
  static async getWorkflows(): Promise<Workflow[]> {
    const res = await fetch("/api/v110_4/workflows");
    const data = await res.json();
    return data.workflows || [];
  }

  static async toggleWorkflow(id: string): Promise<boolean> {
    const res = await fetch("/api/v110_4/workflows/toggle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const data = await res.json();
    return data.active;
  }

  static async executeWorkflow(id: string): Promise<{ success: boolean; message: string; stepsExecuted: number }> {
    const res = await fetch("/api/v110_4/workflows/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    return res.json();
  }

  // 7. Proactive Mode
  static async getProactiveSuggestions(): Promise<ProactiveSuggestion[]> {
    const res = await fetch("/api/v110_4/proactive/suggestions");
    const data = await res.json();
    return data.suggestions || [];
  }

  static async approveSuggestion(id: string): Promise<{ success: boolean; message: string; suggestion: ProactiveSuggestion }> {
    const res = await fetch("/api/v110_4/proactive/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    return res.json();
  }

  static async dismissSuggestion(id: string): Promise<{ success: boolean }> {
    const res = await fetch("/api/v110_4/proactive/dismiss", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    return res.json();
  }

  // 8. Collaboration Workspace
  static async getCollaborationProject(): Promise<CollaborationProject> {
    const res = await fetch("/api/v110_4/collaboration");
    const data = await res.json();
    return data.project;
  }

  static async advanceCollaborationStage(): Promise<CollaborationProject> {
    const res = await fetch("/api/v110_4/collaboration/advance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();
    return data.project;
  }

  static async addCollaborationContext(key: string, value: string, author: string): Promise<CollaborationProject> {
    const res = await fetch("/api/v110_4/collaboration/context", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value, author }),
    });
    const data = await res.json();
    return data.project;
  }

  // 9. Sovereign Learning Layer & Telemetry
  static async getLearnedStrategies(): Promise<LearnedStrategy[]> {
    const res = await fetch("/api/v110_4/learning/strategies");
    const data = await res.json();
    return data.strategies || [];
  }

  static async approveStrategy(id: string): Promise<{ success: boolean; strategy?: LearnedStrategy }> {
    const res = await fetch("/api/v110_4/learning/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    return res.json();
  }

  static async getTelemetry(): Promise<IntelligenceTelemetry> {
    const res = await fetch("/api/v110_4/telemetry");
    const data = await res.json();
    return data.telemetry;
  }

  // 10. Marketplace
  static async getMarketplaceSkills(): Promise<MarketplaceSkill[]> {
    const res = await fetch("/api/v110_4/marketplace");
    const data = await res.json();
    return data.skills || [];
  }

  static async toggleMarketplaceInstall(id: string): Promise<MarketplaceSkill | null> {
    const res = await fetch("/api/v110_4/marketplace/install", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const data = await res.json();
    return data.skill;
  }

  static async toggleMarketplaceEnable(id: string): Promise<MarketplaceSkill | null> {
    const res = await fetch("/api/v110_4/marketplace/toggle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const data = await res.json();
    return data.skill;
  }
}

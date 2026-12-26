import {
  ModelProfile,
  MetaRoutingDecision,
  Mission,
  TaskPerformanceAnalysis,
  StrategyMemory,
  DeviceNode,
  DeviceHandoffPayload,
  VoiceInteractionState,
  SplitCommand,
  ScreenAnalysisResult,
  GraphEntity,
  GraphRelationship,
  KnowledgeFactVersion,
  SecuritySecretItem,
  SecurityAuditLog,
  CostGovernorStats,
  PluginSkillManifest
} from "../shared/types/v110_3";

export class V110_3_Service {
  // 1. Meta-Orchestrator & Model Router 2.0
  static async getModels(): Promise<ModelProfile[]> {
    const res = await fetch("/api/v110_3/meta/models");
    const data = await res.json();
    return data.models || [];
  }

  static async evaluateGoal(goal: string, timeBudget: number = 30): Promise<MetaRoutingDecision> {
    const res = await fetch("/api/v110_3/meta/evaluate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ goal, timeBudget })
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || "Evaluation failed");
    return data.decision;
  }

  // 2. Mission Control
  static async getMissions(): Promise<Mission[]> {
    const res = await fetch("/api/v110_3/missions");
    const data = await res.json();
    return data.missions || [];
  }

  static async createMission(title: string, objective: string, owner?: string): Promise<Mission> {
    const res = await fetch("/api/v110_3/missions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, objective, owner })
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || "Failed to create mission");
    return data.mission;
  }

  static async advanceMilestone(missionId: string, milestoneId: string): Promise<Mission> {
    const res = await fetch(`/api/v110_3/missions/${missionId}/advance`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ milestoneId })
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || "Failed to advance milestone");
    return data.mission;
  }

  // 3. Self-Improving System
  static async getImprovingLogs(): Promise<{ logs: TaskPerformanceAnalysis[]; strategies: StrategyMemory[] }> {
    const [resLogs, resStrat] = await Promise.all([
      fetch("/api/v110_3/improving/logs"),
      fetch("/api/v110_3/improving/strategies")
    ]);
    const dataLogs = await resLogs.json();
    const dataStrat = await resStrat.json();
    return {
      logs: dataLogs.logs || [],
      strategies: dataStrat.strategies || []
    };
  }

  static async approveRecommendation(recId: string): Promise<boolean> {
    const res = await fetch("/api/v110_3/improving/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ recommendationId: recId })
    });
    const data = await res.json();
    return data.success;
  }

  static async rejectRecommendation(recId: string): Promise<boolean> {
    const res = await fetch("/api/v110_3/improving/reject", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ recommendationId: recId })
    });
    const data = await res.json();
    return data.success;
  }

  // 4. Multi-Device Sovereign Sync
  static async getDevices(): Promise<{ devices: DeviceNode[]; handoffs: DeviceHandoffPayload[] }> {
    const res = await fetch("/api/v110_3/devices");
    const data = await res.json();
    return {
      devices: data.devices || [],
      handoffs: data.handoffs || []
    };
  }

  static async handoffTask(payload: {
    fromDeviceId: string;
    toDeviceId: string;
    taskId: string;
    taskTitle: string;
    context?: Record<string, any>;
  }): Promise<DeviceHandoffPayload> {
    const res = await fetch("/api/v110_3/devices/handoff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || "Handoff failed");
    return data.handoff;
  }

  // 5. Advanced Voice Intelligence 3.0
  static async getVoiceState(): Promise<VoiceInteractionState> {
    const res = await fetch("/api/v110_3/voice/state");
    const data = await res.json();
    return data.state;
  }

  static async triggerVoiceInterrupt(phrase: string = "Ruko JSJ..."): Promise<any> {
    const res = await fetch("/api/v110_3/voice/interrupt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phrase })
    });
    return await res.json();
  }

  static async splitVoiceCommands(voicePrompt: string): Promise<SplitCommand[]> {
    const res = await fetch("/api/v110_3/voice/split-commands", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ voicePrompt })
    });
    const data = await res.json();
    return data.commands || [];
  }

  static async resolveContextualVoice(prompt: string): Promise<{ resolvedPrompt: string; wasContextual: boolean }> {
    const res = await fetch("/api/v110_3/voice/context-followup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    return await res.json();
  }

  // 6. Screen + App Intelligence
  static async getScreenAnalysis(): Promise<ScreenAnalysisResult> {
    const res = await fetch("/api/v110_3/screen/analysis");
    const data = await res.json();
    return data.analysis;
  }

  static async analyzeScreenCapture(image?: string): Promise<ScreenAnalysisResult> {
    const res = await fetch("/api/v110_3/screen/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image })
    });
    const data = await res.json();
    return data.analysis;
  }

  static async confirmScreenFix(): Promise<{ success: boolean; message: string }> {
    const res = await fetch("/api/v110_3/screen/confirm-fix", {
      method: "POST"
    });
    return await res.json();
  }

  // 7. Knowledge Graph Memory
  static async getKnowledgeGraph(): Promise<{
    entities: GraphEntity[];
    relationships: GraphRelationship[];
    factVersions: KnowledgeFactVersion[];
  }> {
    const res = await fetch("/api/v110_3/graph");
    const data = await res.json();
    return {
      entities: data.entities || [],
      relationships: data.relationships || [],
      factVersions: data.factVersions || []
    };
  }

  static async addGraphEntity(name: string, type: GraphEntity["type"], attributes: Record<string, any> = {}): Promise<GraphEntity> {
    const res = await fetch("/api/v110_3/graph/entity", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, type, attributes })
    });
    const data = await res.json();
    return data.entity;
  }

  static async linkGraphEntities(fromId: string, toId: string, relation: GraphRelationship["relation"], weight: number = 1.0): Promise<GraphRelationship> {
    const res = await fetch("/api/v110_3/graph/link", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fromId, toId, relation, weight })
    });
    const data = await res.json();
    return data.link;
  }

  static async updateFactVersion(entityId: string, key: string, value: any, source?: string): Promise<any> {
    const res = await fetch("/api/v110_3/graph/fact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entityId, key, value, source })
    });
    return await res.json();
  }

  // 8. Sovereign Security Vault & Cost Governor
  static async getVaultAndGovernor(): Promise<{
    secrets: SecuritySecretItem[];
    auditLogs: SecurityAuditLog[];
    stats: CostGovernorStats;
  }> {
    const [resV, resG] = await Promise.all([
      fetch("/api/v110_3/security/vault"),
      fetch("/api/v110_3/governor/stats")
    ]);
    const dataV = await resV.json();
    const dataG = await resG.json();
    return {
      secrets: dataV.secrets || [],
      auditLogs: dataV.auditLogs || [],
      stats: dataG.stats
    };
  }

  static async rotateSecret(secretId: string): Promise<boolean> {
    const res = await fetch("/api/v110_3/security/rotate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secretId })
    });
    const data = await res.json();
    return data.success;
  }

  // 9. Plugin & Skill SDK
  static async getPlugins(): Promise<PluginSkillManifest[]> {
    const res = await fetch("/api/v110_3/plugins");
    const data = await res.json();
    return data.plugins || [];
  }

  static async togglePlugin(pluginId: string): Promise<boolean> {
    const res = await fetch("/api/v110_3/plugins/toggle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pluginId })
    });
    const data = await res.json();
    return data.success;
  }
}

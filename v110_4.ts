// JSJ AI V110.4 — Sovereign Evolution Engine Types

export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

// 1. Emergency Kill Switch
export interface KillSwitchStatus {
  isKilled: boolean;
  triggeredAt?: number;
  triggeredBy?: string;
  reason?: string;
  stoppedTasksCount: number;
  revokedTokensCount: number;
  checkpointSnapshotId?: string;
}

export interface SystemSnapshot {
  id: string;
  timestamp: number;
  stoppedTasks: { id: string; title: string; agent: string }[];
  revokedTokenIds: string[];
  activeAgentsFrozen: string[];
  memoryHead: string;
}

// 2. Context Compression Engine
export interface CompressedContext {
  id: string;
  timestamp: number;
  originalMessageCount: number;
  originalTokens: number;
  compressedTokens: number;
  savingsPercentage: number;
  facts: string[];
  decisions: string[];
  openTasks: string[];
  userPreferences: string[];
  summary: string;
}

// 3. Universal Tool Gateway
export interface UniversalTool {
  id: string;
  name: string;
  description: string;
  category: "system" | "device" | "internet" | "coding" | "workspace";
  inputSchema: {
    type: "object";
    properties: Record<string, { type: string; description: string; required?: boolean }>;
  };
  permissions: string[];
  riskLevel: RiskLevel;
  timeoutMs: number;
  retryPolicy: {
    maxRetries: number;
    backoffMs: number;
  };
  status: "online" | "degraded" | "blocked";
  invocationCount: number;
}

export interface ToolExecutionRequest {
  toolId: string;
  parameters: Record<string, any>;
  callerAgent: string;
}

export interface ToolExecutionResult {
  executionId: string;
  toolId: string;
  success: boolean;
  output: any;
  executionTimeMs: number;
  riskAcknowledged: boolean;
  timestamp: number;
}

// 4. Simulation Mode (Dry-Run)
export interface SimulationStep {
  stepNumber: number;
  actionName: string;
  target: string;
  predictedOutcome: string;
  risk: RiskLevel;
  reversible: boolean;
}

export interface SimulationPlan {
  id: string;
  taskDescription: string;
  createdAt: number;
  overallRisk: RiskLevel;
  steps: SimulationStep[];
  projectedStateDiff: string[];
  status: "simulated" | "executed" | "cancelled" | "modified";
}

// 5. Adaptive Personality Engine
export interface PersonalityConfig {
  brevity: "short" | "balanced" | "detailed";
  tone: "friendly" | "formal" | "tech_savvy";
  language: "hinglish" | "hindi" | "english" | "auto";
  voicePersona: "jarvis" | "mitra" | "sovereign_core";
  autoAdaptationEnabled: boolean;
}

export interface DetectedUserStyle {
  detectedLanguage: "hinglish" | "hindi" | "english";
  averageLength: "short" | "medium" | "long";
  formalityScore: number; // 0 (casual) - 100 (formal)
  recommendedTone: "friendly" | "formal" | "tech_savvy";
  confidence: number;
}

// 6. AI Workflow Builder
export interface WorkflowBlock {
  id: string;
  type: "TRIGGER" | "AI" | "CONDITION" | "ACTION" | "RESULT";
  title: string;
  description: string;
  config: Record<string, any>;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  active: boolean;
  blocks: WorkflowBlock[];
  executionCount: number;
  lastExecuted?: number;
}

// 7. Agent Marketplace & Skill Store
export interface MarketplaceSkill {
  id: string;
  name: string;
  icon: string;
  category: "Coding" | "Communication" | "Design" | "Analytics" | "Android" | "Security";
  description: string;
  author: string;
  version: string;
  reviewStatus: "verified" | "community" | "experimental";
  permissions: string[];
  installed: boolean;
  enabled: boolean;
  downloads: number;
  rating: number;
}

// 8. AI Collaboration Mode (Shared Workspace)
export interface CollaborationAgent {
  id: string;
  role: "Planner" | "Research Agent" | "Coding Agent" | "Reviewer";
  name: string;
  currentFocus: string;
  status: "idle" | "working" | "done" | "waiting";
  avatar: string;
}

export interface CollaborationProject {
  id: string;
  title: string;
  status: "planning" | "researching" | "coding" | "reviewing" | "completed";
  agents: CollaborationAgent[];
  sharedContext: {
    id: string;
    key: string;
    value: string;
    updatedBy: string;
    timestamp: number;
  }[];
  outputArtifact?: {
    filename: string;
    content: string;
    approved: boolean;
  };
}

// 9. Sovereign Learning Layer & Strategy Memory
export interface LearnedStrategy {
  id: string;
  taskType: string;
  successfulPattern: string;
  appliedCount: number;
  successRate: number;
  approvedByHuman: boolean;
  createdAt: number;
  lastUsed: number;
}

// 10. Sovereign Intelligence Score Telemetry
export interface IntelligenceTelemetry {
  overallScore: number; // e.g. 94 / 100
  memoryAccuracy: number; // e.g. 92%
  taskSuccessRate: number; // e.g. 96%
  agentReliability: number; // e.g. 91%
  averageLatencySec: number; // e.g. 1.8s
  userApprovalRate: number; // e.g. 98%
  totalTasksEvaluated: number;
  benchmarkUpdated: number;
}

// 11. Proactive Mode
export interface ProactiveSuggestion {
  id: string;
  type: "battery" | "pending_task" | "agent_retry" | "security_alert";
  title: string;
  message: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  suggestedAction: string;
  actionPayload: any;
  status: "pending" | "approved" | "dismissed";
  timestamp: number;
}

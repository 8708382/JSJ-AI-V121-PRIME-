import { Task, TaskStep, ActionRiskLevel, CapabilityScope } from "./jsj";

// ==========================================
// 1. Meta-Orchestrator & Dynamic Model Router 2.0
// ==========================================

export type ModelTier = "fast" | "reasoning" | "coding" | "vision" | "image";

export interface ModelProfile {
  id: string;
  name: string;
  provider: "gemini" | "openai" | "anthropic" | "local";
  tier: ModelTier;
  costPer1kTokens: number; // in USD cents
  speedMs: number;
  qualityScore: number; // 1-100
  availability: number; // 0-1 (e.g. 0.999)
  contextWindow: number;
  supportsVision: boolean;
  supportsTools: boolean;
}

export interface MetaRoutingDecision {
  taskComplexity: "simple" | "moderate" | "complex" | "extreme";
  estimatedRisk: ActionRiskLevel;
  estimatedCostCents: number;
  executionMode: "sequential" | "parallel_dag" | "hybrid";
  selectedModel: ModelProfile;
  fallbackModel: ModelProfile;
  primaryAgent: string;
  supportAgents: string[];
  subTasksCount: number;
  rationale: string;
}

// ==========================================
// 2. Self-Improving System
// ==========================================

export interface TaskPerformanceAnalysis {
  taskId: string;
  executionTimeMs: number;
  tokensConsumed: number;
  costUsd: number;
  success: boolean;
  latencyBottleneck?: string;
  failurePoints: string[];
  agentEfficiency: Record<string, number>; // agentId -> score (0-100)
  recommendation: {
    id: string;
    title: string;
    description: string;
    suggestedRoutingChange?: string;
    status: "pending_approval" | "approved" | "rejected";
    timestamp: string;
  };
}

export interface StrategyMemory {
  id: string;
  taskType: string;
  bestModelId: string;
  bestAgentSequence: string[];
  avgLatencyMs: number;
  successRate: number;
  learnedAt: string;
  appliedCount: number;
}

// ==========================================
// 3. Mission Control (Goal Mode 2.0)
// ==========================================

export type MissionStatus = "planning" | "active" | "paused" | "completed" | "review";

export interface MissionArtifact {
  id: string;
  name: string;
  type: "code" | "document" | "diagram" | "dataset" | "model_weights";
  urlOrPath: string;
  createdAt: string;
}

export interface MissionProject {
  id: string;
  missionId: string;
  title: string;
  description: string;
  status: "pending" | "in_progress" | "completed";
  assignedAgent: string;
  progress: number;
  taskIds: string[];
  artifacts: MissionArtifact[];
}

export interface MissionMilestoneV2 {
  id: string;
  missionId: string;
  order: number;
  title: string;
  description: string;
  status: "pending" | "in_progress" | "completed";
  progress: number;
  projects: MissionProject[];
}

export interface Mission {
  id: string;
  title: string;
  objective: string;
  owner: string;
  status: MissionStatus;
  overallProgress: number; // 0-100
  milestones: MissionMilestoneV2[];
  totalTasks: number;
  completedTasks: number;
  artifactsCount: number;
  createdAt: string;
  updatedAt: string;
  reviewNotes?: string[];
}

// ==========================================
// 4. Multi-Device Sovereign Sync
// ==========================================

export type DeviceType = "android_phone" | "desktop" | "web_browser" | "tablet";

export interface DeviceNode {
  deviceId: string;
  deviceName: string;
  deviceType: DeviceType;
  platform: string;
  ipAddress?: string;
  batteryLevel?: number;
  isOnline: boolean;
  lastSeen: string;
  activeContextId?: string;
  currentTaskTitle?: string;
  devicePermissions: CapabilityScope[];
}

export interface DeviceHandoffPayload {
  handoffId: string;
  fromDeviceId: string;
  toDeviceId: string;
  taskId: string;
  taskTitle: string;
  serializedContext: Record<string, any>;
  timestamp: string;
  status: "initiated" | "accepted" | "synced" | "failed";
}

// ==========================================
// 5. Advanced Voice Intelligence 3.0
// ==========================================

export interface SplitCommand {
  id: string;
  rawFragment: string;
  actionType: "torch" | "app" | "battery" | "memory" | "search" | "custom";
  parameters: Record<string, any>;
  executionOrder: number;
  parallel: boolean;
  status: "pending" | "executing" | "completed" | "interrupted";
}

export interface VoiceInteractionState {
  isListening: boolean;
  isSpeaking: boolean;
  currentSpeechText?: string;
  interruptedBy?: string;
  activeContextVariable?: {
    lastDeviceAction?: string; // e.g., "torch_on"
    targetEntity?: string;      // e.g., "torch"
    lastTimestamp: number;
  };
  splitCommands: SplitCommand[];
}

// ==========================================
// 6. Screen + App Intelligence
// ==========================================

export interface ScreenUIElement {
  id: string;
  type: "button" | "input" | "text" | "image" | "card" | "error_banner";
  label: string;
  bounds: { x: number; y: number; width: number; height: number };
  clickable: boolean;
  confidence: number;
  suggestedAction?: string;
}

export interface ScreenAnalysisResult {
  screenId: string;
  appPackage?: string;
  appName: string;
  ocrDetectedText: string[];
  elements: ScreenUIElement[];
  identifiedIntent: string;
  proposedFix: {
    title: string;
    description: string;
    actionScript: string;
    risk: ActionRiskLevel;
    requiresConfirmation: boolean;
  };
  confirmed: boolean;
  executionStatus: "idle" | "awaiting_user" | "confirmed" | "executing" | "resolved";
}

// ==========================================
// 7. Knowledge Graph Memory
// ==========================================

export interface GraphEntity {
  id: string;
  name: string;
  type: "person" | "project" | "agent" | "technology" | "preference" | "concept";
  attributes: Record<string, any>;
  createdAt: string;
}

export interface GraphRelationship {
  id: string;
  fromEntityId: string;
  toEntityId: string;
  relation: "owns" | "version" | "has" | "preference" | "depends_on" | "uses" | "created_by";
  weight: number;
  metadata?: Record<string, any>;
}

export interface KnowledgeFactVersion {
  factId: string;
  entityId: string;
  key: string;
  value: any;
  version: number;
  isLatestVerified: boolean;
  updatedAt: string;
  source: string;
  supersededReason?: string;
}

// ==========================================
// 8. Sovereign Security Vault & Cost Governor
// ==========================================

export interface SecuritySecretItem {
  id: string;
  keyName: string;
  maskedValue: string;
  type: "api_key" | "device_token" | "session_key" | "capability_token" | "ssh_key";
  expiresAt?: string;
  lastRotated: string;
  boundDevice?: string;
  status: "active" | "expiring_soon" | "revoked";
}

export interface SecurityAuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  resource: string;
  status: "allowed" | "blocked" | "flagged";
  ipOrDevice: string;
  threatScore: number; // 0-100
}

export interface CostGovernorStats {
  todayCostUsd: number;
  monthlyBudgetUsd: number;
  avgLatencyMs: number;
  totalTokensToday: number;
  cachedRequestsCount: number;
  failedRequestsCount: number;
  modelUsageBreakdown: {
    model: string;
    callsCount: number;
    tokens: number;
    costUsd: number;
  }[];
}

// ==========================================
// 9. Plugin & Skill SDK
// ==========================================

export interface PluginSkillManifest {
  id: string;
  name: string;
  version: string;
  description: string;
  author: string;
  capabilities: string[];
  permissions: CapabilityScope[];
  schema: {
    inputs: Record<string, { type: string; required: boolean; description: string }>;
    outputs: Record<string, { type: string; description: string }>;
  };
  status: "installed" | "active" | "disabled";
}

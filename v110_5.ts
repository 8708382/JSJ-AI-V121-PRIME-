// JSJ AI V110.5 — Sovereign Nexus Types
// Production-grade Reliability, Multi-Agent Arbitration & Safe Execution

export type PriorityTier = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
export type ActionRiskTier = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

// ==========================================
// 1. Cognitive Control Plane
// ==========================================
export interface CognitiveControlPlaneState {
  isActive: boolean;
  killSwitchEngaged: boolean;
  activePriorityQueueCount: number;
  tokensConsumedToday: number;
  tokenLimitToday: number;
  apiBudgetUsedUsd: number;
  apiBudgetLimitUsd: number;
  activeAgentsCount: number;
  maxConcurrentAgents: number;
  autoArbitrationEnabled: boolean;
  criticReviewMandatoryForHighRisk: boolean;
}

export interface CognitiveRoutingDecision {
  requestId: string;
  timestamp: number;
  input: string;
  source: "user_chat" | "voice_stream" | "workflow_engine" | "proactive_agent";
  priority: PriorityTier;
  contextSummary: string;
  policyChecksPassed: boolean;
  selectedModel: string;
  assignedAgents: string[];
  requiredTools: string[];
  estimatedCostUsd: number;
  requiresHumanApproval: boolean;
  rejectionReason?: string;
  status: "admitted" | "queued" | "rejected" | "executing" | "completed";
}

// ==========================================
// 2. World State Engine
// ==========================================
export interface WorldState {
  lastUpdated: number;
  userContext: {
    userId: string;
    name: string;
    activeProject: string;
    currentMode: string;
    preferredLanguage: string;
  };
  activeTasks: {
    id: string;
    title: string;
    agent: string;
    progress: number;
    status: "running" | "pending" | "paused" | "failed";
    priority: PriorityTier;
    lastActive: number;
  }[];
  deviceState: {
    batteryLevel: number;
    isCharging: boolean;
    networkType: "5G" | "WiFi" | "Offline";
    cpuUsage: number;
    memoryUsageMb: number;
    storageRemainingGb: number;
    thermalState: "nominal" | "warm" | "throttled";
  };
  installedSkills: {
    id: string;
    name: string;
    enabled: boolean;
    permissions: string[];
  }[];
  currentPermissions: Record<string, boolean>;
  pendingApprovals: {
    id: string;
    title: string;
    risk: ActionRiskTier;
    initiator: string;
    createdAt: number;
  }[];
  openWorkflows: {
    id: string;
    name: string;
    status: "idle" | "running" | "awaiting_approval";
  }[];
  systemHealth: {
    status: "healthy" | "degraded" | "critical";
    uptimeSeconds: number;
    circuitBreakersTripped: number;
  };
}

export interface WorldStateResolution {
  query: string;
  identifiedEntity: string;
  entityType: "task" | "workflow" | "device" | "approval";
  confidence: number;
  targetId: string;
  recommendedAction: string;
  explanation: string;
}

// ==========================================
// 3. Conflict Resolution Engine
// ==========================================
export interface AgentProposal {
  agentName: string;
  recommendation: string;
  rationale: string;
  codeSnippetOrAction?: string;
  estimatedRisk: ActionRiskTier;
  confidence: number;
  evidenceScore: number;
}

export interface AgentConflict {
  id: string;
  timestamp: number;
  topic: string;
  proposals: AgentProposal[];
  status: "detected" | "evaluating" | "resolved" | "escalated_to_user";
  evidenceRanking: {
    agentName: string;
    score: number;
    strengths: string[];
    weaknesses: string[];
  }[];
  policyCheckSummary: {
    securityCompliance: boolean;
    performanceImpact: string;
    licenseSafety: boolean;
  };
  resolution?: {
    winningAgent: string;
    consensusRecommendation: string;
    justification: string;
    requiredSafetyGuards: string[];
    userApprovalNeeded: boolean;
  };
}

// ==========================================
// 4. Autonomous Testing Lab
// ==========================================
export type TestStageStatus = "pending" | "running" | "passed" | "failed" | "skipped";

export interface StaticAnalysisIssue {
  line?: number;
  severity: "info" | "warning" | "error";
  rule: string;
  message: string;
}

export interface TestCaseResult {
  name: string;
  durationMs: number;
  passed: boolean;
  error?: string;
}

export interface TestingLabReport {
  id: string;
  timestamp: number;
  moduleName: string;
  proposedChangeSummary: string;
  overallStatus: "passed" | "failed" | "awaiting_review";
  stages: {
    staticAnalysis: {
      status: TestStageStatus;
      issuesFound: StaticAnalysisIssue[];
      score: number;
    };
    unitTests: {
      status: TestStageStatus;
      total: number;
      passed: number;
      failed: number;
      tests: TestCaseResult[];
    };
    integrationTests: {
      status: TestStageStatus;
      passed: boolean;
      networkCallsVerified: number;
    };
    securityChecks: {
      status: TestStageStatus;
      vulnerabilitiesDetected: number;
      owaspCompliance: boolean;
    };
    sandboxExecution: {
      status: TestStageStatus;
      memoryLeakDetected: boolean;
      exitCode: number;
      sandboxExecutionMs: number;
    };
  };
  diffReport: {
    filesChanged: string[];
    linesAdded: number;
    linesRemoved: number;
    codeDiffPreview: string;
  };
  productionReady: boolean;
  appliedToProduction: boolean;
}

// ==========================================
// 5. Digital Twin / System Sandbox
// ==========================================
export interface DigitalTwinState {
  syncedTimestamp: number;
  realSystemChecksum: string;
  twinSystemChecksum: string;
  isolatedDbActive: boolean;
  mockNetworkLatencyMs: number;
}

export interface StateDiffItem {
  key: string;
  before: string | number | boolean;
  after: string | number | boolean;
  impactLevel: "cosmetic" | "stateful" | "destructive";
}

export interface DigitalTwinSimulationResult {
  id: string;
  timestamp: number;
  actionTitle: string;
  sourceModule: string;
  diffItems: StateDiffItem[];
  isSafe: boolean;
  unintendedSideEffects: string[];
  decision: "APPROVED_FOR_EXECUTION" | "BLOCKED_POTENTIAL_HAZARD" | "REQUIRES_OVERRIDE";
  rollbackPlanHash: string;
}

// ==========================================
// 6. Intelligent Resource Governor
// ==========================================
export interface ResourceGovernorConfig {
  dailyTokenBudget: number;
  dailyApiBudgetUsd: number;
  maxConcurrentAgents: number;
  rateLimitRequestsPerMin: number;
  enforceStrictPriority: boolean;
}

export interface GovernorTelemetry {
  tokensUsedToday: number;
  tokensBudget: number;
  apiSpendUsdToday: number;
  apiBudgetUsd: number;
  activeAgents: number;
  queueDepths: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  throttledRequestsCount: number;
  averageLatencyMs: number;
}

// ==========================================
// 7. Explainable AI Actions
// ==========================================
export interface ExplainableAction {
  id: string;
  timestamp: number;
  goal: string;
  reason: string;
  expectedResult: string;
  risk: ActionRiskTier;
  isReversible: boolean;
  initiatingAgent: string;
  parameters: Record<string, any>;
  status: "pending_approval" | "approved" | "modified" | "cancelled" | "executed";
  userFeedback?: string;
}

// ==========================================
// 8. Event Intelligence Bus
// ==========================================
export type EventTopic =
  | "task.created"
  | "task.updated"
  | "task.completed"
  | "agent.started"
  | "agent.completed"
  | "memory.conflict"
  | "workflow.triggered"
  | "approval.requested"
  | "system.warning"
  | "kill_switch.activated"
  | "test.completed"
  | "copilot.suggested"
  | "device.registered"
  | "device.trusted"
  | "device.revoked"
  | "device.online"
  | "device.offline"
  | "world_state.updated"
  | "world_state.conflict"
  | "offline.task.queued"
  | "offline.sync.started"
  | "offline.sync.completed"
  | "offline.sync.failed"
  | "handoff.proposed"
  | "handoff.approved"
  | "handoff.transferring"
  | "handoff.completed"
  | "handoff.failed"
  | "edge.route.selected"
  | "memory.sync.started"
  | "memory.merged"
  | "continuous.checkpoint.created"
  | "continuous.recovery.started"
  | "continuous.task.resumed"
  | (string & {});

export interface SystemEvent {
  id: string;
  topic: EventTopic;
  timestamp: number;
  source: string;
  payload: Record<string, any>;
  correlationId?: string;
}

// ==========================================
// 9. Self-Review & Critic Agent
// ==========================================
export interface CriticIssue {
  type: "hallucination" | "security_flaw" | "missing_requirement" | "logic_bug" | "bad_practice";
  severity: "critical" | "major" | "minor";
  description: string;
  remediationAdvice: string;
}

export interface CriticReview {
  id: string;
  taskId: string;
  timestamp: number;
  proposingAgent: string;
  taskTitle: string;
  finalOutputSnippet: string;
  hallucinationRisk: "NONE" | "SUSPECTED" | "FLAGGED";
  securityVerified: boolean;
  missingRequirementsDetected: string[];
  confidenceScore: number; // 0 to 100
  verdict: "PASSED_WITH_HONORS" | "PASSED_WITH_WARNINGS" | "REJECTED_NEEDS_REVISION";
  reasons: string[];
}

// ==========================================
// 10. Sovereign Audit Timeline
// ==========================================
export interface SovereignAuditRecord {
  id: string;
  timestamp: number;
  isoTime: string;
  initiator: string; // e.g. "User", "ProactiveMonitor", "Planner"
  agent: string;
  toolUsed?: string;
  actionSummary: string;
  permissionState: string;
  beforeStateHash: string;
  afterStateHash: string;
  recordHash: string;
  previousRecordHash: string;
  resultStatus: "SUCCESS" | "BLOCKED" | "FAILED" | "REVERTED";
  sanitized: boolean; // Confirms secrets/tokens were scrubbed
}

// ==========================================
// 11. Sovereign Copilot Mode
// ==========================================
export interface CopilotOptimizationPlan {
  id: string;
  title: string;
  category: "latency" | "token_efficiency" | "security" | "agent_synergy";
  expectedImpact: string;
  complexity: "low" | "medium" | "high";
  risk: ActionRiskTier;
  sandboxTested: boolean;
  diffSummary: string;
  rollbackReady: boolean;
}

export interface CopilotGoalSession {
  goal: string;
  contextUnderstood: string;
  detectedBottlenecks: string[];
  plans: CopilotOptimizationPlan[];
  selectedPlanId?: string;
  stage:
    | "analyzing"
    | "plans_ready"
    | "simulating_sandbox"
    | "awaiting_approval"
    | "executing"
    | "verified"
    | "rolled_back";
  activeDiff?: string;
  executionLogs: string[];
  verificationReport?: string;
}

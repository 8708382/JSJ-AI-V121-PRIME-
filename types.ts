/**
 * JSJ AI V115 — Sovereign Intelligence Orchestration Layer
 * Master Types & Data Contracts
 */

export type V115AgentRole =
  | "CHAT_AGENT"
  | "REASONING_AGENT"
  | "RESEARCH_AGENT"
  | "CODE_AGENT"
  | "VISION_AGENT"
  | "IMAGE_AGENT"
  | "PLANNING_AGENT"
  | "TASK_AGENT"
  | "MEMORY_AGENT"
  | "DEVICE_AGENT"
  | "SECURITY_AGENT"
  | "VERIFICATION_AGENT"
  | "CROSS_DOMAIN_AGENT"
  | "QUALITY_CONTROL_AGENT"
  | "EVIDENCE_AGENT"
  | "PERFORMANCE_AGENT";

export type V115RequestComplexity =
  | "SIMPLE"
  | "NORMAL"
  | "COMPLEX"
  | "MULTI_STEP"
  | "RESEARCH"
  | "CODING"
  | "VISION"
  | "IMAGE"
  | "DEVICE"
  | "AUTONOMOUS"
  | "CROSS_DOMAIN";

export type V115SecurityRisk = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type V115TaskState =
  | "CREATED"
  | "PLANNING"
  | "WAITING_INPUT"
  | "WAITING_PERMISSION"
  | "RUNNING"
  | "PAUSED"
  | "RETRYING"
  | "VERIFYING"
  | "RECOVERING"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED";

export type V115BenchmarkStatus = "PASS" | "FAIL" | "PARTIAL" | "NOT_CONFIGURED";

export interface V115AgentDescriptor {
  id: string;
  role: V115AgentRole;
  name: string;
  description: string;
  capabilities: string[];
  allowedTools: string[];
  deniedTools: string[];
  riskLevel: V115SecurityRisk;
  status: "IDLE" | "WORKING" | "WAITING_APPROVAL" | "DEGRADED" | "OFFLINE";
  timeoutMs: number;
  maxRetries: number;
  metrics: {
    tasksCompleted: number;
    tasksFailed: number;
    avgLatencyMs: number;
    lastActiveAt?: string;
  };
}

export type V115EventType =
  | "MESSAGE_RECEIVED"
  | "INTENT_DETECTED"
  | "PLAN_CREATED"
  | "AGENT_SELECTED"
  | "AGENT_STARTED"
  | "AGENT_COMPLETED"
  | "TOOL_SELECTED"
  | "TOOL_COMPLETED"
  | "MODEL_SELECTED"
  | "MODEL_FAILED"
  | "TASK_STARTED"
  | "TASK_PROGRESS"
  | "TASK_PAUSED"
  | "TASK_RESUMED"
  | "VERIFICATION_STARTED"
  | "VERIFICATION_FAILED"
  | "RECOVERY_STARTED"
  | "TASK_COMPLETED"
  | "MEMORY_UPDATED"
  | "SECURITY_BLOCK"
  | "APPROVAL_REQUIRED"
  | "EXECUTIVE_ANALYSIS_STARTED"
  | "EXECUTIVE_ANALYSIS_COMPLETED"
  | "MISSION_MATCH_FOUND"
  | "MISSION_CREATED"
  | "NEXT_ACTION_RECOMMENDED"
  | "EXECUTION_STARTED"
  | "EXECUTION_COMPLETED"
  | "VERIFICATION_COMPLETED"
  | "EXECUTIVE_ANALYSIS_FAILED"
  | "LIVE_MEMORY_LOAD_STARTED"
  | "LIVE_MEMORY_LOAD_COMPLETED"
  | "CHECKPOINT_CREATED"
  | "CHECKPOINT_UPDATED"
  | "CHECKPOINT_RESTORED"
  | "CHECKPOINT_INVALIDATED"
  | "MISSION_RESUME_RECOMMENDED"
  | "MISSION_RESUME_STARTED"
  | "MISSION_RESUME_COMPLETED"
  | "MISSION_RESUME_BLOCKED"
  | "WHILE_AWAY_SUMMARY_READY";

export interface V115Event {
  id: string;
  timestamp: string;
  type: V115EventType;
  action: string;
  status: "INFO" | "SUCCESS" | "WARNING" | "ERROR";
  agentRole?: V115AgentRole;
  taskId?: string;
  metadata?: Record<string, any>;
}

// -------------------------------------------------------------
// Evidence / Claim Graph Types
// -------------------------------------------------------------
export type ClaimClassification = "FACT" | "INFERENCE" | "OPINION" | "UNCERTAINTY";

export interface ClaimNode {
  id: string;
  text: string;
  classification: ClaimClassification;
  confidence: number; // 0.0 to 1.0
  sourceIds: string[];
  verificationStatus: "CONFIRMED" | "ESTIMATED" | "INFERRED" | "NOT_VERIFIED" | "FAILED";
  contradictionNotes?: string[];
}

export interface EvidenceSource {
  id: string;
  title: string;
  url?: string;
  snippet: string;
  authoritativeScore: number; // 0-100
  domainType: "OFFICIAL" | "ACADEMIC" | "MEDIA" | "COMMUNITY" | "UNKNOWN";
  reliabilityRating: "HIGH" | "MEDIUM" | "LOW";
  retrievedAt: string;
}

export interface EvidenceGraphData {
  id: string;
  topic: string;
  claims: ClaimNode[];
  sources: EvidenceSource[];
  facts: string[];
  inferences: string[];
  opinions: string[];
  uncertainties: string[];
  synthesisSummary: string;
  hasSufficientEvidence: boolean;
  timestamp: string;
}

// -------------------------------------------------------------
// Memory Reasoning V2 Types
// -------------------------------------------------------------
export type MemoryLayerV2 =
  | "PROFILE"
  | "PROJECT"
  | "CONVERSATION"
  | "TASK"
  | "KNOWLEDGE"
  | "EPISODIC"
  | "SEMANTIC";

export interface MemoryRecordV3 {
  id: string;
  layer: MemoryLayerV2;
  title: string;
  content: string;
  importance: number; // 1 to 10
  tags: string[];
  createdAt: string;
  lastAccessedAt: string;
  accessCount: number;
  decayScore: number; // calculated over time
  conflictResolved?: boolean;
}

// -------------------------------------------------------------
// TaskGraph V4 Types
// -------------------------------------------------------------
export interface TaskGraphV4Node {
  id: string;
  title: string;
  description: string;
  agentRole: V115AgentRole;
  tool?: string;
  dependencies: string[];
  canRunInParallel: boolean;
  state: V115TaskState;
  retryCount: number;
  maxRetries: number;
  requiresConfirmation: boolean;
  checkpointData?: any;
  startedAt?: string;
  completedAt?: string;
  durationMs?: number;
  output?: any;
  error?: string;
  verificationReport?: {
    verified: boolean;
    confidence: number;
    details: string;
  };
}

export interface TaskGraphV4 {
  id: string;
  goal: string;
  complexity: V115RequestComplexity;
  nodes: TaskGraphV4Node[];
  overallState: V115TaskState;
  createdAt: string;
  updatedAt: string;
  checkpointId?: string;
  completedNodesCount: number;
  totalNodesCount: number;
  progressPercentage: number;
}

// -------------------------------------------------------------
// User Approval Types
// -------------------------------------------------------------
export interface UserApprovalRequestV2 {
  id: string;
  taskId: string;
  nodeId?: string;
  agentRole: V115AgentRole;
  action: string;
  why: string;
  risk: V115SecurityRisk;
  whatWillHappen: string;
  requiredPermission: string;
  timestamp: string;
  resolved: boolean;
  approved?: boolean;
}

// -------------------------------------------------------------
// Benchmarks & Telemetry Types
// -------------------------------------------------------------
export interface SubsystemHealthV115 {
  key: string;
  name: string;
  status: "HEALTHY" | "DEGRADED" | "FAILED" | "NOT_CONFIGURED";
  latencyMs: number;
  details: string;
  lastChecked: string;
}

export interface BenchmarkCategoryResult {
  category: string;
  status: V115BenchmarkStatus;
  latencyMs: number;
  notes: string;
}

export interface V115BenchmarkRun {
  id: string;
  timestamp: string;
  results: BenchmarkCategoryResult[];
  ttftMs: number;
  routingLatencyMs: number;
  planningLatencyMs: number;
  memoryLatencyMs: number;
  totalLatencyMs: number;
  passCount: number;
  totalCount: number;
}

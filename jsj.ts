export type ActionType = "device" | "memory" | "image" | "task" | "system";
export type ActionRiskLevel = "low" | "medium" | "high" | "critical";

export type CapabilityScope =
  | "device.flashlight"
  | "device.dial"
  | "device.sms"
  | "device.settings"
  | "memory.read"
  | "memory.write"
  | "memory.delete"
  | "image.generate"
  | "image.edit"
  | "task.execute"
  | "task.plan"
  | "task.rollback"
  | "system.telemetry";

export interface CapabilityToken {
  id: string;
  agentId: string;
  taskId: string;
  scopes: CapabilityScope[];
  issuedAt: number;
  expiresAt: number; // Unix timestamp in ms
  revoked: boolean;
  signature: string;
}

export interface JSJAction {
  id: string;
  type: ActionType;
  action: string;
  parameters: Record<string, unknown>;
  risk: ActionRiskLevel;
  confirmationRequired: boolean;
  capabilityTokenId?: string;
  status?: "pending" | "approved" | "rejected" | "executed" | "failed";
  createdAt?: string;
  executedAt?: string;
  result?: any;
  error?: string;
}

export type MemoryCategory = "profile" | "project" | "conversation" | "custom";

export interface Memory {
  id: string;
  userId: string;
  category: MemoryCategory;
  content: string;
  importance: number; // 1 to 10
  confidence: number; // 0 to 1
  expiresAt?: string; // ISO date string or undefined for permanent
  createdAt: string;
  accessCount?: number;
  tags?: string[];
  key?: string;
  lastConsolidatedAt?: string;
  supersededBy?: string; // ID of newer consolidated memory if replaced
}

export interface RankedMemoryResult {
  memory: Memory;
  relevance: number; // 0 to 1
  recency: number; // 0 to 1
  score: number; // Relevance * Importance * Confidence * Recency
  matchReason?: string;
}

export interface MemoryConflict {
  id: string;
  key: string;
  existingMemory: Memory;
  incomingFact: string;
  detectedAt: string;
  status: "pending_resolution" | "resolved" | "dismissed";
  resolution?: "overwrite" | "keep_both" | "merge" | "rejected";
}

export interface MemoryConsolidationReport {
  timestamp: string;
  scannedCount: number;
  duplicatesMerged: number;
  expiredPruned: number;
  conflictsDetected: number;
  consolidationScore: number;
}

export type TaskStatus = 
  | "queued"
  | "planning"
  | "running"
  | "awaiting_confirmation"
  | "paused"
  | "completed"
  | "failed"
  | "cancelled"
  | "dead_letter";

export type StepStatus = "pending" | "running" | "completed" | "failed" | "skipped" | "rolled_back";

export interface TaskStepCheckpoint {
  checkpointId: string;
  stepIndex: number;
  timestamp: string;
  stateSnapshot: Record<string, any>;
  hardwareStateSnapshot?: Record<string, any>;
}

export interface TaskStep {
  id: string;
  taskId: string;
  title: string;
  agent: string; // "coding" | "research" | "image" | "device" | "business" | "system"
  status: StepStatus;
  input: Record<string, unknown>;
  output?: Record<string, unknown> | string | any;
  retryCount: number;
  maxRetries?: number;
  fallbackAgent?: string;
  startedAt?: string;
  completedAt?: string;
  error?: string;
  lastErrorClassification?: "transient" | "permission_blocked" | "fatal_syntax" | "agent_timeout" | "unrecoverable";
}

export interface DeadLetterTask {
  taskId: string;
  title: string;
  failedStepId: string;
  agentId: string;
  errorClassification: string;
  errorMessage: string;
  failedAt: string;
  retryAttempts: number;
  recoveryOptions: string[];
}

export interface Task {
  id: string; // e.g. "TASK-11042"
  userId: string;
  title: string;
  description?: string;
  goalId?: string;
  milestoneId?: string;
  status: TaskStatus;
  progress: number; // 0 to 100
  currentStepIndex: number;
  steps: TaskStep[];
  checkpoints?: TaskStepCheckpoint[];
  capabilityTokenId?: string;
  createdAt: string;
  updatedAt: string;
  resultReport?: {
    summary: string;
    metrics: { executionTimeMs: number; tokensUsed: number; accuracyScore: number; retriesCount?: number };
    artifacts: string[];
  };
}

export type AgentMessageType = "request" | "result" | "error" | "handoff" | "broadcast";

export interface AgentMessage {
  id: string;
  taskId: string;
  from: string;
  to: string;
  type: AgentMessageType;
  payload: unknown;
  timestamp: number;
  signature?: string;
}

export type GoalStatus = "active" | "paused" | "completed" | "archived";
export type MilestoneStatus = "pending" | "in_progress" | "completed" | "failed";

export interface GoalMilestone {
  id: string;
  title: string;
  description: string;
  order: number;
  status: MilestoneStatus;
  progress: number; // 0 to 100
  targetAgent: string;
  tasksCount: number;
  completedTasksCount: number;
  generatedTaskIds: string[];
}

export interface Goal {
  id: string;
  title: string;
  objective: string;
  category: "product" | "infrastructure" | "learning" | "personal";
  status: GoalStatus;
  overallProgress: number;
  milestones: GoalMilestone[];
  createdAt: string;
  updatedAt: string;
  targetCompletionDate?: string;
}

export type JSJEventType = 
  | "task.created"
  | "task.started"
  | "task.progress"
  | "task.completed"
  | "task.failed"
  | "task.paused"
  | "task.resumed"
  | "task.cancelled"
  | "task.rollback"
  | "task.dlq"
  | "agent.started"
  | "agent.completed"
  | "agent.message"
  | "capability.granted"
  | "capability.revoked"
  | "action.created"
  | "action.awaiting_confirmation"
  | "action.executed"
  | "action.failed"
  | "memory.created"
  | "memory.deleted"
  | "memory.consolidated"
  | "memory.conflict"
  | "goal.created"
  | "goal.progress"
  | "goal.completed"
  | "system.telemetry"
  | "bridge.connected"
  | "bridge.disconnected"
  | "bridge.action_requested"
  | "bridge.action_approved"
  | "bridge.action_rejected"
  | "bridge.action_executed"
  | "bridge.action_failed"
  | "bridge.permission_requested"
  | "bridge.voice_state"
  | "executive.analysis"
  | "executive.recommendation"
  | "executive.execution"
  | "live_memory.checkpoint"
  | "live_memory.resume"
  | "live_memory.while_away";

export interface JSJEvent {
  id: string;
  type: JSJEventType;
  timestamp: string;
  payload: Record<string, any>;
}

export type IntentType = "chat" | "memory" | "action" | "complex_task" | "goal";

export interface IntentClassificationResult {
  intent: IntentType;
  confidence: number;
  targetAgent?: string;
  actionProposal?: Partial<JSJAction>;
  taskTitle?: string;
  goalTitle?: string;
  memoryData?: Partial<Memory>;
  chatResponsePrompt?: string;
}

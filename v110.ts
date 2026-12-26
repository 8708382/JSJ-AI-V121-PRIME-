export type V110Tab = 
  | "home"
  | "mesh_os"
  | "copilot"
  | "control_plane"
  | "world_state"
  | "conflict_resolution"
  | "testing_lab"
  | "digital_twin"
  | "resource_governor"
  | "explainable_actions"
  | "event_bus"
  | "critic_agent"
  | "audit_timeline"
  | "kill_switch"
  | "proactive"
  | "simulation"
  | "workflow_builder"
  | "adaptive_personality"
  | "universal_tools"
  | "compression"
  | "collaboration"
  | "intelligence_score"
  | "marketplace"
  | "mission_control"
  | "meta_orchestrator"
  | "knowledge_graph"
  | "multidevice"
  | "voice3"
  | "screen_intel"
  | "vault_governor"
  | "plugin_sdk"
  | "dashboard" 
  | "orchestrator"
  | "goals"
  | "tasks"
  | "healing"
  | "tokens"
  | "amp"
  | "actions"
  | "skills"
  | "vision"
  | "memory"
  | "router"
  | "device"
  | "voice"
  | "swarm"
  | "dev";

export type AIModelType = 
  | "auto-router"
  | "gemini-2.5-flash" 
  | "gemini-2.5-pro" 
  | "openai-gpt4o" 
  | "claude-3.7-sonnet" 
  | "deepseek-v3" 
  | "local-offline-engine";

export type AgentType = 
  | "orchestrator"
  | "coding" 
  | "research" 
  | "image" 
  | "business" 
  | "voice" 
  | "android"
  | "memory";

export type ActionRiskLevel = "low" | "medium" | "high" | "critical";

export type ActionIntentType = 
  | "device_action"
  | "agent_action"
  | "image_action"
  | "file_action"
  | "reminder_action"
  | "memory_action"
  | "system_action"
  | "telecom_action"
  | "external_action";

export interface UniversalAction<T = any> {
  id?: string;
  intent: ActionIntentType;
  action: string;
  parameters: T;
  risk: ActionRiskLevel;
  confirmationRequired: boolean;
  requiresPermission?: string[];
  description?: string;
  source?: string;
  timestamp?: string;
  status?: "pending" | "approved" | "rejected" | "executed" | "failed";
  result?: any;
}

export interface ActionResult {
  success: boolean;
  actionId: string;
  intent: ActionIntentType;
  action: string;
  output: any;
  error?: string;
  executedAt: string;
  latencyMs: number;
}

export type TaskStatus = "IDLE" | "RUNNING" | "PAUSED" | "COMPLETED" | "FAILED" | "RECOVERING";

export interface TaskCheckpoint {
  id: string;
  title: string;
  agent: AgentType | "system";
  status: "pending" | "running" | "completed" | "failed" | "skipped";
  progress: number;
  details?: string[];
  outputSummary?: string;
  timestamp?: string;
  retryCount?: number;
  error?: string;
}

export interface PersistentTask {
  id: string; // e.g. "TASK-11042"
  title: string;
  description: string;
  userPrompt: string;
  status: TaskStatus;
  progress: number;
  createdAt: string;
  updatedAt: string;
  checkpoints: TaskCheckpoint[];
  currentCheckpointIndex: number;
  assignedAgents: AgentType[];
  resultReport?: {
    summary: string;
    metrics: { executionTimeMs: number; tokensUsed: number; accuracyScore: number };
    artifacts: string[];
  };
  retryPolicy: {
    maxRetries: number;
    currentRetries: number;
    autoRecovery: boolean;
  };
}

export interface Memory2Block {
  id: string;
  key: string;
  value: string;
  category: "user_pref" | "conversation_summary" | "custom_trigger" | "system_setting";
  encryptedHash: string;
  timestamp: string;
  accessCount: number;
  importance: number; // 1 to 10
  confidence: number; // 0 to 100%
  expiryType: "temporary" | "permanent";
  expiresAt?: string;
  tags?: string[];
}

export interface MemoryContextMatch {
  memory: Memory2Block;
  relevanceScore: number; // 0 to 100%
  matchReason: string;
}

export interface ToolActivityStep {
  id: string;
  icon: string;
  title: string;
  detail?: string;
  status: "running" | "completed" | "failed" | "skipped";
  progress?: number; // 0 to 100
  durationMs?: number;
  data?: any;
}

export interface OrchestrationResult {
  replyText: string;
  toolActivities: ToolActivityStep[];
  memoryContextUsed: MemoryContextMatch[];
  actionTriggered?: UniversalAction;
  routedModel: string;
  agentUsed: AgentType;
  requiresConfirmationModal?: boolean;
  confirmationAction?: UniversalAction;
}

export type OrchestrationPipelineResult = OrchestrationResult;

export interface ChatMessage {
  id: string;
  sender: "user" | "system" | "ai" | "assistant";
  text: string;
  timestamp: string;
  latencyMs?: number;
  routedModel?: string;
  agentUsed?: AgentType;
  toolActivities?: ToolActivityStep[];
  memoryContextUsed?: MemoryContextMatch[];
  actionTriggered?: UniversalAction;
  imageUrl?: string;
  multiImages?: string[];
  isOffline?: boolean;
  pipelineResult?: OrchestrationResult;
}

export interface ScreenIntelligenceResult {
  ocrText: string;
  detectedUIElements: string[];
  detectedErrors: {
    type: string;
    line?: number;
    message: string;
    severity: "critical" | "warning" | "info";
  }[];
  rootCauseAnalysis: string;
  suggestedSolution: string;
  fixedCodeSnippet?: string;
  confidence: number;
}

export interface DeviceContact {
  id: string;
  name: string;
  phone: string;
  email: string;
  relationship: string;
  avatarColor: string;
}

export interface AndroidPermissionItem {
  id: string;
  permission: string;
  label: string;
  description: string;
  granted: boolean;
  isDangerous: boolean;
}

export interface SystemTelemetry {
  cpuUsage: number;
  ramUsageGB: number;
  batteryLevel: number;
  isCharging: boolean;
  batterySaver: boolean;
  networkLatencyMs: number;
  isOfflineMode: boolean;
  wakeWordActive: boolean;
  wakeConfidenceThreshold: number;
  activeModel: AIModelType;
}

export interface AndroidProjectFile {
  name: string;
  path: string;
  language: "kotlin" | "xml" | "groovy" | "json" | string;
  category?: "core" | "service" | "ui" | "manifest" | "gradle" | string;
  description: string;
  code: string;
  tags?: string[];
}

/**
 * JSJ AI V111 Evolution Core - Type Definitions
 * Version: 111.0.0
 */

export type AITaskType = "CHAT" | "CODE" | "REASONING" | "IMAGE" | "VISION" | "FAST";

export type AIProviderId = "gemini" | "openai" | "anthropic" | "deepseek" | "custom";

export interface AIProviderMetadata {
  id: string;
  provider: AIProviderId;
  name: string;
  model: string;
  baseUrl?: string;
  status: "connected" | "testing" | "failed" | "rate_limited" | "untested";
  latencyMs?: number;
  lastTestedAt?: string;
  errorMessage?: string;
  isDefault?: boolean;
  supportedTasks: AITaskType[];
}

export interface AIModelInfo {
  id: string;
  name: string;
  provider: AIProviderId;
  taskType: AITaskType;
  contextWindow: number;
  description: string;
  supportsStreaming: boolean;
  supportsVision: boolean;
}

// Memory Brain V111 5 Partitions
export type MemoryPartition = "profile" | "project" | "conversation" | "task" | "temporary";

export interface MemoryRecord {
  id: string;
  partition: MemoryPartition;
  title: string;
  content: string;
  tags: string[];
  relevanceScore?: number;
  pinned?: boolean;
  createdAt: string;
  updatedAt: string;
}

// Action Engine Stages
export type ActionStage = 
  | "UNDERSTAND" 
  | "PLAN" 
  | "PERMISSION_CHECK" 
  | "EXECUTE" 
  | "VERIFY" 
  | "REPORT";

export type ActionStatus = 
  | "PENDING" 
  | "CONFIRMATION_REQUIRED" 
  | "EXECUTING" 
  | "COMPLETED" 
  | "FAILED" 
  | "CANCELLED";

export interface ActionPlan {
  id: string;
  intent: string;
  description: string;
  stages: ActionStage[];
  currentStage: ActionStage;
  isSensitive: boolean;
  requiresUserConfirmation: boolean;
  confirmationPrompt?: string;
  status: ActionStatus;
  result?: any;
  error?: string;
  timestamp: number;
}

// Device Bridge
export type DeviceCapability = 
  | "camera" 
  | "torch" 
  | "contacts" 
  | "phone" 
  | "gallery" 
  | "notifications" 
  | "apps" 
  | "device_info";

export type DeviceActionResultStatus = 
  | "SUCCESS" 
  | "FAILED" 
  | "PERMISSION_REQUIRED" 
  | "UNSUPPORTED" 
  | "CANCELLED";

export interface DeviceActionResult {
  capability: DeviceCapability;
  action: string;
  status: DeviceActionResultStatus;
  data?: any;
  message: string;
  timestamp: number;
}

// Multi-Step Task Orchestration
export interface OrchestratedTaskStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  status: "pending" | "running" | "completed" | "failed" | "skipped";
  output?: string;
  error?: string;
  retries: number;
}

export interface OrchestratedTask {
  id: string;
  title: string;
  goal: string;
  progressPercent: number;
  currentStepIndex: number;
  steps: OrchestratedTaskStep[];
  status: "idle" | "running" | "completed" | "failed" | "paused";
  createdAt: string;
  updatedAt: string;
}

// Image Studio V111
export type ImageStudioOperation = 
  | "TEXT_TO_IMAGE" 
  | "IMAGE_TO_EDIT" 
  | "IMAGE_TO_HD" 
  | "BACKGROUND_REMOVE" 
  | "OBJECT_MODIFY" 
  | "STYLE_CHANGE" 
  | "IMAGE_VARIATIONS";

export interface ImageHistoryRecord {
  id: string;
  url: string;
  operation: ImageStudioOperation;
  prompt: string;
  timestamp: string;
  dimensions?: { width: number; height: number };
}

// Event Bus Events
export type V111EventType = 
  | "CHAT_STARTED" 
  | "CHAT_STREAM" 
  | "CHAT_COMPLETED" 
  | "IMAGE_STARTED" 
  | "IMAGE_COMPLETED" 
  | "IMAGE_FAILED" 
  | "TASK_STARTED" 
  | "TASK_PROGRESS" 
  | "TASK_COMPLETED" 
  | "DEVICE_ACTION_STARTED" 
  | "DEVICE_ACTION_COMPLETED" 
  | "DEVICE_ACTION_FAILED" 
  | "VOICE_STARTED" 
  | "VOICE_STOPPED" 
  | "MODEL_CHANGED" 
  | "MEMORY_UPDATED" 
  | "SYSTEM_ERROR";

export interface V111Event<T = any> {
  id: string;
  type: V111EventType;
  payload: T;
  timestamp: number;
  source: string;
}

// Diagnostics
export type SubsystemHealthStatus = "HEALTHY" | "DEGRADED" | "UNAVAILABLE" | "PERMISSION_REQUIRED";

export interface SubsystemHealth {
  status: SubsystemHealthStatus;
  latencyMs?: number;
  message: string;
  lastChecked: string;
}

export interface SystemDiagnosticsReport {
  ai: SubsystemHealth;
  memory: SubsystemHealth;
  storage: SubsystemHealth;
  image: SubsystemHealth;
  voice: SubsystemHealth;
  device: SubsystemHealth;
  tasks: SubsystemHealth;
  security: SubsystemHealth;
  overall: "HEALTHY" | "DEGRADED" | "CRITICAL";
  timestamp: string;
  version: string;
  build: string;
}

export type SystemHealthReport = SystemDiagnosticsReport;

export type AIProviderConfig = AIProviderMetadata & { 
  apiKey?: string; 
  endpoint?: string; 
  enabled?: boolean; 
  maskedKey?: string; 
};

export type DeviceActionResponse = DeviceActionResult;

// Version & Evolution State
export interface V111VersionInfo {
  product: string;
  version: string;
  internalBuild: string;
  releaseName: string;
  backwardCompatibleWith: string[];
  migrationStatus: "COMPLETED" | "IN_PROGRESS" | "PENDING";
  featureFlags: Record<string, boolean>;
  rollbackVersion: string;
}

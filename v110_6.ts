/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V110.6 — Sovereign Mesh OS Type Definitions
 * Complete multi-device, offline-capable, continuous AI workspace
 */

// ==========================================
// Phase A: Device Mesh & Registry
// ==========================================
export type DeviceType = "android" | "web" | "desktop";
export type DeviceStatus = "online" | "offline" | "idle";

export interface JSJDevice {
  id: string;
  userId: string;
  type: DeviceType;
  name: string;
  status: DeviceStatus;
  trusted: boolean;
  capabilities: string[];
  permissions: string[];
  lastSeen: number;
  batteryLevel?: number; // 0 to 100
  isCharging?: boolean;
  networkType?: "wifi" | "cellular" | "ethernet" | "none";
  hardwareSpecs?: {
    cpuCores: number;
    memoryGb: number;
    hasGpu: boolean;
  };
}

export interface DeviceRegistrationInput {
  id?: string;
  userId: string;
  type: DeviceType;
  name: string;
  capabilities?: string[];
  permissions?: string[];
  hardwareSpecs?: {
    cpuCores: number;
    memoryGb: number;
    hasGpu: boolean;
  };
}

export interface MeshSessionToken {
  token: string;
  deviceId: string;
  userId: string;
  createdAt: number;
  expiresAt: number;
  scopes: string[];
}

// ==========================================
// Phase B: Shared World State
// ==========================================
export interface SharedWorldState {
  userId: string;
  activeTasks: string[];
  pendingApprovals: string[];
  activeWorkflows: string[];
  connectedDevices: string[];
  runningAgents: string[];
  version: number;
  updatedAt: number;
  networkStatus?: "online" | "offline" | "degraded";
  activeRoute?: string;
}

export interface WorldStateSyncResult {
  status: "synced" | "conflict" | "stale_rejected";
  version: number;
  current: SharedWorldState;
  conflictDetails?: {
    incomingVersion: number;
    currentVersion: number;
    conflictingFields: string[];
  };
}

// ==========================================
// Phase C: Offline Core
// ==========================================
export type OfflineTaskStatus = "queued" | "syncing" | "completed" | "failed";

export interface OfflineTask {
  id: string;
  type: string;
  payload: any;
  createdAt: number;
  retryCount: number;
  status: OfflineTaskStatus;
  priority?: "low" | "medium" | "high";
  requiresCloud: boolean;
  result?: any;
  error?: string;
}

export interface OfflineSyncSummary {
  processed: number;
  synced: number;
  failed: number;
  conflictsResolved: number;
  tasks: OfflineTask[];
}

// ==========================================
// Phase D: Cross-Device Task Handoff
// ==========================================
export type HandoffStatus =
  | "proposed"
  | "approved"
  | "transferring"
  | "verifying"
  | "completed"
  | "failed"
  | "cancelled";

export interface TaskCheckpoint {
  id: string;
  taskId: string;
  timestamp: number;
  stepIndex: number;
  totalSteps: number;
  progressPercent: number;
  serializedState: Record<string, any>;
  memoryContextSnapshot: Record<string, any>;
  integrityHash: string;
}

export interface TaskHandoff {
  id: string;
  taskId: string;
  taskTitle: string;
  sourceDeviceId: string;
  targetDeviceId: string;
  checkpointId: string;
  status: HandoffStatus;
  createdAt: number;
  completedAt?: number;
  reason?: string;
  checkpoint?: TaskCheckpoint;
}

// ==========================================
// Phase E: Edge Task Router
// ==========================================
export type ExecutionRouteTarget = "local" | "cloud" | "android" | "web" | "desktop";

export interface RouteScoreBreakdown {
  target: ExecutionRouteTarget;
  deviceId?: string;
  totalScore: number; // 0 to 100
  factors: {
    capability: number;
    privacy: number;
    battery: number;
    network: number;
    latency: number;
    resourceAvailability: number;
  };
}

export interface RouteDecision {
  route: ExecutionRouteTarget;
  deviceId?: string;
  deviceName?: string;
  confidence: number;
  reasons: string[];
  fallbackRoute: ExecutionRouteTarget;
  evaluatedRoutes: RouteScoreBreakdown[];
  timestamp: number;
}

// ==========================================
// Phase F: Federated Memory
// ==========================================
export interface MemoryVersion {
  memoryId: string;
  deviceId: string;
  version: number;
  contentHash: string;
  updatedAt: number;
  confidence: number; // 0 to 1.0
  content: {
    key: string;
    value: any;
    category: "preference" | "fact" | "rule" | "context";
  };
}

export interface MemoryConflictProposal {
  conflictId: string;
  key: string;
  sourceVersion: MemoryVersion;
  incomingVersion: MemoryVersion;
  strategy: "latest_timestamp" | "highest_confidence" | "user_approval_required" | "merge";
  resolvedValue?: any;
  status: "pending_review" | "auto_resolved" | "approved";
}

export interface FederatedMergeResult {
  merged: boolean;
  version: number;
  finalHash: string;
  resolvedConflict?: MemoryConflictProposal;
}

// ==========================================
// Phase G: Continuous AI
// ==========================================
export type ContinuousTaskStatus =
  | "running"
  | "paused"
  | "waiting_for_network"
  | "waiting_for_device"
  | "handoff_pending"
  | "resuming"
  | "completed"
  | "failed"
  | "cancelled";

export interface ContinuousTask {
  taskId: string;
  title: string;
  checkpointId?: string;
  executionDeviceId?: string;
  status: ContinuousTaskStatus;
  progressPercent: number;
  lastCheckpointAt: number;
  executionHistory: string[];
  persistedData: Record<string, any>;
  resumable: boolean;
}

export interface TaskResumeResult {
  success: boolean;
  taskId: string;
  resumedOnDeviceId: string;
  resumedFromCheckpointId: string;
  newStatus: ContinuousTaskStatus;
  message: string;
}

// ==========================================
// Phase L: Verification Testing Report
// ==========================================
export interface VerificationGateResult {
  gate: string;
  passed: boolean;
  score: number;
  durationMs: number;
  details: string;
}

export interface MeshVerificationReport {
  timestamp: number;
  passedGates: string[];
  failedGates: string[];
  allGatesPassed: boolean;
  overallScore: number;
  syncConflictsDetected: number;
  handoffSuccessRate: string;
  offlineRecoveryResult: string;
  securityValidation: string;
  regressionCheck: string;
  rollbackReadiness: string;
  gateResults: VerificationGateResult[];
}

// ==========================================
// Chatbot Sovereign Mesh OS Integration Types
// ==========================================
export interface ChatMeshContext {
  userId: string;
  conversationId: string;
  deviceId: string;
  deviceType: DeviceType;
  currentRoute?: string;
  connectedDevices: string[];
  offlineMode: boolean;
  activeTaskId?: string;
}

export interface ChatMeshMessageInput {
  message: string;
  userId?: string;
  userName?: string;
  deviceId?: string;
  deviceType?: DeviceType;
  conversationId?: string;
  meshEnabled?: boolean;
  mode?: string;
  model?: string;
  history?: Array<{ role: string; content?: string; text?: string }>;
  webSearchEnabled?: boolean;
  attachedImage?: string;
  attachedDoc?: any;
  userMemories?: any[];
  stream?: boolean;
}

export interface ChatMeshEventPayload {
  eventId: string;
  type:
    | "chat.mesh.started"
    | "chat.route.selected"
    | "chat.ai.processing"
    | "chat.stream.chunk"
    | "chat.completed"
    | "chat.failed";
  timestamp: number;
  correlationId?: string;
  conversationId: string;
  taskId?: string;
  route?: string;
  model?: string;
  chunk?: string;
  fullResponse?: string;
  error?: string;
}

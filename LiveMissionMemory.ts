/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Live Mission Memory Data Models
 * Master types for persistent context, safe checkpoints, and While-You-Were-Away experience.
 */

import { SpecialistAgentRole } from "../core/AgentRoutingPolicy";
import { RiskLevel } from "./gesture";
import { MissionStatus, MissionStepStatus } from "../core/MissionControlEngine";

export type EvidenceValidity = "VALID" | "STALE" | "INVALIDATED";

export interface VerifiedEvidenceItem {
  milestone: string;
  evidence: string;
  timestamp: number;
  valid: boolean;
  validity: EvidenceValidity;
  invalidationReason?: string;
}

export interface FailedAttemptItem {
  milestone: string;
  error: string;
  timestamp: number;
  retryCount: number;
}

export interface LiveMissionCheckpoint {
  missionId: string;
  checkpointId: string;
  goal: string;
  milestoneId: string;
  milestoneIndex: number;
  state: MissionStepStatus;
  missionStatus: MissionStatus;
  completedSteps: string[];
  pendingSteps: string[];
  blockedSteps: string[];
  verifiedEvidence: VerifiedEvidenceItem[];
  failedAttempts: FailedAttemptItem[];
  activeAgent: SpecialistAgentRole;
  assignedAgents: Record<string, SpecialistAgentRole>;
  approvalRequired: boolean;
  approvalState: "PENDING" | "APPROVED" | "DENIED" | "NONE";
  approvalTokenId?: string;
  approvalTokenIssuedAt?: number;
  approvalTokenExpiresAt?: number;
  lastAction?: string;
  lastVerifiedAction?: string;
  nextRecommendedAction?: string;
  riskLevel: RiskLevel;
  createdAt: number;
  updatedAt: number;
  lastActiveAt: number;
  sessionId: string;
  evidenceStatus: EvidenceValidity;
  isStale: boolean;
  emergencyStopped: boolean;
}

export interface WhileYouWereAwaySummary {
  hasUpdates: boolean;
  completedMilestones: string[];
  testsVerifiedCount: number;
  pendingApprovalsCount: number;
  failedTests: string[];
  recommendedAction: string;
  lastSessionTime: number;
  elapsedHours: number;
  summaryMessage: string;
  spokenMessage: string;
}

export type TimelineEventType =
  | "MISSION_CREATED"
  | "MILESTONE_STARTED"
  | "ACTION_EXECUTED"
  | "VERIFICATION"
  | "CHECKPOINT_SAVED"
  | "SESSION_CLOSED"
  | "SESSION_RESTORED"
  | "MISSION_RESUMED"
  | "MISSION_STOPPED";

export interface MissionTimelineEvent {
  id: string;
  missionId: string;
  type: TimelineEventType;
  timestamp: number;
  state: string;
  agent: SpecialistAgentRole;
  evidence?: string;
  sessionId: string;
  details?: string;
}

export interface ResumeSafetyEvaluation {
  canResume: boolean;
  reason: string;
  isStale: boolean;
  requiresApproval: boolean;
  approvalTokenId?: string;
  checkpoint?: LiveMissionCheckpoint;
  recommendedNextAction: string;
  explanation: string;
}

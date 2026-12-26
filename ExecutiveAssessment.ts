/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Executive Brain Data Models
 * Master types for Sovereign Decision & Mission Intelligence Layer.
 */

import { SpecialistAgentRole } from "../core/AgentRoutingPolicy";

export type ExecutiveTaskType =
  | "DIRECT_TASK"
  | "MULTI_STEP_GOAL"
  | "COMPLEX_RESEARCH"
  | "CONVERSATIONAL";

export type ExecutivePriority = "URGENT" | "IMPORTANT" | "NORMAL" | "LOW";

export type ExecutiveRisk = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type ExecutiveVerificationState =
  | "VERIFIED"
  | "PARTIAL"
  | "NOT_VERIFIED"
  | "FAILED";

export type ExecutiveFailureClassification =
  | "RETRYABLE"
  | "BLOCKED"
  | "REQUIRES_USER"
  | "SYSTEM_FAILURE"
  | "VERIFICATION_FAILURE";

export interface MilestoneDependency {
  milestoneId: string;
  title: string;
  dependsOn: string[]; // milestone IDs required before this can start
  completed: boolean;
  verified: boolean;
}

export interface ExecutiveAssessment {
  goal: string;
  missionId?: string;
  intent: string;
  taskType: ExecutiveTaskType;
  priority: ExecutivePriority;
  risk: ExecutiveRisk;
  currentState: string;
  completedMilestones: string[];
  pendingMilestones: string[];
  blockers: string[];
  dependencies: string[];
  recommendedNextAction: string;
  secondaryRecommendations?: string[];
  requiredAgents: SpecialistAgentRole[];
  approvalRequired: boolean;
  verificationState: ExecutiveVerificationState;
  evidence?: string;
  timestamp: number;
  explainBeforeDoing?: string;
  whyExplanation?: string;
  existingMissionMatched?: boolean;
  reusedVerifiedWork?: string[];
}

export interface ExecutiveBrainRecommendation {
  primaryAction: string;
  actionPayload?: Record<string, any>;
  secondaryActions?: string[];
  whyExplanation: string;
  explainBeforeDoing?: string;
  priority: ExecutivePriority;
  risk: ExecutiveRisk;
  requiresApproval: boolean;
  targetAgent?: SpecialistAgentRole;
  missionId?: string;
}

export interface ExecutiveMemoryEntry {
  fact: string;
  decision: string;
  reason: string;
  status: "Verified" | "Partially Verified" | "Unverified";
  timestamp: number;
  missionId?: string;
}

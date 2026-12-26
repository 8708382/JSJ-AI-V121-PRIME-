/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NexusAction {
  id: string;
  type: "search" | "agent" | "creative" | "voice" | "security" | "business" | "learning";
  label: string;
  confidence: number;
  parameters: Record<string, any>;
}

export interface NexusState {
  objective: string;
  solved: boolean;
  actions: NexusAction[];
  executionTimeMs: number;
  complianceScore: number;
}

export interface SkillNode {
  id: string;
  name: string;
  level: number;
  exp: number;
  maxExp: number;
  lastUsed: string;
}

export interface AutonomousGoal {
  id: string;
  title: string;
  status: "idle" | "running" | "completed" | "failed";
  progress: number;
  steps: {
    id: string;
    description: string;
    status: "pending" | "running" | "completed" | "failed";
    assignedAgent: string;
    result?: string;
  }[];
}

export interface SecurityLog {
  id: string;
  timestamp: string;
  eventType: string;
  severity: "low" | "medium" | "high" | "critical";
  message: string;
  source: string;
}

export interface SaaSMetrics {
  subscribers: number;
  monthlyRevenueUSD: number;
  activeTrials: number;
  referralSignups: number;
  usageTokensRemaining: number;
}

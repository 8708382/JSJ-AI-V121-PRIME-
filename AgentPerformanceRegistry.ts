/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Agent Performance Registry
 * 
 * Tracks non-sensitive operational metrics to inform routing decisions:
 * - task category & intent
 * - agent selected
 * - success / failure count
 * - verification status
 * - execution latency
 * - retry count & tool failures
 * - user corrections or cancellations
 * 
 * HARD SAFETY GOVERNANCE:
 * 1. This registry is strictly read-only for system policy.
 * 2. It can NEVER autonomously rewrite security rules, approval tokens,
 *    system prompts, emergency behavior, or truth rules.
 * 3. Any configuration changes must follow:
 *    PROPOSE -> TEST -> VERIFY -> APPROVE -> DEPLOY -> MONITOR -> ROLLBACK.
 */

import { SovereignIntent, SpecialistAgentRole } from "./AgentRoutingPolicy";
import { safeGetLocalStorage, safeSetLocalStorage } from "../services/safeStorage";

export interface AgentMetricEntry {
  id: string;
  timestamp: number;
  intent: SovereignIntent;
  agent: SpecialistAgentRole;
  success: boolean;
  verificationStatus: "VERIFIED" | "PARTIAL" | "FAILED" | "NOT_VERIFIED";
  latencyMs: number;
  retries: number;
  toolFailure: boolean;
  userCorrection: boolean;
}

export interface AgentAggregateStats {
  agent: SpecialistAgentRole;
  totalExecutions: number;
  successfulExecutions: number;
  failedExecutions: number;
  verifiedExecutions: number;
  avgLatencyMs: number;
  successRate: number; // 0.0 - 1.0
  verificationRate: number; // 0.0 - 1.0
  lastActive: number;
}

export class AgentPerformanceRegistry {
  private static instance: AgentPerformanceRegistry;
  private static STORAGE_KEY = "jsj_agent_performance_registry";

  private metrics: AgentMetricEntry[] = [];
  private readonly MAX_RECORDS = 100;

  private constructor() {
    this.loadFromStorage();
  }

  public static getInstance(): AgentPerformanceRegistry {
    if (!AgentPerformanceRegistry.instance) {
      AgentPerformanceRegistry.instance = new AgentPerformanceRegistry();
    }
    return AgentPerformanceRegistry.instance;
  }

  private loadFromStorage(): void {
    if (typeof window === "undefined" || typeof localStorage === "undefined") {
      return;
    }
    try {
      const stored = safeGetLocalStorage<AgentMetricEntry[]>(AgentPerformanceRegistry.STORAGE_KEY, []);
      if (Array.isArray(stored)) {
        this.metrics = stored.slice(-this.MAX_RECORDS);
      }
    } catch {
      this.metrics = [];
    }
  }

  private persistToStorage(): void {
    if (typeof window === "undefined" || typeof localStorage === "undefined") {
      return;
    }
    try {
      safeSetLocalStorage(AgentPerformanceRegistry.STORAGE_KEY, this.metrics.slice(-this.MAX_RECORDS));
    } catch {
      // Graceful no-op in storage restricted environments
    }
  }

  /**
   * Records execution telemetry for an agent.
   */
  public recordExecution(entry: Omit<AgentMetricEntry, "id" | "timestamp">): void {
    const record: AgentMetricEntry = {
      ...entry,
      id: `perf_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: Date.now()
    };

    this.metrics.push(record);
    if (this.metrics.length > this.MAX_RECORDS) {
      this.metrics = this.metrics.slice(-this.MAX_RECORDS);
    }
    this.persistToStorage();
  }

  /**
   * Retrieves aggregate statistics for all specialist agents.
   */
  public getAggregateStats(): Map<SpecialistAgentRole, AgentAggregateStats> {
    const map = new Map<SpecialistAgentRole, AgentAggregateStats>();

    for (const m of this.metrics) {
      const existing = map.get(m.agent) || {
        agent: m.agent,
        totalExecutions: 0,
        successfulExecutions: 0,
        failedExecutions: 0,
        verifiedExecutions: 0,
        avgLatencyMs: 0,
        successRate: 1.0,
        verificationRate: 1.0,
        lastActive: 0
      };

      existing.totalExecutions++;
      if (m.success) existing.successfulExecutions++;
      else existing.failedExecutions++;

      if (m.verificationStatus === "VERIFIED") existing.verifiedExecutions++;
      existing.avgLatencyMs = Math.round(
        (existing.avgLatencyMs * (existing.totalExecutions - 1) + m.latencyMs) / existing.totalExecutions
      );
      existing.successRate = existing.successfulExecutions / existing.totalExecutions;
      existing.verificationRate = existing.verifiedExecutions / existing.totalExecutions;
      existing.lastActive = Math.max(existing.lastActive, m.timestamp);

      map.set(m.agent, existing);
    }

    return map;
  }

  /**
   * Returns a routing confidence weight (0.8 - 1.2) for a given agent based on verified empirical performance.
   * Does NOT alter security or bypass rules; only adjusts routing probability.
   */
  public getRoutingConfidence(agent: SpecialistAgentRole): number {
    const stats = this.getAggregateStats().get(agent);
    if (!stats || stats.totalExecutions < 3) {
      return 1.0; // Default neutral baseline
    }

    // High success & verified output increases confidence slightly
    if (stats.successRate > 0.95 && stats.verificationRate > 0.9) {
      return 1.15;
    }
    // High failure drops priority
    if (stats.successRate < 0.6) {
      return 0.75;
    }

    return 1.0;
  }

  /**
   * Returns recent telemetry records for Diagnostics and Telemetry viewing.
   */
  public getRecentMetrics(limit: number = 20): AgentMetricEntry[] {
    return this.metrics.slice(-limit).reverse();
  }

  /**
   * Clears registry metrics (e.g. for test isolation or user request).
   */
  public clear(): void {
    this.metrics = [];
    this.persistToStorage();
  }
}

import {
  ResourceGovernorConfig,
  GovernorTelemetry,
  PriorityTier,
} from "../../shared/types/v110_5";

export class IntelligentResourceGovernor {
  private static instance: IntelligentResourceGovernor;

  private config: ResourceGovernorConfig = {
    dailyTokenBudget: 1000000,
    dailyApiBudgetUsd: 25.0,
    maxConcurrentAgents: 8,
    rateLimitRequestsPerMin: 120,
    enforceStrictPriority: true,
  };

  private telemetry: GovernorTelemetry = {
    tokensUsedToday: 218450,
    tokensBudget: 1000000,
    apiSpendUsdToday: 3.42,
    apiBudgetUsd: 25.0,
    activeAgents: 4,
    queueDepths: {
      critical: 0,
      high: 1,
      medium: 2,
      low: 1,
    },
    throttledRequestsCount: 0,
    averageLatencyMs: 384,
  };

  private constructor() {}

  public static getInstance(): IntelligentResourceGovernor {
    if (!IntelligentResourceGovernor.instance) {
      IntelligentResourceGovernor.instance = new IntelligentResourceGovernor();
    }
    return IntelligentResourceGovernor.instance;
  }

  public getTelemetry(): GovernorTelemetry {
    return { ...this.telemetry };
  }

  public getConfig(): ResourceGovernorConfig {
    return { ...this.config };
  }

  public updateConfig(partial: Partial<ResourceGovernorConfig>): ResourceGovernorConfig {
    this.config = { ...this.config, ...partial };
    return { ...this.config };
  }

  public requestAdmission(
    priority: PriorityTier,
    estimatedTokens: number = 2000,
    estimatedCostUsd: number = 0.01
  ): {
    admitted: boolean;
    tier: PriorityTier;
    waitDelayMs: number;
    reason: string;
  } {
    // Check budget limit
    if (this.telemetry.apiSpendUsdToday + estimatedCostUsd > this.config.dailyApiBudgetUsd) {
      if (priority !== "CRITICAL") {
        this.telemetry.throttledRequestsCount++;
        return {
          admitted: false,
          tier: priority,
          waitDelayMs: 0,
          reason: "API spend budget exhausted ($25.00/day). Only CRITICAL User Live Commands allowed.",
        };
      }
    }

    // Check concurrency limit
    if (this.telemetry.activeAgents >= this.config.maxConcurrentAgents) {
      if (priority === "LOW") {
        return {
          admitted: false,
          tier: priority,
          waitDelayMs: 5000,
          reason: "Agent capacity full. Low priority proactive analysis queued.",
        };
      }
    }

    // Admission delay based on priority
    let waitDelayMs = 0;
    if (priority === "CRITICAL") {
      waitDelayMs = 0; // zero delay
    } else if (priority === "HIGH") {
      waitDelayMs = 15;
    } else if (priority === "MEDIUM") {
      waitDelayMs = 75;
    } else if (priority === "LOW") {
      waitDelayMs = 250;
    }

    // Register consumption
    this.telemetry.tokensUsedToday += estimatedTokens;
    this.telemetry.apiSpendUsdToday = parseFloat((this.telemetry.apiSpendUsdToday + estimatedCostUsd).toFixed(4));

    return {
      admitted: true,
      tier: priority,
      waitDelayMs,
      reason: `Admitted under ${priority} tier. Resource quotas nominal.`,
    };
  }
}

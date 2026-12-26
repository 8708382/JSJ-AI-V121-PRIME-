import { TaskPerformanceAnalysis, StrategyMemory } from "../../shared/types/v110_3";

export class SelfImprovingEngine {
  private static instance: SelfImprovingEngine;

  private performanceLogs: TaskPerformanceAnalysis[] = [
    {
      taskId: "TASK-11042",
      executionTimeMs: 1420,
      tokensConsumed: 1850,
      costUsd: 0.0028,
      success: true,
      latencyBottleneck: "External API handoff latency (820ms)",
      failurePoints: [],
      agentEfficiency: {
        research: 96,
        coding: 92,
        system: 99,
      },
      recommendation: {
        id: "REC-901",
        title: "Parallelize Sub-task Prompt Ingestion",
        description: "Research and Coding agents can execute in parallel during Milestone 2 to save ~400ms latency.",
        suggestedRoutingChange: "Switch executionMode from sequential to parallel_dag",
        status: "approved",
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      }
    },
    {
      taskId: "TASK-11043",
      executionTimeMs: 3100,
      tokensConsumed: 4200,
      costUsd: 0.0084,
      success: true,
      latencyBottleneck: "Multi-modal vision frame decoding",
      failurePoints: ["Initial frame buffer dropped, auto-recovered via retry"],
      agentEfficiency: {
        device: 88,
        system: 94,
      },
      recommendation: {
        id: "REC-902",
        title: "Pre-compress Vision Canvas Buffer to 720p",
        description: "Downscaling captured canvas reduces OCR parsing time by 45% without losing button boundary fidelity.",
        suggestedRoutingChange: "Route Screen OCR to Gemini 2.5 Flash Vision directly with scaled payload",
        status: "pending_approval",
        timestamp: new Date().toISOString(),
      }
    }
  ];

  private strategies: StrategyMemory[] = [
    {
      id: "STRAT-01",
      taskType: "code_generation",
      bestModelId: "gemini-3.7-flash",
      bestAgentSequence: ["system", "coding", "business"],
      avgLatencyMs: 850,
      successRate: 0.98,
      learnedAt: "2026-09-01T10:00:00Z",
      appliedCount: 42,
    },
    {
      id: "STRAT-02",
      taskType: "device_hardware_control",
      bestModelId: "gemini-2.5-flash",
      bestAgentSequence: ["device", "system"],
      avgLatencyMs: 180,
      successRate: 0.995,
      learnedAt: "2026-09-02T14:30:00Z",
      appliedCount: 88,
    }
  ];

  public static getInstance(): SelfImprovingEngine {
    if (!SelfImprovingEngine.instance) {
      SelfImprovingEngine.instance = new SelfImprovingEngine();
    }
    return SelfImprovingEngine.instance;
  }

  public getPerformanceLogs(): TaskPerformanceAnalysis[] {
    return [...this.performanceLogs];
  }

  public getStrategies(): StrategyMemory[] {
    return [...this.strategies];
  }

  public analyzeCompletedTask(
    taskId: string,
    executionTimeMs: number,
    tokens: number,
    success: boolean,
    failures: string[] = []
  ): TaskPerformanceAnalysis {
    const costUsd = Math.round((tokens * 0.000002) * 100000) / 100000;
    const bottleneck = executionTimeMs > 2000 
      ? "Agent deliberation latency > 2000ms" 
      : "Nominal sub-second pipelining";

    const newAnalysis: TaskPerformanceAnalysis = {
      taskId,
      executionTimeMs,
      tokensConsumed: tokens,
      costUsd,
      success,
      latencyBottleneck: bottleneck,
      failurePoints: failures,
      agentEfficiency: {
        meta: 98,
        primary: success ? 95 : 60,
      },
      recommendation: {
        id: `REC-${Date.now().toString().slice(-4)}`,
        title: `Self-Improvement Optimization for ${taskId}`,
        description: `Cache repetitive context preambles and switch primary agent to fast model to decrease latency by ~20%.`,
        status: "pending_approval",
        timestamp: new Date().toISOString(),
      }
    };

    this.performanceLogs.unshift(newAnalysis);
    return newAnalysis;
  }

  public approveRecommendation(recId: string): boolean {
    const item = this.performanceLogs.find(p => p.recommendation.id === recId);
    if (item) {
      item.recommendation.status = "approved";
      return true;
    }
    return false;
  }

  public rejectRecommendation(recId: string): boolean {
    const item = this.performanceLogs.find(p => p.recommendation.id === recId);
    if (item) {
      item.recommendation.status = "rejected";
      return true;
    }
    return false;
  }
}

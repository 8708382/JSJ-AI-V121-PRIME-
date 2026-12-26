import { IntelligenceTelemetry } from "../../shared/types/v110_4";

export class IntelligenceTelemetryEngine {
  private static instance: IntelligenceTelemetryEngine;
  private telemetry: IntelligenceTelemetry = {
    overallScore: 94,
    memoryAccuracy: 92,
    taskSuccessRate: 96,
    agentReliability: 91,
    averageLatencySec: 1.8,
    userApprovalRate: 98,
    totalTasksEvaluated: 1420,
    benchmarkUpdated: Date.now(),
  };

  private constructor() {}

  public static getInstance(): IntelligenceTelemetryEngine {
    if (!IntelligenceTelemetryEngine.instance) {
      IntelligenceTelemetryEngine.instance = new IntelligenceTelemetryEngine();
    }
    return IntelligenceTelemetryEngine.instance;
  }

  public getTelemetry(): IntelligenceTelemetry {
    return { ...this.telemetry };
  }

  public recalculateScore(): IntelligenceTelemetry {
    // Weighted formula:
    // Memory Accuracy (20%) + Task Success (35%) + Agent Reliability (25%) + User Approval (20%)
    const weighted =
      this.telemetry.memoryAccuracy * 0.2 +
      this.telemetry.taskSuccessRate * 0.35 +
      this.telemetry.agentReliability * 0.25 +
      this.telemetry.userApprovalRate * 0.2;

    this.telemetry.overallScore = Math.round(weighted);
    this.telemetry.benchmarkUpdated = Date.now();
    return this.getTelemetry();
  }
}

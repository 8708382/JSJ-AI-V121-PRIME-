/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Device Telemetry Engine
 * Tracks sub-millisecond hardware pipeline latencies, reliability rates,
 * and recovery metrics with strict scrubbing of sensitive data.
 */

import { TelemetryMetrics } from "./types/reliability";

export class DeviceTelemetryEngine {
  private static instance: DeviceTelemetryEngine;

  private totalCommands: number = 0;
  private successfulCommands: number = 0;
  private failedCommands: number = 0;
  private interruptedCommands: number = 0;
  private blockedCommands: number = 0;
  private recoveredCount: number = 0;
  private bridgeDisconnectCount: number = 0;

  private latencySums = {
    command: 0,
    planning: 0,
    permission: 0,
    bridge: 0,
    execution: 0,
    verification: 0
  };

  private latencyCounts = {
    command: 0,
    planning: 0,
    permission: 0,
    bridge: 0,
    execution: 0,
    verification: 0
  };

  private recentSamples: { action: string; totalMs: number; timestamp: number }[] = [];
  private readonly maxSamples = 100;

  private constructor() {}

  public static getInstance(): DeviceTelemetryEngine {
    if (!DeviceTelemetryEngine.instance) {
      DeviceTelemetryEngine.instance = new DeviceTelemetryEngine();
    }
    return DeviceTelemetryEngine.instance;
  }

  public recordCommand(outcome: "SUCCESS" | "FAILED" | "INTERRUPTED" | "BLOCKED" | "RECOVERED"): void {
    this.totalCommands++;
    if (outcome === "SUCCESS") this.successfulCommands++;
    else if (outcome === "FAILED") this.failedCommands++;
    else if (outcome === "INTERRUPTED") this.interruptedCommands++;
    else if (outcome === "BLOCKED") this.blockedCommands++;
    else if (outcome === "RECOVERED") {
      this.successfulCommands++;
      this.recoveredCount++;
    }
  }

  public recordBridgeDisconnect(): void {
    this.bridgeDisconnectCount++;
  }

  public recordLatency(
    stage: "command" | "planning" | "permission" | "bridge" | "execution" | "verification",
    durationMs: number
  ): void {
    const cleanMs = Math.max(0, durationMs);
    this.latencySums[stage] += cleanMs;
    this.latencyCounts[stage]++;
  }

  public recordSample(action: string, totalMs: number): void {
    // Scrub sensitive parameters - only store normalized action identifier
    const scrubbedAction = action.split("?")[0].split("(")[0].trim().toUpperCase();
    this.recentSamples.unshift({
      action: scrubbedAction,
      totalMs: Math.max(0, totalMs),
      timestamp: Date.now()
    });

    if (this.recentSamples.length > this.maxSamples) {
      this.recentSamples.pop();
    }
  }

  public getMetrics(): TelemetryMetrics {
    const calcAvg = (stage: keyof typeof this.latencySums) =>
      this.latencyCounts[stage] > 0 ? Math.round(this.latencySums[stage] / this.latencyCounts[stage]) : 0;

    return {
      totalCommands: this.totalCommands,
      successfulCommands: this.successfulCommands,
      failedCommands: this.failedCommands,
      interruptedCommands: this.interruptedCommands,
      blockedCommands: this.blockedCommands,
      recoveredCount: this.recoveredCount,
      bridgeDisconnectCount: this.bridgeDisconnectCount,
      averageLatencyMs: {
        command: calcAvg("command"),
        planning: calcAvg("planning"),
        permission: calcAvg("permission"),
        bridge: calcAvg("bridge"),
        execution: calcAvg("execution"),
        verification: calcAvg("verification")
      },
      recentLatencySamples: [...this.recentSamples]
    };
  }

  public getSuccessRate(): number {
    if (this.totalCommands === 0) return 100.0;
    return Number(((this.successfulCommands / this.totalCommands) * 100).toFixed(1));
  }
}
